// Convierte data.sql (RV1909, iglesianazaret) a un JSON con la Biblia completa
// (Antiguo y Nuevo Testamento). No hay libros deuterocanónicos que filtrar:
// la fuente ya viene con el canon protestante de 66 libros, confirmado en el
// bloque INSERT INTO books de data.sql (id 1 a 39 con new_testament=0, id 40
// a 66 con new_testament=1, sin nada entre Malaquías y Mateo).
// Esquema real confirmado:
//   books(id, name, modern_name, new_testament)
//   verses(book_id, chapter, verse, text)
import fs from "node:fs";
import path from "node:path";
import dotenv from "dotenv";
dotenv.config({ path: path.join(import.meta.dirname, "..", "..", ".env") });
const DATA_DIR = path.join(import.meta.dirname, "..", "data");

const NOMBRE_A_CODIGO: Record<string, string> = {
  // Antiguo Testamento
  "genesis": "gen", "exodo": "exo", "levitico": "lev", "numeros": "num",
  "deuteronomio": "deu", "josue": "jos", "jueces": "jue", "rut": "rut",
  "1samuel": "1sa", "2samuel": "2sa", "1reyes": "1re", "2reyes": "2re",
  "1cronicas": "1cr", "2cronicas": "2cr", "esdras": "esd", "nehemias": "neh",
  "ester": "est", "job": "job", "salmos": "sal", "proverbios": "pro",
  "eclesiastes": "ecl", "cantardeloscantares": "cnt", "isaias": "isa",
  "jeremias": "jer", "lamentaciones": "lam", "ezequiel": "eze", "daniel": "dan",
  "oseas": "ose", "joel": "joe", "amos": "amo", "abdias": "abd", "jonas": "jon",
  "miqueas": "miq", "nahum": "nah", "habacuc": "hab", "sofonias": "sof",
  "hageo": "hag", "zacarias": "zac", "malaquias": "mal",
  // Nuevo Testamento
  "mateo": "mat", "marcos": "mar", "lucas": "luc", "juan": "jua", "hechos": "act",
  "romanos": "rom", "1corintios": "1co", "2corintios": "2co", "galatas": "gal",
  "efesios": "efe", "filipenses": "flp", "colosenses": "col",
  "1tesalonicenses": "1te", "2tesalonicenses": "2te", "1timoteo": "1ti",
  "2timoteo": "2ti", "tito": "tit", "filemon": "flm", "hebreos": "heb",
  "santiago": "sant", "1pedro": "1pe", "2pedro": "2pe", "1juan": "1jn",
  "2juan": "2jn", "3juan": "3jn", "judas": "jud", "apocalipsis": "apo",
};

function normalizarNombre(texto: string): string {
  return texto
    .toLowerCase()
    .normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/\s+/g, "");
}

// --- Utilidades de parseo, sin librerías externas ------------------------
function dividirPorComasDeNivelSuperior(texto: string): string[] {
  const partes: string[] = [];
  let profundidad = 0;
  let actual = "";
  for (const c of texto) {
    if (c === "(") profundidad++;
    if (c === ")") profundidad--;
    if (c === "," && profundidad === 0) { partes.push(actual); actual = ""; }
    else actual += c;
  }
  if (actual.trim()) partes.push(actual);
  return partes;
}
function extraerTuplas(bloque: string): string[] {
  const tuplas: string[] = [];
  let profundidad = 0;
  let inicio = -1;
  let dentroDeComillas = false;
  for (let i = 0; i < bloque.length; i++) {
    const c = bloque[i];
    if (dentroDeComillas) {
      if (c === "\\") { i++; continue; }
      if (c === "'") dentroDeComillas = false;
      continue;
    }
    if (c === "'") { dentroDeComillas = true; continue; }
    if (c === "(") {
      if (profundidad === 0) inicio = i + 1;
      profundidad++;
    } else if (c === ")") {
      profundidad--;
      if (profundidad === 0 && inicio !== -1) {
        tuplas.push(bloque.slice(inicio, i));
        inicio = -1;
      }
    }
  }
  return tuplas;
}
function convertirValor(v: string): string | number | null {
  const t = v.trim();
  if (t.toUpperCase() === "NULL") return null;
  if (/^-?\d+$/.test(t)) return parseInt(t, 10);
  if (/^-?\d+\.\d+$/.test(t)) return parseFloat(t);
  return t;
}
function parseValoresTupla(tupla: string): (string | number | null)[] {
  const valores: (string | number | null)[] = [];
  let actual = "";
  let dentroDeComillas = false;
  for (let i = 0; i < tupla.length; i++) {
    const c = tupla[i];
    if (dentroDeComillas) {
      if (c === "\\" && tupla[i + 1] === "'") { actual += "'"; i++; continue; }
      if (c === "'" && tupla[i + 1] === "'") { actual += "'"; i++; continue; }
      if (c === "'") { dentroDeComillas = false; continue; }
      actual += c;
      continue;
    }
    if (c === "'") { dentroDeComillas = true; continue; }
    if (c === ",") { valores.push(convertirValor(actual)); actual = ""; continue; }
    actual += c;
  }
  if (actual.trim().length > 0 || valores.length > 0) valores.push(convertirValor(actual));
  return valores;
}
// --- CORRECCIÓN CLAVE: encontrar el fin real de la sentencia -------------
// (antes se cortaba en el primer ";" aunque estuviera dentro de un texto entre comillas)
function encontrarFinDeSentencia(sql: string, desde: number): number {
  let profundidad = 0;
  let dentroDeComillas = false;
  for (let i = desde; i < sql.length; i++) {
    const c = sql[i];
    if (dentroDeComillas) {
      if (c === "\\") { i++; continue; }
      if (c === "'") dentroDeComillas = false;
      continue;
    }
    if (c === "'") { dentroDeComillas = true; continue; }
    else if (c === "(") profundidad++;
    else if (c === ")") profundidad--;
    else if (c === ";" && profundidad === 0) return i;
  }
  return sql.length;
}
interface Tabla {
  columnas: string[];
  filas: Record<string, string | number | null>[];
}
function extraerColumnasDeEsquema(sqlEsquema: string): Record<string, string[]> {
  const porTabla: Record<string, string[]> = {};
  const regex = /CREATE TABLE\s+`?(\w+)`?\s*\(([\s\S]*?)\)\s*(?:ENGINE|DEFAULT|;)/gi;
  let match;
  while ((match = regex.exec(sqlEsquema)) !== null) {
    const columnas: string[] = [];
    for (const linea of dividirPorComasDeNivelSuperior(match[2])) {
      const m = linea.trim().match(/^`?(\w+)`?\s+\w+/);
      if (!m) continue;
      if (["PRIMARY", "KEY", "UNIQUE", "CONSTRAINT", "FOREIGN", "INDEX"].includes(m[1].toUpperCase())) continue;
      columnas.push(m[1]);
    }
    porTabla[match[1]] = columnas;
  }
  return porTabla;
}
function extraerInserts(sql: string, columnasPorEsquema: Record<string, string[]>): Record<string, Tabla> {
  const tablas: Record<string, Tabla> = {};
  const regexInicio = /INSERT INTO\s+`?(\w+)`?\s*(\(([^)]+)\))?\s*VALUES\s*/gi;
  let match;
  while ((match = regexInicio.exec(sql)) !== null) {
    const nombreTabla = match[1];
    const listaColumnasInline = match[3];
    const inicioValores = regexInicio.lastIndex;
    const finSentencia = encontrarFinDeSentencia(sql, inicioValores);
    const bloqueValores = sql.slice(inicioValores, finSentencia);
    regexInicio.lastIndex = finSentencia + 1;
    let columnas: string[];
    if (listaColumnasInline) {
      columnas = listaColumnasInline.split(",").map((c) => c.trim().replace(/`/g, ""));
    } else {
      const clave = Object.keys(columnasPorEsquema).find((k) => k.toLowerCase() === nombreTabla.toLowerCase());
      columnas = clave ? columnasPorEsquema[clave] : [];
    }
    if (!tablas[nombreTabla]) tablas[nombreTabla] = { columnas, filas: [] };
    for (const tupla of extraerTuplas(bloqueValores)) {
      const valores = parseValoresTupla(tupla);
      const fila: Record<string, string | number | null> = {};
      if (columnas.length > 0) columnas.forEach((col, idx) => (fila[col] = valores[idx] ?? null));
      else valores.forEach((v, idx) => (fila[`col_${idx}`] = v));
      tablas[nombreTabla].filas.push(fila);
    }
  }
  return tablas;
}

function main() {
  const rutaData = path.join(DATA_DIR, "data.sql");
  const rutaEsquema = path.join(DATA_DIR, "tables.sql");
  let columnasPorEsquema: Record<string, string[]> = {};
  if (fs.existsSync(rutaEsquema)) {
    columnasPorEsquema = extraerColumnasDeEsquema(fs.readFileSync(rutaEsquema, "utf-8"));
  }
  console.log("Leyendo y parseando data.sql (puede tardar unos segundos)...");
  const sql = fs.readFileSync(rutaData, "utf-8");
  const tablas = extraerInserts(sql, columnasPorEsquema);
  console.log("\nTablas encontradas en data.sql:");
  for (const [nombre, tabla] of Object.entries(tablas)) {
    console.log(`  - ${nombre}: ${tabla.filas.length} filas`);
  }
  const books = tablas["books"];
  const verses = tablas["verses"];
  if (!books || !verses) {
    console.error('No encontré las tablas "books" y/o "verses". Revisá los nombres arriba.');
    process.exit(1);
  }
  if (verses.filas.length < 25000) {
    console.warn(
      `\n⚠️  Solo se leyeron ${verses.filas.length} versículos en total — se esperaban ` +
      "más de 31.000 en toda la Biblia. Puede seguir habiendo un problema de parseo. " +
      "Avisame si esto pasa antes de continuar."
    );
  }
  // Mapear id de libro -> código y testamento, usando la tabla books.
  // Ya no se descarta el Antiguo Testamento: se procesan los 66 libros.
  const idAInfoLibro = new Map<number, { codigo: string; testamento: "antiguo" | "nuevo" }>();
  for (const b of books.filas) {
    const nombreNormalizado = normalizarNombre(String(b.modern_name ?? b.name));
    const codigo = NOMBRE_A_CODIGO[nombreNormalizado];
    if (!codigo) {
      console.warn(`No pude mapear el libro "${b.modern_name ?? b.name}" (id ${b.id}) a un código conocido.`);
      continue;
    }
    idAInfoLibro.set(Number(b.id), {
      codigo,
      testamento: Number(b.new_testament) === 1 ? "nuevo" : "antiguo",
    });
  }
  console.log(`\nLibros identificados: ${idAInfoLibro.size} de 66 esperados.`);
  const versiculos = verses.filas
    .filter((v) => idAInfoLibro.has(Number(v.book_id)))
    .map((v) => {
      const { codigo, testamento } = idAInfoLibro.get(Number(v.book_id))!;
      return {
        id: `rv1909.${codigo}.${v.chapter}.${v.verse}`,
        source_type: "biblia",
        granularity: "verse",
        version: "rv1909",
        book: codigo,
        testament: testamento,
        chapter: v.chapter,
        verse: v.verse,
        text: v.text,
      };
    });
  fs.writeFileSync(path.join(DATA_DIR, "biblia_versiculos.json"), JSON.stringify(versiculos, null, 2));
  console.log(`\nListo: ${versiculos.length} versículos exportados a biblia_versiculos.json`);
  console.log("Ejemplo:", versiculos[0]);
}
main();

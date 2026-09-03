// Agrupa los versículos en pasajes con sentido completo, usando un LLM para decidir
// los límites (en vez de una ventana fija) — ver nuevo-testamento-fuente-y-segmentacion.md
import fs from "node:fs";
import path from "node:path";
import dotenv from "dotenv";
import Anthropic from "@anthropic-ai/sdk";
dotenv.config({ path: path.join(import.meta.dirname, "..", "..", ".env") });
const DATA_DIR = path.join(import.meta.dirname, "..", "data");
const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

// Para pruebas chicas: si está seteada, solo procesa ese libro (código de
// 3-4 letras, ej. "rut").
const LIBRO_FILTRO = process.env.LIBRO_FILTRO;
// Para correr un testamento entero de una vez sin tocar el otro: "antiguo" o "nuevo".
const TESTAMENTO_FILTRO = process.env.TESTAMENTO_FILTRO;
// Si está seteada (cualquier valor), en vez de reprocesar todo el alcance de
// arriba, solo reprocesa los capítulos que hoy no tienen NINGÚN pasaje en
// biblia_pasajes.json (por ejemplo, por una falla de parseo en una corrida
// anterior), y agrega el resultado al archivo existente en vez de pisarlo.
const RECUPERAR_FALTANTES = process.env.RECUPERAR_FALTANTES;

const PROMPT_SEGMENTACION = `Te paso el texto completo de un capítulo de la Biblia
(Reina-Valera 1909, dominio público), verso por verso. Dividilo en pasajes con sentido
completo.
Reglas:
- Cada pasaje debe entenderse sin necesitar el pasaje anterior o siguiente.
- Marcá un nuevo pasaje cuando cambie la escena, el tema, el interlocutor, o cuando
  empiece una unidad reconocible: en el Nuevo Testamento, una parábola, un milagro, un
  bloque de enseñanza, un saludo o una despedida epistolar; en el Antiguo Testamento,
  un episodio narrativo, un oráculo profético, una unidad de ley o estatuto, un salmo
  completo (o una sección temática dentro de un salmo largo), o un bloque de proverbios
  con un mismo hilo temático.
- Los pasajes pueden variar en longitud (2 a 10 versos) según lo que pida el contenido.
  No fuerces un tamaño parejo.
- Si no estás seguro del límite de un pasaje, marcá "confianza": "baja".
- Devolvé SOLO JSON, sin texto adicional ni markdown, con este formato exacto:
  [{"verse_start": N, "verse_end": M, "titulo_breve": "...", "confianza": "alta|baja"}]
Versículos:
`;

interface Verso {
  id: string;
  book: string;
  chapter: number;
  verse: number;
  text: string;
  testament: "antiguo" | "nuevo";
}

function limpiarRespuestaJSON(texto: string): string {
  // A veces el modelo envuelve la respuesta en fences de markdown (```json ... ```)
  // pese a que el prompt pide explícitamente que no lo haga. Los sacamos antes
  // de intentar parsear, en vez de fallar y perder el capítulo entero.
  return texto
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/```\s*$/i, "")
    .trim();
}

async function segmentarCapitulo(versos: Verso[]) {
  const listado = versos.map((v) => `${v.verse}. ${v.text}`).join("\n");
  const res = await anthropic.messages.create({
    model: "claude-sonnet-4-6", // revisar el modelo vigente al momento de correr esto
    max_tokens: 1500,
    messages: [{ role: "user", content: PROMPT_SEGMENTACION + listado }],
  });
  const textoOriginal = (res.content[0] as any).text.trim();
  const texto = limpiarRespuestaJSON(textoOriginal);
  try {
    return JSON.parse(texto);
  } catch {
    console.error(`No se pudo parsear la respuesta para ${versos[0].book}.${versos[0].chapter}:`, textoOriginal);
    return [];
  }
}

async function main() {
  let versiculos: Verso[] = JSON.parse(
    fs.readFileSync(path.join(DATA_DIR, "biblia_versiculos.json"), "utf-8")
  );

  if (LIBRO_FILTRO) versiculos = versiculos.filter((v) => v.book === LIBRO_FILTRO);
  if (TESTAMENTO_FILTRO) versiculos = versiculos.filter((v) => v.testament === TESTAMENTO_FILTRO);

  const rutaPasajes = path.join(DATA_DIR, "biblia_pasajes.json");
  const rutaParaRevisar = path.join(DATA_DIR, "biblia_pasajes_para_revisar.json");
  let pasajesExistentes: any[] = [];
  let paraRevisarExistentes: any[] = [];

  if (RECUPERAR_FALTANTES) {
    if (fs.existsSync(rutaPasajes)) pasajesExistentes = JSON.parse(fs.readFileSync(rutaPasajes, "utf-8"));
    if (fs.existsSync(rutaParaRevisar)) paraRevisarExistentes = JSON.parse(fs.readFileSync(rutaParaRevisar, "utf-8"));
    const capitulosConPasaje = new Set(pasajesExistentes.map((p: any) => `${p.book}.${p.chapter}`));
    const capitulosOriginales = new Set(versiculos.map((v) => `${v.book}.${v.chapter}`)).size;
    versiculos = versiculos.filter((v) => !capitulosConPasaje.has(`${v.book}.${v.chapter}`));
    const capitulosAReprocesar = new Set(versiculos.map((v) => `${v.book}.${v.chapter}`)).size;
    console.log(
      `RECUPERAR_FALTANTES activo: ${capitulosAReprocesar} de ${capitulosOriginales} capítulos no tienen ` +
      `ningún pasaje todavía. Reprocesando solo esos.`
    );
    if (capitulosAReprocesar === 0) {
      console.log("No hay nada para recuperar — todos los capítulos ya tienen al menos un pasaje.");
      return;
    }
  }

  const capitulos = new Map<string, Verso[]>();
  for (const v of versiculos) {
    const key = `${v.book}.${v.chapter}`;
    if (!capitulos.has(key)) capitulos.set(key, []);
    capitulos.get(key)!.push(v);
  }

  const pasajesNuevos: any[] = [];
  const paraRevisarNuevos: any[] = [];
  let procesados = 0;
  for (const [key, versos] of capitulos) {
    const bloques = await segmentarCapitulo(versos);
    for (const b of bloques) {
      const versosDelPasaje = versos.filter(
        (v) => v.verse >= b.verse_start && v.verse <= b.verse_end
      );
      if (versosDelPasaje.length === 0) continue;
      const pasaje = {
        id: `rv1909.${versos[0].book}.${versos[0].chapter}.${b.verse_start}-${b.verse_end}`,
        source_type: "biblia",
        granularity: "passage",
        version: "rv1909",
        book: versos[0].book,
        testament: versos[0].testament,
        chapter: versos[0].chapter,
        verse_start: b.verse_start,
        verse_end: b.verse_end,
        verse_ids: versosDelPasaje.map((v) => v.id),
        text: versosDelPasaje.map((v) => v.text).join(" "),
        summary: b.titulo_breve,
      };
      pasajesNuevos.push(pasaje);
      if (b.confianza === "baja") paraRevisarNuevos.push(pasaje);
    }
    procesados++;
    console.log(`Capítulo ${key} procesado (${procesados}/${capitulos.size})`);
  }

  const pasajesFinal = RECUPERAR_FALTANTES ? [...pasajesExistentes, ...pasajesNuevos] : pasajesNuevos;
  const paraRevisarFinal = RECUPERAR_FALTANTES ? [...paraRevisarExistentes, ...paraRevisarNuevos] : paraRevisarNuevos;

  fs.writeFileSync(rutaPasajes, JSON.stringify(pasajesFinal, null, 2));
  fs.writeFileSync(rutaParaRevisar, JSON.stringify(paraRevisarFinal, null, 2));
  console.log(
    `Listo: ${pasajesNuevos.length} pasajes nuevos (total ahora: ${pasajesFinal.length}), ` +
    `${paraRevisarNuevos.length} marcados para revisión manual en esta corrida.`
  );
}
main();

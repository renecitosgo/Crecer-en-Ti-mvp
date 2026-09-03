// detectar-capitulos-faltantes.ts
// Compara biblia_versiculos.json contra biblia_pasajes.json y lista los
// capítulos que no tienen ningún pasaje generado — típicamente por fallas de
// parseo del JSON que devolvió Claude durante la segmentación.
//
// Correr con: npx tsx scripts/detectar-capitulos-faltantes.ts
// (parado en la carpeta ingestion, después de que termine "npm run segmentar")

import fs from "node:fs";
import path from "node:path";

const DATA_DIR = path.join(import.meta.dirname, "..", "data");

const versiculos = JSON.parse(
  fs.readFileSync(path.join(DATA_DIR, "biblia_versiculos.json"), "utf-8")
);
const pasajes = JSON.parse(
  fs.readFileSync(path.join(DATA_DIR, "biblia_pasajes.json"), "utf-8")
);

const capitulosConVersos = new Set<string>(
  versiculos.map((v: any) => `${v.book}.${v.chapter}`)
);
const capitulosConPasajes = new Set<string>(
  pasajes.map((p: any) => `${p.book}.${p.chapter}`)
);

const faltantes = [...capitulosConVersos].filter((c) => !capitulosConPasajes.has(c));

console.log(`Capítulos totales con versículos: ${capitulosConVersos.size}`);
console.log(`Capítulos con al menos un pasaje: ${capitulosConPasajes.size}`);
console.log(`Capítulos sin ningún pasaje (faltantes): ${faltantes.length}`);
if (faltantes.length > 0) {
  console.log("\nListado:");
  console.log(faltantes.join(", "));
}

// eliminar-huerfanos.ts
// Borra de Pinecone los vectores "huérfanos" detectados por
// detectar-huerfanos.ts: IDs que no corresponden a ningún versículo ni
// pasaje de los archivos locales actuales (biblia_versiculos.json /
// biblia_pasajes.json). Son restos de una segmentación anterior del Nuevo
// Testamento completo (y una prueba chica de Rut) hechos con otros límites
// de verso, de antes de que el script de embeddings agregara el campo
// "testament" a la metadata. El contenido correcto ya está recargado bajo
// los límites actuales — esto es puro duplicado desactualizado.
//
// SEGURIDAD: por defecto corre en modo prueba y no borra nada. Solo borra
// de verdad si le pasás la variable de entorno CONFIRMAR_BORRADO=si.
//
// Modo prueba (no borra nada, solo muestra qué borraría):
//   npx tsx scripts/eliminar-huerfanos.ts
//
// Modo real (borra de verdad), en PowerShell:
//   $env:CONFIRMAR_BORRADO="si"; npx tsx scripts/eliminar-huerfanos.ts
//
// (parado en la carpeta ingestion, al lado de package.json)

import fs from "node:fs";
import path from "node:path";
import dotenv from "dotenv";
import { Pinecone } from "@pinecone-database/pinecone";

dotenv.config({ path: path.join(import.meta.dirname, "..", "..", ".env") });
const DATA_DIR = path.join(import.meta.dirname, "..", "data");

const CONFIRMAR_BORRADO = process.env.CONFIRMAR_BORRADO === "si";

const pinecone = new Pinecone({ apiKey: process.env.PINECONE_API_KEY });
const index = pinecone.index(process.env.PINECONE_INDEX || "se-feliz-conocimiento");

async function listarTodosLosIds(): Promise<string[]> {
  const ids: string[] = [];
  let paginationToken: string | undefined = undefined;
  let pagina = 0;
  do {
    const res: any = await index.listPaginated({ prefix: "rv1909.", limit: 100, paginationToken });
    for (const v of res.vectors ?? []) ids.push(v.id);
    paginationToken = res.pagination?.next;
    pagina++;
    if (pagina % 20 === 0) console.log(`  ...${ids.length} IDs bajados hasta ahora`);
  } while (paginationToken);
  return ids;
}

async function main() {
  const versiculos = JSON.parse(fs.readFileSync(path.join(DATA_DIR, "biblia_versiculos.json"), "utf-8"));
  const pasajes = JSON.parse(fs.readFileSync(path.join(DATA_DIR, "biblia_pasajes.json"), "utf-8"));
  const idsEsperados = new Set<string>([
    ...versiculos.map((v: any) => v.id),
    ...pasajes.map((p: any) => p.id),
  ]);

  console.log("Bajando la lista completa de IDs de Pinecone...");
  const idsEnPinecone = await listarTodosLosIds();
  const huerfanos = idsEnPinecone.filter((id) => !idsEsperados.has(id));

  console.log(`\nHuérfanos detectados: ${huerfanos.length}`);
  if (huerfanos.length === 0) {
    console.log("No hay nada para borrar.");
    return;
  }

  if (!CONFIRMAR_BORRADO) {
    console.log("\n=== MODO PRUEBA: no se borró nada ===");
    console.log("Primeros 20 IDs que se borrarían:");
    console.log(huerfanos.slice(0, 20).join(", "));
    console.log(
      `\nSi estás de acuerdo, volvé a correr con CONFIRMAR_BORRADO=si para borrar los ${huerfanos.length} de verdad:\n` +
      `  $env:CONFIRMAR_BORRADO="si"; npx tsx scripts/eliminar-huerfanos.ts`
    );
    return;
  }

  console.log(`\nCONFIRMAR_BORRADO=si detectado. Borrando ${huerfanos.length} vectores...`);
  const LOTE = 500;
  let borrados = 0;
  for (let i = 0; i < huerfanos.length; i += LOTE) {
    const tanda = huerfanos.slice(i, i + LOTE);
    await index.deleteMany(tanda);
    borrados += tanda.length;
    console.log(`  borrados ${borrados}/${huerfanos.length}`);
  }
  console.log("\nListo. Corré detectar-huerfanos.ts de nuevo para confirmar que ya no queden huérfanos.");
}
main();

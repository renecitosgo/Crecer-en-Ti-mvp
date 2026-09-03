// Actualiza SOLO el metadata testament:"nuevo" de los vectores del Nuevo
// Testamento que ya estaban en Pinecone desde antes de esta corrección.
// No recalcula embeddings — no llama a OpenAI, no tiene ese costo.
//
// Correr con: npx tsx scripts/04-backfill-nt-metadata.ts
// (parado en la carpeta ingestion, después de correr el Antiguo Testamento)

import dotenv from "dotenv";
import path from "node:path";
import { Pinecone } from "@pinecone-database/pinecone";

dotenv.config({ path: path.join(import.meta.dirname, "..", "..", ".env") });

const pinecone = new Pinecone({ apiKey: process.env.PINECONE_API_KEY });
const index = pinecone
  .index(process.env.PINECONE_INDEX || "se-feliz-conocimiento")
  .namespace("__default__");

const CODIGOS_NT = [
  "mat", "mar", "luc", "jua", "act", "rom", "1co", "2co", "gal", "efe", "flp",
  "col", "1te", "2te", "1ti", "2ti", "tit", "flm", "heb", "sant", "1pe", "2pe",
  "1jn", "2jn", "3jn", "jud", "apo",
];

async function main() {
  for (const codigo of CODIGOS_NT) {
    await index.update({
      filter: { book: { $eq: codigo } },
      metadata: { testament: "nuevo" },
    });
    console.log(`Actualizado testament="nuevo" para el libro "${codigo}".`);
  }
  console.log("Listo: metadata del Nuevo Testamento actualizada, sin re-embeber nada.");
}
main();

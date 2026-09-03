// verificar-rut.ts
// Chequeo puntual del resultado de la prueba con Rut: confirma que los
// versículos y pasajes quedaron en Pinecone con el metadata correcto,
// en particular testament: "antiguo".
//
// Correr con: npx tsx scripts/verificar-rut.ts
// (parado en la carpeta ingestion, al lado de package.json)

import dotenv from "dotenv";
import path from "node:path";
import { Pinecone } from "@pinecone-database/pinecone";

dotenv.config({ path: path.join(import.meta.dirname, "..", "..", ".env") });

const pinecone = new Pinecone({ apiKey: process.env.PINECONE_API_KEY });
const index = pinecone.index(process.env.PINECONE_INDEX || "se-feliz-conocimiento");

const ids = [
  "rv1909.rut.1.1",   // primer versículo de Rut
  "rv1909.rut.1.16",  // "Adondequiera que tú fueres, iré yo..." — el más citado
  "rv1909.rut.4.17",  // último capítulo, cierre del libro
];

const resultado = await index.fetch(ids);
for (const id of ids) {
  const r = resultado.records[id];
  console.log(id, "->", r ? JSON.stringify(r.metadata, null, 2) : "no está");
}

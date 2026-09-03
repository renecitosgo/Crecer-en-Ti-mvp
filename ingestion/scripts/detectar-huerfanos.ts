// detectar-huerfanos.ts
// Compara TODOS los IDs que hay realmente en Pinecone contra los IDs
// esperados según los archivos locales (biblia_versiculos.json +
// biblia_pasajes.json). Sirve para encontrar vectores "huérfanos": cosas
// que quedaron cargadas de corridas viejas (por ejemplo, un pasaje que se
// segmentó con otros límites de verso en una corrida anterior — el upsert
// sube el pasaje nuevo pero no borra el viejo, porque al cambiar los
// límites cambia el ID) y que ya no corresponden a los datos actuales.
//
// No modifica nada — solo lee y compara. Es seguro correrlo las veces que
// haga falta. Como pagina de a 100 IDs, con un índice de varias decenas de
// miles de vectores puede tardar unos minutos.
//
// Correr con: npx tsx scripts/detectar-huerfanos.ts
// (parado en la carpeta ingestion, al lado de package.json)

import fs from "node:fs";
import path from "node:path";
import dotenv from "dotenv";
import { Pinecone } from "@pinecone-database/pinecone";

dotenv.config({ path: path.join(import.meta.dirname, "..", "..", ".env") });
const DATA_DIR = path.join(import.meta.dirname, "..", "data");

const pinecone = new Pinecone({ apiKey: process.env.PINECONE_API_KEY });
const index = pinecone.index(process.env.PINECONE_INDEX || "se-feliz-conocimiento");

async function listarTodosLosIds(): Promise<string[]> {
  const ids: string[] = [];
  let paginationToken: string | undefined = undefined;
  let pagina = 0;
  do {
    const res: any = await index.listPaginated({
      prefix: "rv1909.",
      limit: 100,
      paginationToken,
    });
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

  console.log(`IDs esperados según los archivos locales: ${idsEsperados.size}`);
  console.log("Bajando la lista completa de IDs de Pinecone (puede tardar unos minutos)...");

  const idsEnPinecone = await listarTodosLosIds();
  const setEnPinecone = new Set(idsEnPinecone);
  console.log(`IDs encontrados en Pinecone: ${idsEnPinecone.length}`);

  const huerfanos = idsEnPinecone.filter((id) => !idsEsperados.has(id));
  const faltantes = [...idsEsperados].filter((id) => !setEnPinecone.has(id));

  console.log(`\n=== Huérfanos (están en Pinecone pero NO en los archivos locales): ${huerfanos.length} ===`);
  if (huerfanos.length > 0) {
    console.log("Primeros 50:", huerfanos.slice(0, 50).join(", "));
  }

  console.log(`\n=== Faltantes (están en los archivos locales pero NO en Pinecone): ${faltantes.length} ===`);
  if (faltantes.length > 0) {
    console.log("Primeros 50:", faltantes.slice(0, 50).join(", "));
  }

  if (huerfanos.length > 0) {
    console.log("\n=== Huérfanos agrupados por libro ===");
    const porLibro: Record<string, number> = {};
    for (const id of huerfanos) {
      const libro = id.split(".")[1];
      porLibro[libro] = (porLibro[libro] || 0) + 1;
    }
    for (const [libro, cant] of Object.entries(porLibro).sort((a, b) => b[1] - a[1])) {
      console.log(`  ${libro}: ${cant}`);
    }

    console.log("\n=== ¿Les falta el campo \"testament\" en la metadata? (indicio de corrida vieja) ===");
    // Pinecone limita el fetch a 100 IDs por llamada, así que vamos de a tandas.
    let conTestament = 0;
    let sinTestament = 0;
    for (let i = 0; i < huerfanos.length; i += 100) {
      const tanda = huerfanos.slice(i, i + 100);
      const resultado = await index.fetch(tanda);
      for (const id of tanda) {
        const meta = resultado.records[id]?.metadata;
        if (meta && "testament" in meta) conTestament++;
        else sinTestament++;
      }
    }
    console.log(`Con "testament": ${conTestament} · Sin "testament": ${sinTestament} (de ${huerfanos.length} huérfanos)`);

    console.log("\n=== Muestra de metadata de hasta 10 huérfanos (para ver qué son) ===");
    const muestraIds = huerfanos.slice(0, 10);
    const resultado = await index.fetch(muestraIds);
    for (const id of muestraIds) {
      const r = resultado.records[id];
      console.log(id, "->", r ? JSON.stringify(r.metadata) : "(no se pudo traer)");
    }
  }

  if (huerfanos.length === 0 && faltantes.length === 0) {
    console.log("\nNo hay diferencias: el índice coincide exactamente con los archivos locales.");
  }
}
main();

// Genera embeddings de versículos y pasajes, y los sube a Pinecone en lotes.
import fs from "node:fs";
import path from "node:path";
import dotenv from "dotenv";
import OpenAI from "openai";
import { Pinecone } from "@pinecone-database/pinecone";
dotenv.config({ path: path.join(import.meta.dirname, "..", "..", ".env") });
const DATA_DIR = path.join(import.meta.dirname, "..", "data");
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
const pinecone = new Pinecone({ apiKey: process.env.PINECONE_API_KEY });
const index = pinecone.index(process.env.PINECONE_INDEX || "se-feliz-conocimiento");
const BATCH = 100;

// Para pruebas chicas: si está seteada, solo sube ese libro (código de
// 3-4 letras, ej. "rut").
const LIBRO_FILTRO = process.env.LIBRO_FILTRO;
// Para correr un testamento entero de una vez sin tocar el otro: "antiguo" o "nuevo".
const TESTAMENTO_FILTRO = process.env.TESTAMENTO_FILTRO;
// Dejar ambas sin setear para subir la Biblia completa.

// Reintenta una operación async ante fallas transitorias (cortes de red,
// timeouts) con espera creciente entre intentos, en vez de tirar abajo todo
// el proceso a la primera falla de conexión.
async function conReintentos<T>(fn: () => Promise<T>, etiqueta: string, intentos = 4): Promise<T> {
  let ultimoError: unknown;
  for (let i = 0; i < intentos; i++) {
    try {
      return await fn();
    } catch (err) {
      ultimoError = err;
      if (i < intentos - 1) {
        const esperaMs = 2000 * Math.pow(2, i); // 2s, 4s, 8s...
        console.warn(
          `[${etiqueta}] intento ${i + 1}/${intentos} falló (${(err as Error).message}). ` +
          `Reintentando en ${esperaMs / 1000}s...`
        );
        await new Promise((r) => setTimeout(r, esperaMs));
      }
    }
  }
  throw ultimoError;
}

async function embedYSubir(chunks: any[], etiqueta: string) {
  const lotesFallidos: string[] = [];
  for (let i = 0; i < chunks.length; i += BATCH) {
    const lote = chunks.slice(i, i + BATCH);
    const rango = `${i}-${Math.min(i + BATCH, chunks.length)}`;
    try {
      const emb = await conReintentos(
        () => openai.embeddings.create({ model: "text-embedding-3-small", input: lote.map((c) => c.text) }),
        `${etiqueta} ${rango} · embeddings`
      );
      await conReintentos(
        () =>
          index.upsert(
            lote.map((c, j) => {
              // Pinecone no acepta null en metadata: solo incluimos los campos que
              // realmente tienen valor para este chunk (versos y pasajes tienen campos
              // distintos entre sí).
              const metadata: Record<string, string | number> = {
                source_type: c.source_type,
                granularity: c.granularity,
                version: c.version,
                book: c.book,
                testament: c.testament,
                chapter: c.chapter,
                text: c.text,
              };
              if (c.verse !== undefined) metadata.verse = c.verse;
              if (c.verse_start !== undefined) metadata.verse_start = c.verse_start;
              if (c.verse_end !== undefined) metadata.verse_end = c.verse_end;
              if (c.summary) metadata.summary = c.summary;
              return { id: c.id, values: emb.data[j].embedding, metadata };
            })
          ),
        `${etiqueta} ${rango} · upsert`
      );
      console.log(`[${etiqueta}] subidos ${Math.min(i + BATCH, chunks.length)}/${chunks.length}`);
    } catch (err) {
      console.error(`[${etiqueta}] lote ${rango} falló tras todos los reintentos: ${(err as Error).message}`);
      lotesFallidos.push(rango);
      // Seguimos con el próximo lote en vez de cortar todo el proceso.
    }
  }
  return lotesFallidos;
}

async function main() {
  let versiculos = JSON.parse(
    fs.readFileSync(path.join(DATA_DIR, "biblia_versiculos.json"), "utf-8")
  );
  let pasajes = JSON.parse(
    fs.readFileSync(path.join(DATA_DIR, "biblia_pasajes.json"), "utf-8")
  );

  if (LIBRO_FILTRO) {
    versiculos = versiculos.filter((v: any) => v.book === LIBRO_FILTRO);
    pasajes = pasajes.filter((p: any) => p.book === LIBRO_FILTRO);
  }
  if (TESTAMENTO_FILTRO) {
    versiculos = versiculos.filter((v: any) => v.testament === TESTAMENTO_FILTRO);
    pasajes = pasajes.filter((p: any) => p.testament === TESTAMENTO_FILTRO);
  }
  if (LIBRO_FILTRO || TESTAMENTO_FILTRO) {
    console.log(
      `Filtro activo (LIBRO_FILTRO=${LIBRO_FILTRO ?? "-"}, TESTAMENTO_FILTRO=${TESTAMENTO_FILTRO ?? "-"}): ` +
      `${versiculos.length} versículos, ${pasajes.length} pasajes.`
    );
  }

  console.log(`Subiendo ${versiculos.length} versículos...`);
  const fallidosVersos = await embedYSubir(versiculos, "versos");
  console.log(`Subiendo ${pasajes.length} pasajes...`);
  const fallidosPasajes = await embedYSubir(pasajes, "pasajes");

  const totalFallidos = fallidosVersos.length + fallidosPasajes.length;
  if (totalFallidos > 0) {
    console.warn(
      `\nTerminó con ${totalFallidos} lote(s) que fallaron incluso después de reintentar. ` +
      `Volvé a correr "npm run embeddings" con el mismo filtro para completarlos ` +
      `(re-subir lo que ya está no genera duplicados ni cuesta casi nada).`
    );
    console.warn("Lotes de versos fallidos:", fallidosVersos.join(", ") || "ninguno");
    console.warn("Lotes de pasajes fallidos:", fallidosPasajes.join(", ") || "ninguno");
  } else {
    console.log("Listo. El índice ya tiene cargado lo procesado en esta corrida, sin lotes fallidos.");
  }
}
main();

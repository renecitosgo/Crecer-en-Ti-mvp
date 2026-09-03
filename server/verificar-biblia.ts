// verificar-biblia.ts
// Chequeo de contenido del índice Pinecone: confirma si el Antiguo Testamento
// está cargado, si el Nuevo Testamento sigue estando, y si hay algún libro
// deuterocanónico (Tobías, Judit, Sabiduría, Eclesiástico, Baruc, Macabeos)
// que no debería estar.
//
// No modifica nada — solo lee. Es seguro correrlo las veces que haga falta.
//
// Correr con: deno run --allow-net --allow-env --env-file=../.env verificar-biblia.ts
// (ajustá la ruta a .env según dónde quede el archivo respecto a tu .env real,
// usá la misma ruta relativa que ya usás para correr main.ts)

import { Pinecone } from "npm:@pinecone-database/pinecone";

const pinecone = new Pinecone({ apiKey: Deno.env.get("PINECONE_API_KEY") });
const index = pinecone.index(Deno.env.get("PINECONE_INDEX") || "se-feliz-conocimiento");

console.log("=== 1. Panorama general del índice ===");
const stats = await index.describeIndexStats();
console.log("Total de vectores:", stats.totalRecordCount);
console.log("Namespaces:", JSON.stringify(stats.namespaces, null, 2));
console.log("");
console.log("Referencia: Reina Valera 1909 completa (66 libros) ronda los ~31.000");
console.log("versículos. Solo el Nuevo Testamento ronda los ~8.000. Comparalo con");
console.log("el número de arriba para tener una primera pista.");
console.log("");

console.log("=== 2. Chequeo puntual por ID ===");
const idsAProbar = [
  "rv1909.gen.1.1",   // Génesis 1:1 — ¿está el Antiguo Testamento?
  "rv1909.mal.4.6",   // Malaquías 4:6 — último versículo del AT protestante
  "rv1909.sal.23.1",  // Salmo 23:1 — chequeo de sentido común
  "rv1909.mat.1.1",   // Mateo 1:1 — confirmar que el Nuevo Testamento sigue ahí
  "rv1909.tob.1.1",   // Tobías — NO debería existir
  "rv1909.jdt.1.1",   // Judit — NO debería existir
  "rv1909.sab.1.1",   // Sabiduría — NO debería existir
  "rv1909.eclo.1.1",  // Eclesiástico / Sirácides — NO debería existir
  "rv1909.bar.1.1",   // Baruc — NO debería existir
  "rv1909.1ma.1.1",   // 1 Macabeos — NO debería existir
  "rv1909.2ma.1.1",   // 2 Macabeos — NO debería existir
];

const resultado = await index.fetch(idsAProbar);
for (const id of idsAProbar) {
  const encontrado = resultado.records[id];
  console.log(id, "->", encontrado ? `SÍ está: "${encontrado.metadata?.text}"` : "no está");
}
console.log("");

console.log("=== 3. Muestra real de IDs cargados (solo índices serverless) ===");
try {
  const muestra = await index.listPaginated({ prefix: "rv1909.", limit: 100 });
  console.log("Muestra de hasta 100 IDs:", muestra.vectors?.map((v) => v.id).join(", "));
} catch (err) {
  console.log("No se pudo listar (probablemente el índice es de tipo pod, no serverless).");
  console.log("No es grave: los pasos 1 y 2 ya alcanzan para sacar la conclusión.");
}

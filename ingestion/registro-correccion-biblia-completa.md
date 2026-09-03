# Registro: corrección de la carga de la Biblia completa en Pinecone

**Fecha:** 2 de septiembre de 2026
**Proyecto:** `se-feliz-nt-mvp` (carpeta `C:\Users\virtu\se-feliz-nt-mvp`)
**Índice Pinecone:** `se-feliz-conocimiento` (variable `PINECONE_INDEX` en `.env`)

## Por qué se hizo esta corrección

Se sospechaba que el Antiguo Testamento no estaba cargado en Pinecone — solo se tenía certeza de que el Nuevo Testamento sí lo estaba. Como no había registro de qué se había corrido y con qué resultado, hubo que reconstruir la situación desde cero: revisar los scripts de ingesta, corregirlos donde tenían problemas, correr la carga y verificar el contenido real del índice. Este documento existe para que la próxima vez no haga falta repetir esa investigación.

## Qué se corrigió en los scripts

Los scripts viven en `ingestion/scripts/` (carpeta `ingestion/`, con su propio `package.json`, `node_modules` y `tsconfig.json`). El `package.json` de esa carpeta ya tiene las dependencias necesarias: `@anthropic-ai/sdk`, `@pinecone-database/pinecone`, `dotenv`, `openai` (dependencias) y `tsx`, `typescript`, `@types/node` (dev dependencies).

Scripts del pipeline principal (numerados, se corren en orden):

- **`01-convertir-sql-a-json.ts`** — convierte la fuente SQL de la Biblia (RV1909) a `data/biblia_versiculos.json`.
- **`02-segmentar-pasajes.ts`** — usa un modelo de Claude para agrupar versículos en pasajes con sentido completo (no una ventana fija de tamaño). Admite las variables `LIBRO_FILTRO` (un libro puntual, ej. `rut`), `TESTAMENTO_FILTRO` (`antiguo` o `nuevo`) y `RECUPERAR_FALTANTES` (reprocesa solo capítulos que quedaron sin pasaje, sin pisar los que ya están). Genera `data/biblia_pasajes.json` y `data/biblia_pasajes_para_revisar.json` (pasajes marcados con confianza baja).
- **`03-embeddings-y-upsert.ts`** — genera embeddings con OpenAI (`text-embedding-3-small`) y sube a Pinecone en lotes de 100, con reintentos ante fallas transitorias. Mismos filtros `LIBRO_FILTRO` / `TESTAMENTO_FILTRO`.
- **`04-backfill-nt-metadata.ts`** — corrige el metadata `testament: "nuevo"` de vectores del Nuevo Testamento que ya estaban cargados, sin recalcular embeddings (no llama a OpenAI).

Scripts de diagnóstico (sin numerar, de solo lectura salvo que se indique lo contrario):

- **`detectar-capitulos-faltantes.ts`** — compara versículos contra pasajes para encontrar capítulos sin ningún pasaje generado (típicamente por fallas de parseo del JSON que devuelve el modelo).
- **`verificar-rut.ts`** — chequeo puntual de 3 versículos de Rut (libro usado como prueba chica del pipeline).
- **`verificar-biblia.ts`** — chequeo general: cuenta total de vectores, confirma que el Antiguo y el Nuevo Testamento estén presentes (por ID puntual) y que ningún libro deuterocanónico (Tobías, Judit, Sabiduría, Eclesiástico, Baruc, 1–2 Macabeos) se haya colado.

Todos estos scripts habían quedado escritos con sintaxis de Deno (`Deno.env.get`, `import "npm:..."`) en algún momento y no corrían con el resto del proyecto, que usa Node + `tsx`. Se reescribieron con las convenciones de Node (`dotenv`, `process.env`, imports normales de npm) para que todos se ejecuten igual, parados en la carpeta `ingestion`:

```
npx tsx scripts/<nombre-del-script>.ts
```

## El problema encontrado: vectores huérfanos

Al correr `verificar-biblia.ts` el índice mostraba 37.716 vectores, pero la suma de `biblia_versiculos.json` (31.102) más `biblia_pasajes.json` (5.039) daba 36.141 — 1.575 vectores de diferencia.

Para investigarlo se crearon dos herramientas nuevas:

- **`detectar-huerfanos.ts`** — baja *todos* los IDs reales del índice (paginando de a 100) y los compara contra los IDs esperados según los archivos locales. Reporta huérfanos (están en Pinecone pero no localmente) y faltantes (están localmente pero no en Pinecone), agrupa los huérfanos por libro, y chequea si les falta el campo `testament` en la metadata.
- **`eliminar-huerfanos.ts`** — borra los huérfanos detectados. Por seguridad corre en modo prueba por defecto (no borra nada); solo borra de verdad si se lo corre con la variable `CONFIRMAR_BORRADO=si`.

**Diagnóstico:** los 1.575 huérfanos resultaron ser una corrida vieja y completa del Nuevo Testamento (los 27 libros, repartidos proporcionalmente a su extensión — Lucas 198, Mateo 191, Hechos 190, Juan 143, Marcos 115, Apocalipsis 107, etc.) más una prueba chica de Rut (2), segmentados con otros límites de verso que los actuales, y de una corrida anterior a que `03-embeddings-y-upsert.ts` incluyera el campo `testament` en la metadata (1.573 de 1.575 no lo tenían). Como la segmentación por LLM no es determinística entre corridas, al volver a segmentar esos libros los pasajes nuevos quedaron con IDs distintos (el ID de un pasaje incluye su rango de versos, ej. `rv1909.1co.1.1-3`), así que el `upsert` los sumó en vez de reemplazar los viejos.

**Resolución:** se corrió `eliminar-huerfanos.ts` con `CONFIRMAR_BORRADO=si`, que borró los 1.575 vectores en 4 tandas de hasta 500. Verificación posterior con `detectar-huerfanos.ts`: 0 huérfanos, 0 faltantes.

## Estado final del índice (verificado)

- **Total de vectores:** 36.141 (31.102 versículos + 5.039 pasajes), coincide exactamente con los archivos locales.
- **Antiguo Testamento:** presente (verificado con Génesis 1:1 y Malaquías 4:6, además del Salmo 23:1).
- **Nuevo Testamento:** presente (verificado con Mateo 1:1).
- **Deuterocanónicos:** ninguno presente (Tobías, Judit, Sabiduría, Eclesiástico, Baruc, 1 y 2 Macabeos — los 7 chequeados dan "no está").
- **Namespace:** el índice usa el namespace por defecto (aparece como `""` en `describeIndexStats()`).

## Convención de IDs (para referencia futura)

- Versículo: `rv1909.<libro>.<capítulo>.<verso>` — ej. `rv1909.gen.1.1`.
- Pasaje: `rv1909.<libro>.<capítulo>.<verso_inicio>-<verso_fin>` — ej. `rv1909.1co.1.1-3`.
- Prefijo de libro: código de 3–4 letras (`gen`, `mal`, `sal`, `mat`, `1co`, `rut`, etc.).

## Lección para la próxima vez

Si se vuelve a resegmentar o recargar un libro que ya estaba en el índice (por ejemplo, para mejorar la calidad de los pasajes), correr `detectar-huerfanos.ts` después para confirmar que no haya quedado ningún vector viejo pegado — el `upsert` de Pinecone no borra automáticamente un ID que dejó de generarse. Si aparecen huérfanos, `eliminar-huerfanos.ts` los limpia (siempre revisando primero el modo prueba antes de confirmar el borrado).

# Crecer en Ti — MVP del agente del Nuevo Testamento

Proyecto listo para correr. Dos partes:

- `ingestion/`: scripts de Node que se corren **una sola vez** para armar el índice de
  Pinecone con el Nuevo Testamento (RV1909).
- `server/`: servidor Deno con el router completo (citas exactas, detección de riesgo,
  flujo temático) — el mismo código se porta después casi sin cambios a una Backend
  Function de Base44.

**Importante**: esto requiere acceso real a internet (para bajar el dataset y llamar a
las APIs). Corré esto con Claude Code, o en tu propia terminal.

## 0. Prerrequisitos

- Node.js 20+ (`node -v`)
- Deno (`curl -fsSL https://deno.land/install.sh | sh` o `brew install deno`)
- Cuenta de Pinecone → crear un índice:
  - Nombre: `se-feliz-conocimiento`
  - Dimensión: `1536` (coincide con `text-embedding-3-small` de OpenAI)
  - Métrica: `cosine`
- Cuenta de OpenAI con API key
- Cuenta de Anthropic con API key (para la segmentación semántica de pasajes)

## 1. Configurar variables de entorno

```bash
cp .env.example .env
# completar PINECONE_API_KEY, OPENAI_API_KEY, ANTHROPIC_API_KEY
```

## 2. Conseguir el dataset fuente

Bajar `tables.sql` y `data.sql` de:
https://github.com/iglesianazaret/biblia-reina-valera-1909-base-datos-sql

Colocarlos en `ingestion/data/tables.sql` y `ingestion/data/data.sql`.

**Antes de correr el script 01**: abrí `tables.sql` y confirmá los nombres reales de
tabla y columnas (el script asume `verses` con columnas `book`, `chapter`, `verse`,
`text` — ajustalos si el archivo real usa otros nombres).

## 3. Ingestión (una sola vez)

```bash
cd ingestion
npm install

npm run sql-a-json    # genera nt_versiculos.json
npm run segmentar      # genera nt_pasajes.json (llama a Claude, ~260 llamadas)
npm run embeddings     # sube todo a Pinecone (llama a OpenAI + Pinecone)
```

Cada script imprime progreso en consola. Si `sql-a-json` falla, es casi seguro que hay
que ajustar los nombres de columna del paso 2.

## 4. Levantar el servidor local

```bash
cd ../server
deno run --allow-net --allow-env --allow-read --env-file=../.env main.ts
```

Debería levantar en `http://localhost:8000`.

## 5. Probar

**Cita exacta** (no debería pasar por ningún LLM para el texto):
```bash
curl -X POST http://localhost:8000 \
  -H "Content-Type: application/json" \
  -d '{"mensaje": "¿Qué dice Mateo 3:1-5?", "pais": "AR"}'
```

**Consulta temática/emocional**:
```bash
curl -X POST http://localhost:8000 \
  -H "Content-Type: application/json" \
  -d '{"mensaje": "Estoy desesperado, siento que no encuentro un propósito en mi vida", "pais": "AR"}'
```

**Señal de riesgo** (debería devolver `tipo: "contencion"` con los recursos de AR):
```bash
curl -X POST http://localhost:8000 \
  -H "Content-Type: application/json" \
  -d '{"mensaje": "ya no aguanto más, quiero que todo termine", "pais": "AR"}'
```

## 6. Portar a Base44

Una vez que el flujo funciona local, `server/main.ts` se copia casi tal cual a una
Backend Function de Base44 — los cambios son mínimos:
- Reemplazar el body parsing manual por `createClientFromRequest(req)` del SDK de Base44
  y usar `base44.auth.me()` para identificar al usuario en vez de recibir `pais` en el
  body directamente.
- Traer `habitos` desde `base44.asServiceRole.entities.Habits` en vez del stub actual.

El resto (router, Pinecone, OpenAI, detección de riesgo) queda igual.

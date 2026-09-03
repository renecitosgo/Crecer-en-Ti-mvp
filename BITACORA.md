# Bitácora del proyecto — Sé Feliz

Registro corto y acumulativo de decisiones y trabajo hecho, sesión por sesión. Para el detalle técnico de una corrección puntual grande, ver el documento específico (ej. `ingestion/registro-correccion-biblia-completa.md`) y linkearlo desde acá.

## 2026-09-02 — Corrección de la carga completa de la Biblia en Pinecone

Se sospechaba que el Antiguo Testamento no estaba cargado en el índice Pinecone `se-feliz-conocimiento`. Se corrigieron los scripts de `ingestion/scripts/` (tenían sintaxis de Deno mezclada en un proyecto Node) y se armaron herramientas nuevas de diagnóstico (`detectar-huerfanos.ts`, `eliminar-huerfanos.ts`). Se encontraron y borraron 1.575 vectores huérfanos (una carga vieja del Nuevo Testamento completo, de antes de que la metadata incluyera el campo `testament`). Estado final verificado: 36.141 vectores, Antiguo y Nuevo Testamento presentes, sin libros deuterocanónicos.
Detalle completo: `ingestion/registro-correccion-biblia-completa.md`.

## 2026-09-03 — Organización del espacio de trabajo

Decisiones tomadas:

- La carpeta personal del proyecto (`Carpeta de René`, con diseño, marca, avatar, legales y una copia de la Biblia) se consolidó **dentro** de `C:\Users\virtu\se-feliz-nt-mvp`, junto con el código (`ingestion/`, `server/`). Una sola carpeta para todo el proyecto — código y materiales generales — conectada a Claude.
- De acá en adelante, el trabajo de desarrollo de la App (diseño, carga en base44, código, fichas, revisión de seguridad) se hace dentro de un **Proyecto de Cowork** (no en tareas sueltas), para que el contexto quede disponible de una tarea a la siguiente sin tener que reexplicarlo. Tareas sueltas quedan solo para algo puntual y aislado, sin relación con el desarrollo de la App.
- Plan para GitHub (pendiente de ejecutar): iniciar el repositorio como **privado**. Versionar `ingestion/` (scripts, `package.json`, `tsconfig.json` — no `data/*.json` ni `*.sql`), `server/`, `README.md`, `.gitignore`, `.env.example`. Excluir del repo (agregar a `.gitignore`): `Carpeta de René/` completa (documentos legales, fotos personales, imágenes de marca/avatar — no corresponden a un repo de código) además de lo que ya excluye (`.env`, `node_modules`, datos generados). Commitear con mensajes cortos cada cambio con sentido, para que el historial de git funcione como memoria técnica complementaria a esta bitácora.

Pendiente para la próxima sesión (ya dentro del Proyecto de Cowork): `git init` + ajustar `.gitignore` + primer commit; definir la(s) skill(s) para el flujo de diseño → base44, la estructura de las fichas de contenido, y el checklist de revisión de seguridad técnica de la App (quedó pendiente desde el 2026-09-02).

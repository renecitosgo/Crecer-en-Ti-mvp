# Nombre viejo: dónde sigue «Sé Feliz»

**Creado:** 15/12/2026 · Desde el 11/12/2026 el nombre es **«Crecer en Ti»**. Esta lista dice dónde quedó el nombre viejo, por qué, y cuándo hay que tocarlo. Mantenerla al día: si se cambia algo de acá, se tacha con la fecha.

## Reglas para lo nuevo

- **Todo texto, archivo o carpeta nuevo usa «Crecer en Ti».** Archivos de especificación: prefijo `Crecer_en_Ti_` (por ejemplo `Crecer_en_Ti_Fichas_de_Ayuda_V2.md`).
- **Antes de publicar o mostrar algo a una persona** (pantallas, avisos, mensajes premoldeados, fichas, videos, textos legales), buscar «Sé Feliz», «Se Feliz» y «SÉ FELIZ».
- **Al copiar un texto viejo** (de HISTORIAL, de una versión anterior o de un chat), revisar el nombre antes de pegarlo.

## 1. Nombres internos (técnicos) — nadie los ve

| Qué | Dónde | Por qué sigue | Cuándo tocarlo |
|---|---|---|---|
| Índice de Pinecone `se-feliz-conocimiento` | Pinecone; `server/main.ts` (valor por defecto de `PINECONE_INDEX`); `README.md`; `Traspaso a la LLC.md` | Cambiarlo obliga a crear un índice nuevo y volver a cargar la Biblia (costo de embeddings) | Si se rehace el índice o al pasar Pinecone a la LLC |
| Campo `se_feliz_themes` de los pasajes | Pinecone (metadatos); `server/main.ts`; scripts de `ingestion/` | Mismo motivo: está guardado en cada pasaje | Junto con el índice |
| Skill `se-feliz-codigo-seguro` | Skills de la cuenta de René; mencionada en la Arquitectura y el Plan | Es el nombre de la skill en claude.ai | Cuando se edite la skill (se puede crear con otro nombre y borrar la vieja) |
| Repositorio viejo `se-feliz-nt-mvp` | GitHub redirige al nuevo `Crecer-en-Ti-mvp` | La redirección se pierde si alguien crea un repo con el nombre viejo | Ya está cambiado el remoto; no hace falta nada |
| Metadatos de una planilla | `habitos separados por niveles y colores para René.xlsx` guarda la ruta vieja de la carpeta | Lo escribe Excel solo | Se corrige solo al guardar la planilla en Excel |

## 2. Historia — se deja así a propósito

- **Carpetas `HISTORIAL`** (todas), la **Papelera de Marca** y la **Identidad visual v2 (17-10)**: son versiones anteriores.
- **`marca/HISTORIAL/`**: el Resumen V1 de marca, la explicación de OpenAI y el manual digital VIEJO (movidos el 12/12/2026).
- **`BITACORA.md`**: las entradas viejas cuentan lo que pasó con el nombre de ese momento.
- **Historia de la marca vieja**: las menciones del INPI («SE FELIZ», clase 41), la USPTO («SÉ FELIZ AHORA») y los dominios `sefeliz…`, en el Camino a la Beta (línea 3, ítems cerrados), la `Consulta legal y de marca - resumen.md` (Parte C) y la consulta al abogado.
- **Notas que dicen «antes, nombre de trabajo «Sé Feliz»»** en la Constitución, el Inventario y las reglas de habla de Santiago.
- **Referencias a archivos que viven en HISTORIAL** (por ejemplo `Se_Feliz_Onboarding_Flujo_Completo_V1.md`, `Se_Feliz_Pilares_Onboarding_y_Progresion_V1.md`, «Planilla Maestra del Hábito - Sé Feliz_3», «Pendientes del proyecto Sé Feliz»): apuntan al nombre real de esos archivos.
- **Registros de la corrección de la Biblia** (`ingestion/registro-correccion-biblia-completa.md` y su copia en la Carpeta de René).
- **`legales/Legales.docx`**: nota de René («quizá la empresa se llame SF LAR LLC»). «SF» viene del nombre viejo: revisarlo al elegir el nombre de la LLC.

## 3. Fuera del proyecto — revisar cuando se usen

- [ ] **Artifact «Design System»** de la identidad visual: todavía tiene el nombre viejo.
- [ ] **Documento del proyecto en claude.ai** `claude/identidad-visual-v2.md` (versión anterior; la vigente es `identidad-visual-v3.md`).
- [ ] **Cuentas creadas con el nombre viejo**, si las hay (OpenAI, Pinecone, Base44, Higgsfield, ElevenLabs): revisar el nombre del proyecto o la organización en cada consola.
- [ ] **Voces y avatares guardados** en Higgsfield y ElevenLabs con nombres como «SF_Lider_…»: renombrar si se publican o se comparten.
- [ ] **Accesos directos, VS Code y otras apps** que apuntaban a `C:\Users\virtu\se-feliz-nt-mvp`.
- [ ] **Recursos que vayan a las tiendas** (fase 2): nombre de la app, ID del paquete (`com.…`), capturas y textos.

## 4. Cómo buscarlo

En PowerShell, desde `C:\Users\virtu\crecer-en-ti-mvp` (no entra en HISTORIAL):

```
Get-ChildItem -Recurse -File -Include *.md,*.ts,*.json,*.txt |
  Where-Object { $_.FullName -notmatch 'HISTORIAL|node_modules|Papelera de Marca|Identidad visual v2' } |
  Select-String -Encoding UTF8 -CaseSensitive -Pattern 'S[eé] Feliz|S[EÉ] FELIZ|se-feliz|se_feliz' |
  Select-Object Path, LineNumber, Line
```

Lo que aparezca y no esté en esta lista hay que cambiarlo o sumarlo acá.

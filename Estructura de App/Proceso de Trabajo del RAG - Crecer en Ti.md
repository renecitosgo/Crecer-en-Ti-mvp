# Proceso de Trabajo del RAG — Crecer en Ti

**Estado:** v1 — documento de referencia sobre el proceso de trabajo vigente para la construcción de hojas RAG, aprobado por el usuario el 2026-09-11 para que quede como constancia entre sesiones.
**Fecha:** 2026-09-11.
**Alcance:** cómo se construye y se audita cada hoja RAG, para todos los pilares (Cuerpo, Mente, Espiritualidad Cristiana) y todas las áreas — el "cómo trabajamos", complementario a `Política de Fuentes del RAG - Crecer en Ti.md` (que fija el "por qué" legal y la jerarquía de licencias en detalle).

## 1. Por qué existe este documento

El modelo de 10 pasos ya estaba descrito en la sección 2 de `Política de Fuentes del RAG - Crecer en Ti.md`, pero de forma breve. En la práctica, sesión tras sesión, ese modelo se fue aplicando con un nivel de detalle mayor que no estaba escrito en ningún lado — por ejemplo, separar parámetros vecinos, declarar limitaciones de cada fuente, o reutilizar fuentes ya aprobadas antes de buscar una nueva. Este documento deja ese detalle por escrito, **sin cambiar el modelo de 10 pasos ni su numeración**, para que cualquier sesión (esta u otra) trabaje de la misma manera y no se pierda consistencia por una forma distinta de encarar el mismo proceso.

Este documento no reemplaza `Política de Fuentes del RAG - Crecer en Ti.md` — la complementa. La Política es la referencia para la jerarquía de licencias y su fundamento legal; este documento es la referencia para el flujo de trabajo real, paso a paso, incluyendo cómo se aplica esa jerarquía en la práctica.

## 2. División de trabajo: preparación y auditoría

El proceso tiene dos roles claramente separados:

**Preparación (pasos ①-⑦):** se arma la hoja RAG completa — concepto, alcance, afirmaciones, fuentes ya buscadas, verificadas y clasificadas por licencia, y texto redactado — **antes** de que Claude la vea. Este orden no es negociable: ninguna hoja se envía a auditoría a medio construir, ni con fuentes pendientes de buscar. No existe un patrón de dos etapas ("primero armamos el texto, después buscamos fuentes") — las fuentes ya están investigadas, citadas y auditadas desde el inicio de la hoja.

**Auditoría (paso ⑧):** Claude recibe la hoja ya construida (y, cuando corresponde, el Registro de Fuentes del área) y hace una verificación independiente completa — no una revisión de forma, sino una reconstrucción de cada afirmación contra la fuente real. El detalle exacto de qué se verifica está en la sección 5.

## 3. El modelo de 10 pasos, con el detalle práctico de cada uno

① **Definición de Planilla Maestra**
Se toma la fila exacta del parámetro en la Planilla Maestra — unidad, frecuencia, pregunta guía — como punto de partida no negociable. La hoja no reinterpreta ni ajusta esos datos; los hereda literalmente.

② **Determinar qué necesita saber el RAG (por parámetro/área)**
Incluye dos chequeos concretos:
- **Separar los parámetros vecinos que podrían confundirse** — delimitar qué territorio conceptual le corresponde a esta hoja y cuál le corresponde a la hoja de al lado, para que ninguna de las dos invada a la otra.
- **Definir el concepto sin moralizar, y determinar qué sí entra y qué no entra** en el alcance de esa hoja específica — de acá salen las secciones "Reglas específicas" y "Qué NO debe hacer el sistema" de cada hoja.

③ **Buscar fuentes**
Antes de salir a buscar, se identifican las afirmaciones concretas de la hoja que realmente necesitan respaldo de evidencia — no todo el texto de una hoja necesita cita, pero toda afirmación empírica sí.

④ **Verificar afirmación por afirmación**
Cada afirmación se verifica contra el texto real de la fuente citada — nunca contra un resumen, un abstract solamente (salvo que sea lo único disponible, y en ese caso se declara "verificado parcialmente"), o el recuerdo general del tema.

⑤ **Clasificar la fuente por nivel de acceso/licencia**
Este es el paso donde se aplica la jerarquía Nivel A / Nivel B / Nivel C (detalle completo en la sección 4 de este documento y en la sección 3 de la Política de Fuentes del RAG). En la práctica esto significa, en este orden:
- Buscar primero fuentes Nivel A: dominio público, CC0, CC BY o CC BY-SA. **Que una fuente sea institucional o reconocida no alcanza por sí sola** — hace falta que la licencia sea explícitamente compatible con uso comercial (ver sección 4).
- Reutilizar una fuente ya aprobada en el Registro cuando realmente corresponda al mismo hecho, en vez de salir a buscar una nueva sin necesidad.
- Incorporar una fuente nueva solo cuando aporta algo específico que ninguna fuente ya aprobada cubre.
- Declarar explícitamente la limitación de cada fuente citada — qué tipo de diseño es (observacional, experimental, revisión), qué no permite concluir, y cualquier corrección o disclosure relevante (autoría, corrigendum, etc.).

⑥ **Redactar conocimiento propio/parafraseado**
Nunca se copia texto de la fuente. El hallazgo se expresa con palabras propias del proyecto, con la cita inline en el formato `*(Fuente FXX — Autor, Año.)*`.

⑦ **Hoja RAG verificada**
Se arma la hoja completa — metadata, cuerpo en secciones, "Fuentes utilizadas", "Licencias y uso comercial", "Trazabilidad" — como una sola entrega, no en etapas.

⑧ **Aprobación**
Se pasan los documentos correspondientes (la hoja, y el Registro de Fuentes del área cuando aplica) a Claude para la auditoría independiente. Ver sección 5 para el detalle exacto de qué se verifica en este paso.

⑨ **Chunking + metadata**
Pendiente para todo el corpus — paso futuro deliberado, no se activa hasta cerrar el criterio de fuentes en todas las áreas ya construidas (ver el inventario de auditoría retroactiva en `Política de Fuentes del RAG`, sección 8).

⑩ **Pinecone**
Pendiente, posterior al paso ⑨.

## 4. Qué licencias se admiten (resumen operativo)

Detalle legal completo en `Política de Fuentes del RAG - Crecer en Ti.md`, sección 3. Resumen para uso diario:

| Nivel | Qué incluye | Uso en el corpus |
| --- | --- | --- |
| 🟢 **A — Preferida** | Dominio público, CC0, CC BY (cualquier versión), CC BY-SA | Única base válida para el texto redactado de una hoja |
| 🟡 **B — Solo verificación** | Fuentes con copyright/paywall, **y** fuentes de acceso abierto con licencia CC BY-NC / CC BY-NC-SA / CC BY-NC-ND (aunque el organismo sea confiable — ej. varias fichas de la OMS) | Sirve para confirmar que una afirmación es correcta; nunca se incorpora como texto base |
| 🔴 **C — No utilizar** | Blogs sin respaldo, páginas comerciales como autoridad científica, contenido de IA sin fuente verificable, texto copiado de publicaciones protegidas | No entra al corpus bajo ninguna forma |

**El punto que quedó aclarado el 2026-09-11, y que este documento deja registrado para que no se pierda entre sesiones:** *"fuente confiable" no es lo mismo que "licencia compatible con uso comercial".* Una fuente puede ser oficial, gratuita y totalmente confiable (el caso típico es la OMS) y aun así no calificar como Nivel A si su licencia trae una cláusula NC (no comercial), SA con NC, o ND (sin obra derivada). El criterio de dos condiciones es:

> Fuente confiable **y** licencia compatible con uso comercial → Nivel A, apta como base del RAG.
> Fuente confiable pero licencia restringida (NC/NC-SA/NC-ND, o sin licencia CC formal) → Nivel B, solo para verificación.

Este criterio rige desde el 2026-09-11 para toda hoja nueva. El contenido construido antes bajo el criterio anterior (más permisivo) no se invalida, pero queda anotado en el inventario de auditoría retroactiva de `Política de Fuentes del RAG`, sección 8, para revisión futura.

## 5. Qué verifica Claude en el paso ⑧ (auditoría independiente)

Cada hoja recibida se audita de forma exhaustiva contra la fuente real, no solo contra lo que dice el borrador. Concretamente:

- **Contenido:** cada afirmación citada se compara contra el texto real del artículo o informe (no contra el resumen ni el recuerdo del tema) — muestra, hallazgo, cifra exacta cuando corresponde.
- **Fuente / autoría:** se verifica la lista completa de autores contra la publicación real, no solo el primer autor o un "et al." truncado. Esto encontró errores reales en el corpus (ej. autoría incompleta en F87, o un autor inexistente en F89) que no habrían aparecido con una revisión superficial.
- **Licencia:** se confirma directamente contra la página del editor o del artículo — nunca se asume por el tipo de organismo o por licencias previas de la misma revista.
- **Trazabilidad:** cada bloque citable queda asociado en el Registro de Fuentes del área a su F-ID, con fecha de verificación y revisión sugerida.
- **IDs:** se revisa colisión de F-ID, tanto directa (¿ese número ya está usado en algún script del corpus?) como inversa (¿esa fuente ya tiene asignado otro número?), antes de asignarlo en firme.
- **Separación conceptual:** se confirma que la hoja no invade el territorio de los parámetros vecinos ya construidos.
- **Cuando una fuente propuesta no puede verificarse como una publicación real** — tras una búsqueda exhaustiva por título, autoría y tema — no se usa. Se busca y se documenta una fuente real y verificada que respalde una afirmación equivalente, y el reemplazo queda registrado de forma transparente en la hoja, en el Registro de Fuentes y en BITACORA. Este caso ya ocurrió una vez en el corpus (MEN-28 / F90, 2026-09-11) y el protocolo para manejarlo queda establecido por este documento para cualquier caso futuro.

## 6. Cómo se mantiene la consistencia entre sesiones

Tres documentos, leídos juntos, son la referencia de trabajo vigente:

1. **Este documento** — el flujo de trabajo, paso a paso.
2. **`Política de Fuentes del RAG - Crecer en Ti.md`** — la jerarquía de licencias en detalle y su fundamento legal.
3. **`BITACORA.md`** — el historial concreto de cada hoja: qué se corrigió, qué se decidió y por qué, para no tener que reconstruir de memoria un criterio ya resuelto.

Cualquier sesión que continúe este trabajo debería partir de estos tres documentos antes de construir o auditar una hoja nueva.

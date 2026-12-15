# Política de Fuentes del RAG — Crecer en Ti

**Estado:** v1 — aprobada por el usuario para aplicarse desde ahora en todo el corpus RAG. Aclaración incorporada el 2026-09-11 sobre licencias y uso comercial (ver sección 3 y sección 5) — resuelve una de las preguntas que esta política había dejado abiertas desde el inicio.
**Fecha:** 2026-09-08. Última aclaración: 2026-09-11.
**Ver también:** `Proceso de Trabajo del RAG - Crecer en Ti.md` (2026-09-11) — documento complementario que detalla, paso a paso, cómo se aplica en la práctica el modelo de 10 pasos de la sección 2 (incluyendo cómo se busca/clasifica una fuente por licencia) y qué verifica exactamente Claude en la auditoría de cada hoja. Este documento (Política de Fuentes) sigue siendo la referencia para la jerarquía de licencias y su fundamento legal.
**Alcance:** cómo se buscan, verifican, clasifican y redactan las fuentes de conocimiento del RAG, para todos los pilares (Cuerpo, Mente, Espiritualidad Cristiana) y todas las áreas.
**Aclaración honesta:** esto es una práctica estándar y de bajo riesgo (parafraseo con trazabilidad, jerarquía de acceso abierto, no incorporación de texto de fuentes pagas), no una opinión legal certificada — no reemplaza la revisión de quien lleve el asesoramiento legal del proyecto (ver pendiente ya anotado en `Arquitectura de app Crecer en Ti.md`). La idea es que esa persona confirme esta metodología **una sola vez**, y a partir de ahí el criterio queda validado para todo el corpus, sin tener que revisarlo parámetro por parámetro.

## 1. Por qué esta política

El proyecto no quiere que el RAG del MVP termine dependiendo de artículos y libros pagos con licencias pagas, ni corriendo riesgo de copyright — ni ahora, en fase de construcción del MVP, ni más adelante si la app empieza a generar ingresos. Esta política fija cómo se evita eso desde el diseño del corpus, no como una revisión posterior.

**Principio legal de base:** en la mayoría de los sistemas de copyright (EE. UU., Argentina, y en general los países firmantes del Convenio de Berna), lo que se protege es **la expresión concreta de una idea, no la idea, el dato o el hallazgo en sí**. Que la sed se dispare a partir de cierto nivel de osmolalidad plasmática es un hecho — nadie es dueño de ese hecho. Lo que sí es propiedad de alguien es la frase exacta con la que ese hecho fue redactado en un paper. Por eso "redactar conocimiento propio/parafraseado, con trazabilidad hacia la fuente" no es un atajo cuestionable — es cómo funciona cualquier enciclopedia, libro de texto o artículo de divulgación serio: citan el hallazgo, no copian el párrafo.

**Regla derivada, y la más importante de esta política:** el RAG no necesita contener las fuentes originales. Necesita contener **conocimiento aprobado, expresado de forma propia, con trazabilidad hacia sus fuentes**. El corpus (las hojas `RAG-...md`) nunca es una colección de extractos de artículos — es conocimiento redactado por el proyecto, verificado contra fuentes reales.

## 2. El modelo de 10 pasos

*(Para el detalle práctico de cada paso — qué hace exactamente cada uno en el trabajo diario, y qué verifica Claude en el paso ⑧ — ver `Proceso de Trabajo del RAG - Crecer en Ti.md`.)*

① Definición de Planilla Maestra
↓
② Determinar qué necesita saber el RAG (por parámetro/área)
↓
③ Buscar fuentes
↓
④ Verificar afirmación por afirmación
↓
⑤ Clasificar la fuente por nivel de acceso/licencia (ver sección 3)
↓
⑥ Redactar conocimiento propio/parafraseado
↓
⑦ Hoja RAG verificada
↓
⑧ Aprobación
↓
⑨ Chunking + metadata
↓
⑩ Pinecone

Los pasos ⑦ y ⑧ ya se vienen aplicando desde las primeras hojas de Alimentación (estado "v1" en el encabezado + Registro de Fuentes). El paso ⑨ (chunking + metadata para Pinecone) todavía no se hizo para ninguna área — sigue siendo un paso futuro, deliberadamente, para no convertir contenido en producción antes de tener el criterio de fuentes cerrado.

## 3. Jerarquía de fuentes

### 🟢 Nivel A — Preferidas (base del corpus)

Fuentes abiertas, reutilizables, **y con licencia compatible con uso comercial sin necesidad de pagar ni pedir permiso adicional**:

- dominio público (ej. organismos gubernamentales de EE. UU. — NIDDK, NIMH, NIH News in Health, CDC, NIA — por 17 U.S. Code §105);
- CC0;
- CC BY (cualquier versión — 4.0, 3.0, etc.) — incluye CC BY IGO simple, sin cláusula NC ni ND;
- CC BY-SA (comparte igual, pero permite uso comercial);
- documentos oficiales de dominio público;
- publicaciones con licencia explícitamente compatible con uso comercial equivalente a las anteriores.

Estas son las únicas fuentes cuyo contenido (parafraseado, nunca copiado textual) se incorpora como base del texto de una hoja RAG.

**No es Nivel A "abierto pero no comercial".** Una fuente puede ser de acceso libre, gratuita para leer, y publicada por un organismo totalmente confiable (ej. la OMS) y aun así no calificar para Nivel A si su licencia trae una restricción de uso no comercial o de obra derivada — ver la aclaración de 2026-09-11 más abajo.

### 🟡 Nivel B — Solo para verificación

Dos grupos de fuentes entran acá — ambos se usan igual (nunca como base redactada del corpus, solo para verificar):

1. **Fuentes con copyright/paywall** (editoriales académicas de suscripción: Taylor & Francis, SAGE, American Physiological Society, National Academies Press, Wolters Kluwer/LWW, Oxford Academic, etc.), o contenido con copyright explícito aunque sea de acceso gratuito (ej. A.D.A.M. Medical Encyclopedia vía MedlinePlus).
2. **Fuentes de acceso abierto pero con licencia no compatible con uso comercial**: CC BY-NC, CC BY-NC-SA, CC BY-NC-ND, o "todos los derechos reservados" aunque el organismo publique el documento de forma gratuita (ej. informes OMS anteriores a la verificación de licencia puntual, revistas "libres de leer" sin licencia CC formal). La restricción NC no se resuelve citando distinto ni parafraseando más — es una condición de la licencia sobre el uso del contenido en sí, y por eso este tipo de fuente se trata igual que una fuente paga: buena para confirmar que una afirmación es correcta, no apta para ser la base del texto de un corpus que integrará un producto comercial.

Ambos grupos se usan para:

- comprobar que una afirmación tiene respaldo científico real;
- contrastar evidencia entre varias fuentes;
- conocer el consenso científico sobre un tema;
- decidir si una afirmación debe entrar al corpus o no.

**Pero no se incorporan como texto al RAG.** Nunca son la base redactada de una hoja — como mucho, motivan que el proyecto busque (o redacte, si el hecho es de conocimiento general) una versión con fuente Nivel A equivalente. Se registran igual, con el estado **"Verificado parcialmente — abstract/resumen"** (o "verificado, texto completo" si se pudo leer completo pese al paywall, ej. vía repositorio institucional del autor).

### 🔴 Nivel C — No utilizar

- blogs sin respaldo;
- páginas comerciales usadas como autoridad científica;
- contenido generado por IA sin fuente verificable;
- fuentes que no se puedan identificar con precisión;
- textos copiados de publicaciones protegidas.

### Nota sobre dominio público y por qué la regla es pareja igual

NIDDK y NIMH (ya usados en las hojas de Alimentación) son organismos del gobierno federal de EE. UU., y por ley (17 U.S. Code §105) todo lo que produce el gobierno federal estadounidense es dominio público — técnicamente se podría citar textual sin ningún riesgo. Aun así, **la regla de parafraseo aplica igual a todos los niveles, sin excepción**, incluido el dominio público: es más simple y más defendible no tener que resolver caso por caso qué organismo cae bajo qué régimen (la OMS, por ejemplo, al ser un organismo internacional, no cae bajo la regla de EE. UU. y sí tiene copyright propio, aunque publique con licencia de reutilización permisiva).

### Aclaración — 2026-09-11: "fuente confiable" no alcanza, hace falta "licencia compatible con uso comercial"

Hasta ahora el criterio que se venía aplicando en la práctica era, de forma implícita: *fuente oficial y confiable → Nivel A → apta como base del RAG*. Eso alcanza para la calidad y autoridad de la información, pero no es suficiente por sí solo: Crecer en Ti será una aplicación comercial después de un período inicial gratuito, y varias fuentes oficiales y confiables (en particular, publicaciones de la OMS) se publican bajo licencia CC BY-NC-SA — que exige uso *no comercial* salvo permiso adicional.

**El criterio correcto, desde ahora, es el de dos condiciones:**

> Fuente confiable **y** licencia compatible con uso comercial → apta como base del RAG (Nivel A).
> Fuente confiable pero licencia restringida (NC, NC-SA, NC-ND, o sin licencia CC formal) → Nivel B, solo para verificación.

Y una regla de postura general, para no depender económicamente del corpus: **el objetivo del proyecto no es conseguir permiso o pagar por usar fuentes restringidas, sino construir el corpus priorizando dominio público, CC0 y CC BY** (con o sin SA), reservando las fuentes restringidas exclusivamente para verificar conocimiento cuando haga falta.

Esto no es un giro hacia "solo dominio público" — CC BY 4.0 permite uso comercial con atribución, y sigue siendo una fuente Nivel A perfectamente válida y preferida cuando no hay una fuente de dominio público disponible.

**Por qué esto se aplica desde ya, y no recién cuando la app empiece a cobrar:** legalmente no está resuelto en qué momento exacto se activa una restricción "no comercial" — si desde que se cobra, o desde que el contenido integra un producto que va a ser comercial (ver sección 5). Pero, independientemente de esa respuesta legal, no tiene sentido práctico construir hoy una hoja con una fuente NC/NC-SA/NC-ND como base para tener que reemplazarla más adelante — buscar equivalente, re-verificar, editar hoja y Registro. El corpus se construye desde ahora tal como va a necesitar estar cuando la app sea comercial, no como un problema para después.

**Aplicación:** este criterio rige para toda hoja construida desde el 2026-09-11 en adelante (RAG-CUE-22 y siguientes). El contenido construido antes bajo el criterio anterior no se da por inválido — sigue siendo información correcta, verificada y con crédito — pero puede no ser 100% Nivel A bajo esta aclaración. Queda pendiente un inventario y auditoría retroactiva de las fuentes ya incorporadas (ver BITACORA para el detalle y la lista de F-ID identificados en un primer escaneo: F01, F11, F13 y F31 confirmados con licencia NC/NC-SA/NC-ND; F10, F12, F18, F25 y F32 con licencia ambigua o sin confirmar, pendientes de re-verificación). No es urgente porque el corpus todavía no pasó por chunking ni se cargó a Pinecone (paso ⑨ del modelo de 10 pasos, sección 2) — es exactamente el momento en que conviene resolverlo.

## 4. Metadata por bloque de conocimiento

Cada bloque citable de una hoja RAG queda registrado en el Registro de Fuentes del área correspondiente con esta metadata mínima:

```
rag_id:              ej. RAG-CUE-06-HIDRATACION-SED-001
parametro:            ej. CUE-06
tema:                 ej. Fisiología de la sed
conocimiento:         resumen de la afirmación (no cita textual completa)
fuente:               autor(es), año
tipo_fuente:          ej. Revisión sistemática, ficha oficial, informe técnico
acceso:               Open Access / PMC / Dominio público / Paywall
nivel_verificacion:   Completo (texto leído) / Parcial — abstract
uso:                  "Fuente apta para construcción del corpus" (Nivel A)
                      o "Respaldo científico / no incorporar texto fuente" (Nivel B)
licencia:             ej. CC BY 4.0 / CC BY-NC-SA 3.0 IGO / Dominio público / Copyright
fecha_verificacion:   cuándo se verificó la fuente
revision_sugerida:    cuándo conviene re-verificarla (ver sección 6)
```

En la práctica, esta metadata vive en el Registro de Fuentes (`Registro de Fuentes - RAG <Pilar> <Área>.xlsx`) de cada área — no repetida a mano en cada hoja `.md` — para no duplicar datos que cambian (una fuente puede pasar de "parcial" a "completo" si más adelante se consigue acceso, sin tocar el texto de la hoja). El `rag_id` formal (con número de bloque, ej. `-001`, `-002`) se termina de asignar en el paso ⑨ (chunking), cuando cada bloque se convierte en un chunk real para Pinecone; hasta entonces, el ID de bloque del Registro (`B01`, `B02`, ...) cumple la misma función de trazabilidad.

## 5. Preguntas abiertas que esta política no resuelve por sí sola

- ~~**Uso comercial de fuentes CC BY-NC-SA (ej. OMS):**~~ **RESUELTO el 2026-09-11** (ver sección 3, "Aclaración — 2026-09-11"): estas fuentes dejan de tratarse como Nivel A y pasan a Nivel B (solo verificación) por defecto, salvo que en el futuro se confirme un permiso específico con el organismo correspondiente. Lo que queda todavía pendiente, y no es una pregunta de política sino de ejecución, es el inventario retroactivo de qué hojas ya construidas usaron una fuente de este tipo como base — ver BITACORA.
- **Revisión legal única de esta metodología:** sigue pendiente que la persona a cargo del asesoramiento legal del proyecto confirme, en una sola pasada, el criterio general de parafraseo de esta política (ver sección 1). Ese sí es un pendiente real — aunque no urgente, porque no bloquea el trabajo actual (ver "Aclaración honesta" en el encabezado).

  Dentro de esa revisión más amplia hay una pregunta puntual, ya identificada: *en qué momento* una restricción "no comercial" empieza a aplicarle a un producto que será gratuito por un período inicial — ¿desde que se cobra, o desde que el contenido se incorpora a un producto que **será** comercial? Esta pregunta **no se resuelve acá**, y a propósito: no es una decisión que corresponda tomar sin asesoría legal. Pero tampoco hace falta resolverla para seguir trabajando, por una razón concreta: el proyecto ya adoptó, desde el 2026-09-11, el criterio más exigente de las dos respuestas posibles (Nivel A = compatible con uso comercial, sección 3). Eso significa que **cualquiera sea la respuesta legal correcta, el trabajo queda cubierto**: si la restricción se activa desde que el contenido se incorpora, ya se está tratando así desde ahora; si se activa recién cuando la app empiece a cobrar, también se está cubierto, porque cumplir el estándar más exigente de entrada satisface automáticamente el más permisivo. No hay un tercer escenario en el que el criterio adoptado quede corto.

  Por eso esta pregunta queda anotada acá **únicamente como trazabilidad y prudencia** — un registro de que el tema se identificó, se pensó, y se decidió conscientemente cómo tratarlo mientras tanto — para que la persona a cargo del asesoramiento legal la tenga presente el día que haga la revisión única de toda la metodología (arriba), junto con todo lo demás. **No es, en sí misma, una tarea pendiente que deba frenar o pautar el trabajo actual.**
- **Contenido ya construido bajo el criterio anterior (más permisivo):** antes de esta política, algunas hojas incorporaron como texto parafraseado contenido de fuentes Nivel B (ej. National Academies en `RAG-CUE-05`, Hill et al. 2021 en `RAG-CUE-03` de Alimentación) — bajo el argumento, legalmente válido, de que solo se reproducían hechos/datos, nunca expresión textual. Eso sigue siendo correcto desde el punto de vista legal (ver sección 1), pero es **más estricto que esta política** no depender en absoluto de fuentes Nivel B como base del texto, ni siquiera parafraseadas. Queda pendiente decidir si esas hojas se revisan retroactivamente para buscarles un equivalente Nivel A (igual que se hizo ahora con `RAG-CUE-06`), o si se dejan como están por ser legalmente sólidas aunque no sean "100% Nivel A". No se tocaron en esta sesión — ver BITACORA para el detalle.

## 6. Registro de fuentes evaluadas y descartadas

Cada Registro de Fuentes de área debe incluir, además de los bloques que sí entraron al corpus, un registro corto de las fuentes que se evaluaron pero **no** se incorporaron como texto — tanto las de Nivel B (usadas solo para verificar) como las que se descartaron directamente (Nivel C, o Nivel B para las que se encontró un reemplazo Nivel A). Esto evita tener que reconstruir de memoria, meses después, por qué no se usó tal estudio clásico — la respuesta ya queda escrita.

## 7. Revisión periódica

Las fuentes de este corpus tienen fecha de verificación y una revisión sugerida (campo `revision_sugerida` de la metadata) — por defecto, **2 años**, dado que el consenso científico en nutrición, fisiología e hidratación se mueve. Al llegar esa fecha, conviene reconfirmar que la fuente sigue vigente y que no apareció una versión más nueva o una fuente Nivel A que la reemplace.

## 8. Cómo aplica esto a lo ya construido

- **Alimentación (4 hojas + Registro de Fuentes):** construido bajo el criterio de "parafraseo con trazabilidad" ya vigente entonces, con NIDDK/NIMH (dominio público) y Reytor-González et al. 2025 (CC BY 4.0) como base compatible con Nivel A. **Corrección 2026-09-11:** en su momento este párrafo también daba por compatible con Nivel A a F01 (OMS, ficha *Healthy diet*, CC BY-NC-SA 3.0 IGO), usada como base en `RAG-CUE-01` y `RAG-CUE-02` — eso ya no es así bajo el criterio aclarado en la sección 3: F01 (Alimentación) pasa a Nivel B, y queda en el inventario de auditoría retroactiva (ver BITACORA), no solo como "pendiente opcional". Hill et al. 2021 (Nivel B) se usó además como base parafraseada de un bloque puntual (estadísticas de un metaanálisis en `RAG-CUE-03`) — legal, pero no 100% Nivel A; mismo inventario.
- **Hidratación — CUE-05:** igual caso que Alimentación con National Academies 2005 (Nivel B, usado como base parafraseada de varios bloques) — mismo inventario. Además, F01 de Hidratación (WHO, *Domestic water quantity, service level and health*, 2020, CC BY-NC-SA 3.0 IGO) tiene la misma corrección que F01 de Alimentación — dos fuentes distintas, mismo problema de licencia, mismo inventario.
- **Hidratación — CUE-06:** primera hoja construida ya bajo esta política completa, con fuente Nivel A real (Hughes, Mythen & Montgomery, 2018, CC BY 4.0) como base del corpus, y Adams 2020 / McKinley & Johnson 2004 / Millard-Stafford et al. 2012 reclasificadas como Nivel B — usadas para verificar, no incorporadas como texto. Ver `Registro de Fuentes - RAG Cuerpo Hidratación.xlsx`.
- **Movimiento, Ejercicio y Sueño:** un escaneo mecánico del 2026-09-11 sobre los Registros de Fuentes de estas áreas encontró tres F-ID adicionales usados como base con licencia no compatible con uso comercial: F11 (Movimiento) en CC BY-NC-**ND** 4.0 — la más restrictiva del corpus, por la cláusula "sin obra derivada" —, F13 (Ejercicio, reutilizada en Movimiento) en CC BY-NC-SA 3.0 IGO, y F31 (Sueño) en CC BY-NC 3.0. El mismo escaneo encontró 5 F-ID con licencia ambigua o sin confirmar, que no son necesariamente un problema pero necesitan re-verificación antes de poder clasificarse con certeza: F10, F12 y F18 (Movimiento), F25 y F32 (Sueño).

**Inventario completo pendiente de auditoría retroactiva (ver BITACORA para el detalle y su seguimiento):**

| Grupo | F-ID | Área | Fuente | Licencia |
|---|---|---|---|---|
| 🔴 Confirmado, no compatible | F01 | Alimentación | OMS, *Healthy diet* | CC BY-NC-SA 3.0 IGO |
| 🔴 Confirmado, no compatible | F01 | Hidratación | WHO, *Domestic water quantity...* (2020) | CC BY-NC-SA 3.0 IGO |
| 🔴 Confirmado, no compatible | F11 | Movimiento | (ver Registro de Fuentes de Movimiento) | CC BY-NC-**ND** 4.0 |
| 🔴 Confirmado, no compatible | F13 | Ejercicio / Movimiento | (ver Registro de Fuentes de Ejercicio) | CC BY-NC-SA 3.0 IGO |
| 🔴 Confirmado, no compatible | F31 | Sueño | (ver Registro de Fuentes de Sueño) | CC BY-NC 3.0 |
| 🟡 Ambiguo, re-verificar | F10, F12, F18 | Movimiento | (ver Registro de Fuentes de Movimiento) | Open Access, licencia CC exacta no confirmada |
| 🟡 Ambiguo, re-verificar | F25, F32 | Sueño | (ver Registro de Fuentes de Sueño) | Libre lectura / OA sin licencia CC formal |
| ⚪ Nivel B ya tratado correctamente (no es parte de este problema) | Hill et al. 2021, National Academies 2005 | Alimentación, Hidratación | — | Paywall — ya usadas conscientemente como Nivel B/base parafraseada de hechos, revisión retroactiva opcional, no por tema de licencia comercial |

Pendiente para la próxima sesión (o cuando se retome): ejecutar la auditoría retroactiva del inventario de arriba — para cada F-ID 🔴, buscar un reemplazo Nivel A real (dominio público o CC BY sin NC/ND) y actualizar la hoja + el Registro de Fuentes correspondiente, siguiendo el mismo proceso que ya funcionó para CUE-21 (F46/F47/F48); para cada F-ID 🟡, re-verificar la licencia exacta antes de clasificar. No es urgente porque el corpus todavía no pasó por chunking ni se cargó a Pinecone — pero conviene resolverlo antes de ese paso.

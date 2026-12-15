# RAG-MEN-70 — INGRESOS

**Código:** `RAG-MEN-70-INGRESOS`
**Parámetro:** MEN-70 — Ingresos
**Pilar:** Mente
**Área:** Administración financiera
**Tipo:** Cuantificable
**Unidad / frecuencia:** Monto por mes
**Pregunta guía:** «¿Cuáles fueron tus ingresos este mes?»
**Puentes disponibles:** —
**Reglas específicas:** Reglas globales únicamente.
**Dominio:** Conocimiento aprobado de desarrollo personal, psicoeducación y organización de vida.
**Estado:** v1 — conocimiento general con evidencia institucional incorporada, **auditado y verificado independientemente el 2026-09-12**. Primera hoja del decimoquinto lote. **Abre la novena Área del pilar Mente, "Administración financiera".**

> **Nota de fuentes:** F131 es fuente nueva, verificada contra el Registro global antes de incorporarse definitivamente: sin colisión directa ni inversa. Título exacto y fecha de publicación precisados durante la auditoría (el borrador citaba un título aproximado).

---

## 1. Alcance

Este parámetro registra el **monto de ingresos recibido durante el mes**.

Puede incluir, según la situación de la persona:

- salario;
- ingresos por actividad independiente;
- honorarios;
- ventas;
- jubilaciones o pensiones;
- rentas;
- otros ingresos que la persona considere relevantes.

El sistema debe comprender qué considera la persona como ingreso antes de interpretar el dato.

---

## 2. Ingresos y bienestar financiero no son equivalentes

El nivel de ingresos es un dato financiero relevante, pero no constituye por sí solo una medida completa del bienestar financiero.

El *Consumer Financial Protection Bureau* (CFPB) —la agencia federal estadounidense encargada de protección financiera al consumidor— señala explícitamente que medidas tradicionales como el ingreso o el patrimonio, aunque importantes, no capturan completamente el concepto de bienestar financiero. *(Fuente F131 — CFPB, 2015.)*

Su definición incorpora también la percepción de seguridad financiera y libertad de elección.

Por lo tanto:

> **ingreso ≠ bienestar financiero.**

---

## 3. El mismo ingreso puede producir situaciones diferentes

Dos personas con ingresos similares pueden encontrarse en situaciones financieras muy diferentes.

Pueden variar:

- gastos;
- deudas;
- responsabilidades familiares;
- costos de vivienda;
- capacidad de ahorro;
- necesidades;
- objetivos;
- estabilidad de los ingresos.

El CFPB describe el bienestar financiero como una condición que existe en un continuo no estrictamente alineado con el ingreso: algunas personas con ingresos altos no lo alcanzan, mientras que otras con medios modestos sí lo logran. *(Fuente F131 — CFPB, 2015.)*

---

## 4. No evaluar moralmente los ingresos

El sistema no debe interpretar:

> ingresos altos = éxito personal

ni:

> ingresos bajos = fracaso personal.

Los ingresos pueden depender de numerosos factores personales, laborales y estructurales.

El parámetro solamente registra la situación económica declarada.

---

## 5. Ingresos variables

Cuando los ingresos fluctúan, el sistema no debe asumir que existe un monto mensual fijo.

Puede resultar útil diferenciar:

- ingreso habitual;
- ingreso extraordinario;
- ingreso irregular;
- ingreso ocasional.

Pero no debe modificar artificialmente el dato informado.

---

## 6. Aplicación conversacional

Ante:

> «Este mes gané $800.000.»

el sistema registra:

**Ingresos mensuales: $800.000.**

No concluye:

> «Tus ingresos son suficientes.»

La suficiencia depende de otros factores.

---

## 7. Qué NO entra

No entra:

- evaluar moralmente el nivel de ingresos;
- comparar ingresos entre personas;
- definir qué ingreso debería tener la persona;
- asumir que más ingresos significan mayor felicidad;
- asumir que menos ingresos implican mala administración;
- diagnosticar problemas financieros a partir del monto aislado.

---

## 8. Frontera con MEN-71 y MEN-74

**MEN-70 — Ingresos** mide dinero recibido. **MEN-71 — Gastos** mide dinero gastado. No se debe interpretar ninguno de los dos de manera aislada.

Los ingresos son también un elemento contextual para comprender la capacidad de afrontar obligaciones (MEN-74 — Deudas), pero: ingresos altos ≠ ausencia de problemas de deuda, e ingresos bajos ≠ mala administración. Ver `RAG-MEN-71-GASTOS.md` y `RAG-MEN-74-DEUDAS.md`.

---

## 9. Principio operativo

> **MEN-70 registra el monto de ingresos declarado sin evaluarlo moralmente ni convertirlo, por sí solo, en una medida completa del bienestar financiero de la persona.**

---

# 10. Fuentes utilizadas

## F131 — Consumer Financial Protection Bureau (2015)

**Fuente:** *Financial Well-Being: The Goal of Financial Education.* Consumer Financial Protection Bureau (CFPB), enero de 2015.
**Nivel:** A | **Acceso:** abierto (publicación institucional de agencia federal)
**Licencia:** **dominio público** — declaración explícita del CFPB ("Information created by the CFPB is in the public domain and you may reproduce, publish, or otherwise use it without the Bureau's permission"), consistente con la doctrina general de obras del gobierno federal de EE. UU. (17 U.S.C. §105) — **uso comercial compatible**.
**Uso en esta hoja:** fundamentar que el ingreso no captura completamente el bienestar financiero, y que el bienestar financiero existe en un continuo no estrictamente alineado con el nivel de ingreso (§2, §3).
**Contenido confirmado:** el informe define el bienestar financiero como "a state of being wherein a person can fully meet current and ongoing financial obligations, can feel secure in their financial future, and is able to make choices that allow enjoyment of life", declara explícitamente que "traditional measures such as income or net worth, while important, do not fully capture this aspect of the concept of financial well-being", y describe los cuatro elementos centrales (control sobre las finanzas cotidianas y mensuales; capacidad de absorber un shock financiero; estar en curso hacia las metas financieras; libertad financiera para elegir cómo disfrutar la vida) — coincide con precisión con lo citado en §2 y §3.
**Nota de precisión de auditoría (título y fecha):** el borrador citaba esta fuente como "CFPB Financial Well-Being: Definition and Scale Development", sin fecha exacta. El título real y verificado del documento es *Financial Well-Being: The Goal of Financial Education* (enero de 2015); no se identificó un documento del CFPB con el título exacto citado por el borrador. Se corrige el título en esta hoja y en el Registro, sin impacto en el contenido citado (que corresponde con precisión al documento real). Autoría institucional (Consumer Financial Protection Bureau), sin autores individuales nombrados — consistente con la práctica habitual de publicaciones institucionales de esta agencia.

---

# 11. Licencias y uso comercial

| F-ID | Fuente | Licencia | Uso comercial |
| --- | --- | --- | --- |
| **F131** | CFPB (2015) | Dominio público | **Compatible** |

**La fuente de esta hoja es apta para uso comercial**, por tratarse de contenido de dominio público producido por una agencia del gobierno federal de Estados Unidos, sin restricción de tipo NC/NC-SA/NC-ND.

---

# 12. Trazabilidad

Cada bloque de conocimiento queda asociado en el Registro de Fuentes a: F-ID, parámetro, tema, afirmación, fuente, tipo, acceso, nivel de verificación, uso, licencia, fecha de verificación y revisión sugerida (2 años por defecto). El `rag_id` definitivo de los chunks se asignará durante el proceso de chunking.

---

## Estado de MEN-70

**F-ID:** F131 (nueva). Sin colisión directa ni inversa (grep contra los dieciocho scripts `build_registro_fuentes*.py` disponibles localmente, más verificación cruzada contra el Registro de Fuentes de Cuerpo - Alimentación, cuyo script no está disponible localmente; ningún resultado). Confirmado que F131 es el próximo F-ID real disponible, tal como se declaró al cierre del decimocuarto lote.
**Licencia:** dominio público, declaración explícita del CFPB, compatible con uso comercial.
**Título:** corregido durante la auditoría (ver Fuentes utilizadas).
**Auditoría independiente de Claude:** **completa.**

---

## Nota de verificación y auditoría (2026-09-12)

- **F-ID — colisión directa e inversa:** F131 no estaba usada por ningún script ni registrada bajo otro ID. Sin colisión.
- **F131 (CFPB, 2015):** verificada contra el texto oficial del informe (consumerfinance.gov / files.consumerfinance.gov). Título real, fecha, definición, los cuatro elementos y la declaración explícita sobre las limitaciones del ingreso como medida confirmados sin discrepancia respecto del contenido citado, con corrección del título exacto (el borrador usaba una paráfrasis, no el título real del documento).
- **Licencia verificada explícitamente:** se confirmó la declaración de dominio público del CFPB directamente en la política legal del sitio (consumerfinance.gov/privacy/website-privacy-policy), no solo por inferencia de la doctrina general de obras de gobierno.
- **Punto de cautela verificado con atención especial — ingreso no equivale a bienestar financiero ni a éxito o fracaso personal:** verificado, es el punto central de la hoja. §2 y §4 lo declaran explícitamente.

---

Este documento continúa con `RAG-MEN-71-GASTOS.md`, segunda hoja del decimoquinto lote.

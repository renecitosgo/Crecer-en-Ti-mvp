# RAG-MEN-72 — PRESUPUESTO

**Código:** `RAG-MEN-72-PRESUPUESTO`
**Parámetro:** MEN-72 — Presupuesto
**Pilar:** Mente
**Área:** Administración financiera
**Tipo:** Cuantificable
**Unidad / frecuencia:** Monto planificado por categoría / mes
**Pregunta guía:** «¿Armaste un presupuesto para este mes? ¿Lo estás siguiendo?»
**Puentes disponibles:** —
**Reglas específicas:** Reglas globales únicamente.
**Dominio:** Conocimiento aprobado de desarrollo personal, psicoeducación y organización de vida.
**Estado:** v1 — conocimiento general con evidencia institucional incorporada, **auditado y verificado independientemente el 2026-09-12**. Tercera hoja del decimoquinto lote.

> **Nota de fuentes:** F133 es fuente nueva, verificada contra el Registro global antes de incorporarse definitivamente: sin colisión directa ni inversa. Es la tercera y última de tres publicaciones distintas del CFPB usadas en este lote (ver RAG-MEN-70/F131 y RAG-MEN-71/F132).

---

## 1. Alcance

Este parámetro registra la existencia y seguimiento de un **presupuesto mensual organizado por categorías**.

La pregunta contiene dos dimensiones:

1. si la persona elaboró un presupuesto;
2. si lo está siguiendo.

No deben confundirse.

---

## 2. Presupuesto como herramienta de organización

Un presupuesto puede ayudar a una persona a visualizar:

- ingresos disponibles;
- gastos previstos;
- prioridades;
- compromisos;
- capacidad de ahorro;
- diferencias entre lo planificado y lo realizado.

El informe técnico de desarrollo de la Escala de Bienestar Financiero del CFPB identifica el control sobre las finanzas del día a día y del mes como uno de los cuatro elementos centrales del bienestar financiero. *(Fuente F133 — CFPB, 2017.)*

---

## 3. Presupuesto no significa rigidez absoluta

Un presupuesto es una planificación.

No constituye una obligación de que todos los gastos reales coincidan exactamente con las cifras previstas.

Pueden aparecer:

- gastos imprevistos;
- cambios de ingresos;
- nuevas prioridades;
- modificaciones de precios;
- emergencias;
- decisiones conscientes.

Por eso:

> **desviarse del presupuesto ≠ fracasar.**

La diferencia entre lo planificado y lo realizado puede ser información útil para revisar el presupuesto.

---

## 4. Presupuesto y realidad

El presupuesto puede servir como comparación entre:

**lo que esperaba hacer**

y

**lo que efectivamente ocurrió.**

El sistema debe utilizar esa diferencia como información para aprender sobre la propia organización financiera, no como una puntuación moral.

---

## 5. No existe un único presupuesto correcto

Las categorías y porcentajes pueden variar según:

- ingresos;
- responsabilidades;
- país;
- costo de vida;
- objetivos;
- composición familiar;
- obligaciones;
- situación laboral.

Crecer en Ti no debe imponer una fórmula universal de distribución del dinero.

---

## 6. Aplicación conversacional

Ante:

> «Armé un presupuesto, pero este mes me pasé en alimentación.»

El sistema puede explorar:

> «¿Fue un gasto extraordinario o es algo que viene ocurriendo varios meses?»

Puede ayudar a identificar patrones.

No debe responder automáticamente:

> «No cumpliste el presupuesto.»

---

## 7. Qué NO entra

No entra:

- imponer porcentajes universales;
- tratar el presupuesto como obligación rígida;
- considerar desviaciones como fracaso moral;
- indicar qué categoría debe reducirse sin conocer el contexto;
- dar recomendaciones de inversión o productos financieros;
- sustituir asesoramiento profesional.

---

## 8. Frontera con MEN-71 y MEN-73

**MEN-71** registra lo que efectivamente se gastó. **MEN-72** registra lo que se planificó gastar y si se está siguiendo esa planificación. Por lo tanto: gasto real ≠ presupuesto. Ver `RAG-MEN-71-GASTOS.md`.

El presupuesto puede incluir una categoría de ahorro, pero: presupuesto de ahorro ≠ ahorro efectivamente realizado. MEN-73 registra el resultado declarado. Ver `RAG-MEN-73-AHORRO.md`.

---

## 9. Principio operativo

> **MEN-72 registra la existencia y el seguimiento de un presupuesto sin tratarlo como obligación rígida ni convertir una desviación en fracaso moral.**

---

# 10. Fuentes utilizadas

## F133 — Consumer Financial Protection Bureau (2017)

**Fuente:** *CFPB Financial Well-Being Scale: Scale Development Technical Report.* Consumer Financial Protection Bureau (CFPB), mayo de 2017.
**Nivel:** A | **Acceso:** abierto (publicación institucional de agencia federal)
**Licencia:** **dominio público** — declaración explícita del CFPB — **uso comercial compatible**.
**Uso en esta hoja:** fundamentar que el control sobre las finanzas del día a día y del mes —dimensión directamente relacionada con la planificación presupuestaria— es uno de los cuatro elementos centrales del bienestar financiero según el CFPB (§2).
**Contenido confirmado:** el informe técnico describe el desarrollo y la validación psicométrica (confiabilidad y validez) de la Escala de Bienestar Financiero del CFPB. Su introducción reafirma textualmente la definición de bienestar financiero y los cuatro elementos, incluyendo "having control over day-to-day, month-to-month finances" como el primero de ellos — coincide con precisión con lo citado en §2. Autoría institucional (Consumer Financial Protection Bureau), sin autores individuales nombrados.
**Nota de precisión de auditoría:** el título citado por el borrador ("CFPB Financial Well-Being Scale: Scale Development Technical Report") coincide de forma exacta con el título real de este documento — de las tres fuentes CFPB de este lote, es la única cuyo título el borrador ya citaba con precisión. Se confirmó la fecha exacta (mayo de 2017) y se verificó que se trata de un documento distinto de F131 (enero de 2015) y F132 (diciembre de 2015) — ver nota de distinción en `RAG-MEN-71-GASTOS.md`.

---

# 11. Licencias y uso comercial

| F-ID | Fuente | Licencia | Uso comercial |
| --- | --- | --- | --- |
| **F133** | CFPB (2017) | Dominio público | **Compatible** |

**La fuente de esta hoja es apta para uso comercial**, por tratarse de contenido de dominio público producido por una agencia del gobierno federal de Estados Unidos, sin restricción de tipo NC/NC-SA/NC-ND.

---

# 12. Trazabilidad

Cada bloque de conocimiento queda asociado en el Registro de Fuentes a: F-ID, parámetro, tema, afirmación, fuente, tipo, acceso, nivel de verificación, uso, licencia, fecha de verificación y revisión sugerida (2 años por defecto). El `rag_id` definitivo de los chunks se asignará durante el proceso de chunking.

---

## Estado de MEN-72

**F-ID:** F133 (nueva). Sin colisión directa ni inversa.
**Licencia:** dominio público, declaración explícita del CFPB, compatible con uso comercial.
**Título:** coincide exactamente con el citado por el borrador; fecha exacta (mayo de 2017) confirmada.
**Auditoría independiente de Claude:** **completa.**

---

## Nota de verificación y auditoría (2026-09-12)

- **F-ID — colisión directa e inversa:** F133 no estaba usada por ningún script ni registrada bajo otro ID. Sin colisión.
- **F133 (CFPB, mayo de 2017):** verificada contra el texto oficial del informe técnico (files.consumerfinance.gov). Título, fecha y contenido (desarrollo psicométrico de la escala; reafirmación de los cuatro elementos, incluido el control sobre finanzas cotidianas y mensuales) confirmados sin discrepancia.
- **Cierre de la verificación cruzada de las tres fuentes CFPB del lote (F131, F132, F133):** con esta tercera fuente se completó la confirmación de que se trata de tres documentos del CFPB genuinamente distintos, publicados en fechas diferentes (enero 2015, diciembre 2015, mayo 2017), y no de una misma fuente registrada tres veces bajo distintos F-ID.
- **Punto de cautela verificado con atención especial — desviarse del presupuesto no es fracaso:** verificado, es el punto central de la hoja. §3 y §4 lo declaran explícitamente.

---

Este documento continúa con `RAG-MEN-73-AHORRO.md`, cuarta hoja del decimoquinto lote.

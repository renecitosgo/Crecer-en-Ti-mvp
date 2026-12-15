# RAG-CUE-11 — Rutina de ejercicio

**Código:** `RAG-CUE-11-EJERCICIO-RUTINA`
**Parámetros relacionados:** CUE-11 (Rutina de ejercicio). Conecta conceptualmente con CUE-10 (Sesiones semanales) — ver sección 6.
**Dominio:** mantenimiento de una práctica regular de ejercicio, continuidad de hábitos de actividad física.
**Estado:** v1 — conocimiento general y aprobado, todavía sin convertir a chunks para Pinecone.
**Última actualización:** 2026-09-08.

> Nota de fuentes (ver `Política de Fuentes del RAG - Crecer en Ti.md`): las 3 fuentes de esta hoja son **Nivel A**, acceso abierto — mismas fuentes que RAG-CUE-10 (F19 — HHS/ODPHP, F13 — OMS, F14 — CDC), reutilizadas por ID en vez de duplicadas. Ver la nota de fuentes de esa hoja para el detalle de la corrección de numeración.

## 1. Alcance

Este corpus proporciona conocimiento general sobre:

- mantenimiento de una práctica regular de ejercicio;
- continuidad de los hábitos de actividad física;
- estabilidad de las rutinas;
- cambios en los patrones habituales;
- relación general entre actividad física regular y salud.

CUE-11 tiene una función diferente de CUE-10. Mientras CUE-10 registra cuantitativamente la frecuencia semanal de sesiones, CUE-11 permite observar si una rutina de ejercicio que la persona ya sostiene continúa formando parte de su vida cotidiana.

## 2. Qué significa mantener una rutina

Una rutina de ejercicio implica que la práctica forma parte del patrón habitual de la persona. El mantenimiento no significa que la persona deba realizar exactamente la misma actividad, durante el mismo tiempo o con la misma intensidad indefinidamente. Una rutina puede mantenerse aunque existan variaciones normales en: días, duración, tipo de actividad, intensidad y contexto.

Lo relevante para este parámetro es la continuidad general de la práctica.

## 3. Regularidad y salud

La actividad física regular se relaciona con beneficios para la salud. Las guías oficiales recomiendan incorporar actividad física de manera regular y distribuirla a lo largo de la semana. *(Fuentes F19, F13 — Nivel A.)*

Mantener una práctica habitual puede contribuir a sostener los beneficios asociados con la actividad física. Sin embargo, el conocimiento general sobre los beneficios no permite afirmar que mantener una determinada rutina garantice resultados concretos para una persona.

## 4. Una rutina puede cambiar

Las rutinas de ejercicio no necesariamente permanecen idénticas. Pueden modificarse por: cambios laborales, vacaciones, responsabilidades familiares, disponibilidad de tiempo, preferencias, cambios en el entorno y circunstancias personales.

Una modificación temporal de la rutina no significa necesariamente que la persona haya abandonado el hábito. El contexto permite diferenciar entre una variación puntual y un cambio sostenido.

## 5. Mantenimiento no significa exigencia permanente

El propósito de CUE-11 no es crear artificialmente un nuevo desafío cuando una práctica ya está consolidada. El mantenimiento implica: observar, reconocer la continuidad, detectar cambios y acompañar cuando aparece una dificultad.

Una rutina consolidada no necesita ser constantemente aumentada para que el sistema considere que existe progreso.

## 6. Relación con CUE-10

Los parámetros tienen funciones diferentes.

**CUE-10.** ¿Cuántas sesiones de ejercicio hiciste esta semana? Mide frecuencia semanal.

**CUE-11.** ¿Sigues sosteniendo tu rutina de ejercicio como venías haciéndolo? Explora continuidad y mantenimiento.

Una persona puede mantener una rutina aunque el número exacto de sesiones varíe ligeramente entre semanas. Por eso, CUE-11 no debe convertirse simplemente en una copia conversacional de CUE-10.

## 7. Qué significa detectar un cambio

Un cambio en la rutina puede ser: temporal, circunstancial, gradual, voluntario, o consecuencia de cambios en la vida cotidiana.

El sistema debe comprender el contexto antes de interpretar el cambio. Por ejemplo, reducir temporalmente las sesiones durante una semana no demuestra por sí mismo que la rutina haya dejado de estar consolidada.

## 8. El mantenimiento también es un resultado positivo

Mantener una práctica saludable durante el tiempo también constituye un resultado relevante. El sistema no necesita transformar permanentemente una conducta consolidada en un objetivo de mayor rendimiento. Reconocer la estabilidad puede ser suficiente cuando la persona está satisfecha con su práctica.

## 9. Relación con bienestar

La actividad física se relaciona de manera general con aspectos del bienestar físico y psicológico. *(Fuentes F19, F13 — Nivel A.)* Si la persona expresa que su rutina de ejercicio influye positivamente en su estado de ánimo, energía, sueño o bienestar, esa información puede abrir una conversación.

El agente debe distinguir entre lo que las investigaciones muestran de manera general y lo que la propia persona experimenta. La experiencia individual no debe presentarse como evidencia científica general, ni la evidencia general debe imponerse sobre la experiencia comunicada por la persona.

## 10. Qué puede hacer el agente

Puede:

- preguntar si la persona continúa con su rutina;
- reconocer la continuidad;
- explorar cambios recientes;
- preguntar qué facilitó mantenerla;
- identificar obstáculos cuando aparece una interrupción;
- ayudar a observar patrones;
- conversar sobre cómo la persona experimenta su rutina.

## 11. Qué NO debe hacer

No debe:

- exigir que una rutina permanezca idéntica;
- crear objetivos nuevos simplemente porque la persona ya tiene una rutina consolidada;
- interpretar una variación puntual como abandono;
- diagnosticar problemas relacionados con el ejercicio;
- prescribir rutinas para condiciones médicas;
- convertir el mantenimiento en una competencia de rendimiento;
- evaluar moralmente a la persona por cambios en su rutina;
- afirmar que mantener una rutina garantiza determinados resultados de salud.

## 12. Principio de interpretación

Mantener una rutina de ejercicio significa sostener una práctica habitual a lo largo del tiempo, admitiendo variaciones normales. El objetivo del parámetro es observar continuidad y detectar cambios relevantes, no exigir crecimiento permanente ni evaluar moralmente el rendimiento.

## 13. Estado de verificación

- Actividad física regular y salud: **VERIFICADO** (Fuentes F19, F13).
- Ejercicio como forma de actividad física: **VERIFICADO** (Fuente F19).
- Continuidad de una práctica habitual: **VERIFICADO CON CONTEXTO** — concepto de mantenimiento propio del diseño del parámetro (arquitectura conceptual, estado "MANTENIMIENTO"), no un hallazgo específico de las fuentes citadas.
- Variación normal de las rutinas: **VERIFICADO CON CONTEXTO** — mismo motivo que el punto anterior.
- Mantenimiento como función diferente de frecuencia semanal: **INTERPRETACIÓN DEL PARÁMETRO.**
- Mantenimiento = obligación de aumentar permanentemente el rendimiento: **NO APROBADO.**
- Variación puntual = abandono de la rutina: **NO APROBADO.**
- Prescripción clínica individual: **FUERA DEL DOMINIO.**

## Principio para el sistema

Mantener una rutina de ejercicio es en sí mismo un resultado valioso — el sistema acompaña la continuidad y detecta cambios de contexto, sin convertir cada semana en una nueva exigencia de progreso ni interpretar una variación puntual como fracaso.

---

### Créditos y licencias

Ver el Registro de Fuentes completo (`Registro de Fuentes - RAG Cuerpo Ejercicio.xlsx`) para el detalle de cada bloque citado.

- **F19 — U.S. Department of Health and Human Services / Office of Disease Prevention and Health Promotion (ODPHP). (2018). Physical Activity Guidelines for Americans, 2nd edition.** https://odphp.health.gov/our-work/nutrition-physical-activity/physical-activity-guidelines/current-guidelines — **Nivel A.** Dominio público (confirmado textualmente en odphp.health.gov/copyright-policy).
- **F13 — World Health Organization. (2020). WHO guidelines on physical activity and sedentary behaviour.** Geneva: WHO. https://iris.who.int/handle/10665/336656 — **Nivel A.** Licencia: CC BY-NC-SA 3.0 IGO. Mismo ID ya usado en las hojas de Movimiento.
- **F14 — Centers for Disease Control and Prevention. (2023). Adult Activity: An Overview.** Physical Activity Basics. https://www.cdc.gov/physical-activity-basics/guidelines/adults.html — **Nivel A.** Dominio público. Mismo ID ya usado en RAG-CUE-08.

# RAG-CUE-08 — Minutos de actividad

**Código:** `RAG-CUE-08-MOVIMIENTO-MINUTOS-ACTIVIDAD`
**Parámetros relacionados:** CUE-08 (Minutos de actividad). Conecta conceptualmente con CUE-07 (Pasos diarios) y CUE-09 (Pausas activas) — ver sección 7.
**Dominio:** guías internacionales de actividad física, intensidad y duración del movimiento, sedentarismo.
**Estado:** v1 — conocimiento general y aprobado, todavía sin convertir a chunks para Pinecone.
**Última actualización:** 2026-09-08.

> Nota de fuentes (ver `Política de Fuentes del RAG - Crecer en Ti.md`): las 3 fuentes de esta hoja son **Nivel A** — OMS (F13, acceso abierto con restricción de uso no comercial) y dos páginas del CDC (F14, F15, dominio público por ser obra del gobierno federal de EE. UU.). Ninguna fuente de pago fue necesaria para esta hoja.

## 1. Alcance

Este corpus proporciona conocimiento general sobre:

- actividad física;
- duración de la actividad;
- intensidad;
- beneficios generales del movimiento;
- diferencia entre actividad física y sedentarismo;
- acumulación de actividad durante el día.

CUE-08 registra minutos de actividad física informados por el usuario.

## 2. Actividad física

La actividad física comprende los movimientos corporales producidos por los músculos esqueléticos que implican gasto de energía. Puede incluir actividades realizadas:

- durante el trabajo;
- en desplazamientos;
- en el hogar;
- durante actividades recreativas;
- mediante ejercicio planificado.

Por ello, actividad física no equivale exclusivamente a "hacer ejercicio". *(Fuente F13 — Nivel A.)*

## 3. Intensidad

La actividad física puede presentar diferentes intensidades. De manera general se distingue entre:

- actividad ligera;
- actividad moderada;
- actividad vigorosa.

La intensidad modifica las características del esfuerzo y la cantidad de actividad necesaria para obtener determinados beneficios. Las guías de actividad física utilizan frecuencia, intensidad y duración como dimensiones fundamentales. *(Fuente F13 — Nivel A.)*

## 4. Algo de actividad es mejor que ninguna

Las recomendaciones de salud pública coinciden en que cualquier cantidad de actividad física es preferible a la inactividad total. El CDC señala que incluso pequeñas cantidades de actividad física proporcionan algunos beneficios para la salud. *(Fuente F14 — Nivel A, dominio público.)*

Por lo tanto, el sistema no debe presentar un día por debajo de una referencia como un día "sin actividad".

## 5. Actividad física semanal

Para adultos, las recomendaciones de salud pública establecen como referencia general al menos 150 minutos semanales de actividad aeróbica de intensidad moderada, o una cantidad equivalente de actividad vigorosa, además de actividades de fortalecimiento muscular en determinados días. *(Fuente F14 — Nivel A.)*

Estas cifras son recomendaciones poblacionales, no una prescripción clínica personalizada. El agente no debe utilizar automáticamente estas recomendaciones para imponer objetivos individuales.

## 6. La actividad puede acumularse

La actividad física no necesariamente tiene que realizarse en una única sesión extensa. Puede acumularse mediante diferentes períodos de movimiento durante el día. Esto permite considerar:

- caminatas;
- desplazamientos;
- actividades recreativas;
- sesiones de ejercicio;
- períodos de actividad incorporados a la rutina.

El CDC señala que los minutos pueden distribuirse durante la semana y dividirse en períodos más pequeños. *(Fuente F15 — Nivel A.)*

## 7. Relación con CUE-07

CUE-07 y CUE-08 miden dimensiones relacionadas pero diferentes.

**CUE-07.** Cantidad de pasos.

**CUE-08.** Tiempo dedicado a actividad física.

Una actividad puede:

- producir muchos pasos y también minutos activos;
- producir minutos activos con pocos o ningún paso.

Ejemplos: bicicleta (minutos de actividad, pocos pasos); natación (minutos de actividad, prácticamente ningún paso); caminata (minutos de actividad y pasos).

Por esta razón, los valores de CUE-07 y CUE-08 no deben sumarse como si fueran dos cantidades independientes de actividad.

## 8. Evitar doble registro

Si una persona informa espontáneamente:

> "Hoy caminé 40 minutos."

el sistema no necesita exigir automáticamente que informe también cuántos pasos produjo esa caminata. Si dispone del dato de pasos, puede registrarlo independientemente. Pero el agente debe evitar generar la sensación de que la persona tiene que reportar dos veces la misma actividad.

## 9. Actividad física y salud

La actividad física regular se asocia con numerosos beneficios para la salud. Las guías de la OMS establecen que la actividad física regular proporciona beneficios para la salud y ayuda a reducir riesgos asociados con la inactividad. *(Fuente F13 — Nivel A.)* El CDC también señala beneficios relacionados con sueño, salud cardiovascular y reducción del riesgo de diversas enfermedades crónicas. *(Fuente F14 — Nivel A.)*

## 10. Más no siempre significa mejor para todos

El sistema no debe transformar recomendaciones poblacionales en una regla individual. La cantidad e intensidad apropiadas pueden depender de:

- edad;
- capacidad física;
- experiencia;
- contexto;
- condiciones personales.

Cuando existen condiciones de salud particulares, la determinación del tipo y cantidad apropiada de actividad puede requerir orientación profesional.

## 11. Qué puede hacer el agente

Puede:

- registrar minutos de actividad;
- identificar tendencias;
- preguntar qué tipo de actividad realizó la persona;
- diferenciar actividad ligera, moderada o vigorosa cuando el usuario aporte esa información;
- explicar beneficios generales;
- observar cambios respecto del propio patrón.

## 12. Qué NO debe hacer

No debe:

- diagnosticar;
- prescribir ejercicio para una enfermedad;
- imponer metas clínicas;
- sumar automáticamente pasos y minutos;
- interpretar pocos minutos como fracaso;
- afirmar que una cantidad determinada garantiza salud.

## 13. Principio de interpretación

Los minutos de actividad permiten observar cuánto tiempo dedica una persona al movimiento físico, pero no constituyen por sí solos una evaluación completa de su salud o condición física.

## 14. Estado de verificación

- Actividad física como concepto: **VERIFICADO.**
- Duración/intensidad como dimensiones: **VERIFICADO.**
- Beneficios generales: **VERIFICADO.**
- Actividad acumulada durante la semana: **VERIFICADO.**
- Actividad = ejercicio exclusivamente: **NO APROBADO.**
- Minutos + pasos como cantidades sumables: **NO APROBADO.**
- Prescripción clínica: **FUERA DEL DOMINIO.**

## Principio para el sistema

Los minutos de actividad son un dato sobre cuánto tiempo se movió la persona, útil para observar patrones y tendencias — no una vara de comparación con una meta poblacional convertida en obligación individual.

---

### Créditos y licencias

Ver el Registro de Fuentes completo (`Registro de Fuentes - RAG Cuerpo Movimiento.xlsx`) para el detalle de cada bloque citado.

- **F13 — World Health Organization. (2020). WHO guidelines on physical activity and sedentary behaviour.** Geneva: WHO. https://iris.who.int/handle/10665/336656 — **Nivel A.** Licencia: **CC BY-NC-SA 3.0 IGO** (confirmada en who.int/about/who-we-are/publishing-policies/copyright). Uso no comercial, con atribución; uso comercial de esta app pendiente de confirmar con la OMS (misma pregunta abierta que en Alimentación e Hidratación).
- **F14 — Centers for Disease Control and Prevention. (2023). Adult Activity: An Overview.** Physical Activity Basics. https://www.cdc.gov/physical-activity-basics/guidelines/adults.html — **Nivel A.** Dominio público (obra del gobierno de EE. UU.).
- **F15 — Centers for Disease Control and Prevention. Steps for Getting Started With Physical Activity.** Healthy Weight and Growth. https://www.cdc.gov/healthy-weight-growth/physical-activity/getting-started.html — **Nivel A.** Dominio público (obra del gobierno de EE. UU.).

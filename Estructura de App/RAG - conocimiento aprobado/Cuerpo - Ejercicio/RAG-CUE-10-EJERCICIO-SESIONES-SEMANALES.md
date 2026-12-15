# RAG-CUE-10 — Sesiones semanales

**Código:** `RAG-CUE-10-EJERCICIO-SESIONES-SEMANALES`
**Parámetros relacionados:** CUE-10 (Sesiones semanales). Conecta conceptualmente con CUE-11 (Rutina de ejercicio) — ver sección 11. También con CUE-07 (Pasos diarios) y CUE-08 (Minutos de actividad), del área Movimiento.
**Dominio:** actividad física, ejercicio estructurado, frecuencia de la práctica.
**Estado:** v1 — conocimiento general y aprobado, todavía sin convertir a chunks para Pinecone.
**Última actualización:** 2026-09-08.

> Nota de fuentes (ver `Política de Fuentes del RAG - Crecer en Ti.md`): las 3 fuentes de esta hoja son **Nivel A**, acceso abierto. Se corrigió una colisión de numeración respecto de la propuesta original: el documento de la OMS ya estaba registrado como **F13** (usado en las hojas de Movimiento) y la página del CDC ya estaba registrada como **F14** — se reutilizan esos IDs en vez de crear duplicados (F20/F19 en la numeración original). El documento del HHS/ODPHP es una fuente nueva de esta sesión y toma el siguiente ID disponible, **F19** (el último usado hasta ahora era F18, en el área Movimiento). Ninguna fuente de pago fue necesaria para esta hoja.

## 1. Alcance

Este corpus proporciona conocimiento general sobre:

- actividad física;
- ejercicio;
- frecuencia de las sesiones;
- regularidad de la práctica;
- relación entre actividad física y salud;
- dimensiones que intervienen en una práctica de ejercicio;
- diferencia entre actividad física cotidiana y ejercicio estructurado.

CUE-10 registra cuántas sesiones de ejercicio realizó la persona durante una semana.

El dato representa principalmente la frecuencia de la práctica y no constituye, por sí solo, una medida completa de la cantidad o intensidad de actividad física de una persona.

## 2. Qué es la actividad física

La actividad física comprende el movimiento corporal producido por los músculos esqueléticos que implica un aumento del gasto energético. Puede producirse durante:

- desplazamientos;
- actividades laborales;
- tareas domésticas;
- actividades recreativas;
- actividades deportivas;
- ejercicio estructurado.

La actividad física, por lo tanto, forma parte de numerosas situaciones de la vida cotidiana y no se limita a las sesiones formales de ejercicio. *(Fuente F19 — Nivel A.)*

## 3. Qué es el ejercicio

El ejercicio es una forma de actividad física que se caracteriza por ser planificada, estructurada y repetitiva, y que se realiza con el objetivo de mejorar o mantener uno o más componentes de la condición física o la salud. *(Fuente F19 — Nivel A.)*

Por lo tanto:

> Todo ejercicio es actividad física, pero no toda actividad física es ejercicio.

Esta distinción es importante para interpretar correctamente CUE-10. Una persona puede caminar durante sus desplazamientos cotidianos, realizar tareas físicas o mantenerse activa durante el día sin que esas actividades constituyan necesariamente una sesión formal de ejercicio.

## 4. Qué mide CUE-10

CUE-10 registra:

> Número de sesiones de ejercicio realizadas durante una semana.

El indicador permite observar principalmente la frecuencia de la práctica. Por ejemplo: 0 sesiones, 1 sesión, 2 sesiones, 3 sesiones, 4 sesiones, etc.

El número de sesiones no describe por sí mismo:

- cuánto duró cada sesión;
- qué actividad realizó la persona;
- qué intensidad tuvo;
- qué cantidad total de actividad física realizó;
- cuánto tiempo permaneció sedentaria.

Por eso debe interpretarse como un indicador específico, no como una valoración completa del nivel de actividad física.

## 5. Frecuencia, duración e intensidad son dimensiones diferentes

Una práctica de ejercicio puede describirse mediante distintas características. Entre ellas se encuentran:

- **frecuencia:** cuántas veces se realiza;
- **duración:** cuánto tiempo dura cada sesión;
- **intensidad:** qué esfuerzo requiere la actividad.

CUE-10 registra principalmente la primera dimensión. Por ello, dos personas que realizan el mismo número de sesiones semanales pueden tener prácticas muy diferentes en cuanto a duración, intensidad y tipo de actividad. El número de sesiones no debe interpretarse aisladamente como una medida completa del ejercicio realizado.

## 6. La regularidad de la práctica

La actividad física regular se relaciona con beneficios para la salud. Las recomendaciones de actividad física para adultos se expresan habitualmente considerando períodos semanales y contemplan que la actividad pueda distribuirse a lo largo de la semana. *(Fuente F19 — Nivel A.)*

La regularidad permite observar si una práctica aparece de manera sostenida en el tiempo, en lugar de concentrarse únicamente en episodios aislados. CUE-10 puede ayudar a observar esa evolución mediante el registro de las sesiones realizadas semana tras semana.

## 7. Actividad física y salud

La actividad física regular está asociada con diversos beneficios para la salud. Las guías oficiales describen asociaciones entre actividad física y: salud cardiovascular, reducción del riesgo de determinadas enfermedades crónicas, salud metabólica, salud mental, función cognitiva, sueño y calidad de vida. *(Fuentes F19, F13 — Nivel A.)*

La magnitud y naturaleza de los beneficios dependen de características de la actividad y de la persona. Por ello, el conocimiento del RAG debe utilizarse para contextualizar la práctica general y no para garantizar resultados individuales.

## 8. Alguna actividad es mejor que ninguna

Las recomendaciones oficiales reconocen que realizar alguna actividad física es preferible a permanecer completamente inactivo. Los beneficios pueden observarse incluso con cantidades inferiores a los niveles recomendados para obtener beneficios sustanciales. *(Fuente F14 — Nivel A.)*

Por lo tanto, el sistema no debe interpretar automáticamente que una persona que todavía no alcanza una recomendación poblacional no obtiene ningún beneficio de su actividad. El registro debe permitir observar la evolución de la práctica.

## 9. Recomendaciones poblacionales

Las guías de actividad física proporcionan referencias generales para la población. Para adultos, las recomendaciones incluyen como referencia general: actividad aeróbica de intensidad moderada durante **150 a 300 minutos semanales**, o una cantidad equivalente de actividad vigorosa, y actividades de fortalecimiento muscular en **al menos dos días por semana**. *(Fuente F19 — Nivel A; cifra exacta confirmada textualmente contra la página oficial de ODPHP: "adults need at least 150 to 300 minutes of moderate-intensity aerobic activity... each week" y "muscle-strengthening activity... at least 2 days each week".)*

Estos valores sirven como referencias poblacionales. No deben transformarse automáticamente en una prescripción individual ni utilizarse para diagnosticar si una persona está saludable o enferma.

Además, CUE-10 mide sesiones, mientras que estas recomendaciones consideran también duración e intensidad. Por lo tanto, sesiones semanales y minutos semanales no son indicadores intercambiables.

## 10. Distribución de la actividad durante la semana

La actividad física puede distribuirse a lo largo de la semana. No es necesario interpretar la práctica únicamente a partir de una única sesión aislada. *(Fuentes F19, F14 — Nivel A.)* El registro semanal permite observar patrones como:

- ausencia de sesiones;
- práctica ocasional;
- práctica relativamente regular;
- cambios en la frecuencia a lo largo del tiempo.

La distribución concreta de las sesiones puede variar según las circunstancias de cada persona.

## 11. Relación con CUE-07 y CUE-08

CUE-10 debe distinguirse de otros parámetros del área Cuerpo.

**CUE-07 — Pasos diarios.** Registra un indicador específico de movimiento acumulado: cantidad de pasos.

**CUE-08 — Minutos de actividad.** Registra minutos de actividad física y puede incluir actividades que no se reflejan adecuadamente en pasos, como ciclismo o natación.

**CUE-10 — Sesiones semanales.** Registra frecuencia de sesiones de ejercicio.

Estos parámetros pueden estar relacionados, pero no representan exactamente lo mismo. Una sesión de ejercicio puede generar pasos o minutos de actividad, pero no debe asumirse que los tres indicadores son independientes ni sumarse mecánicamente.

## 12. Ejercicio y bienestar

La actividad física también puede relacionarse con aspectos del bienestar psicológico, incluyendo el estado de ánimo. La evidencia científica y las guías de actividad física reconocen beneficios relacionados con la salud mental y el bienestar. *(Fuentes F19, F13 — Nivel A.)*

Esto permite utilizar el ejercicio como posible punto de conversación cuando el usuario menciona cambios en su estado de ánimo, energía o bienestar. Sin embargo, la existencia de una asociación general no permite afirmar que una determinada sesión vaya a producir necesariamente un efecto psicológico concreto en una persona.

## 13. Interpretación del número de sesiones

El número registrado por CUE-10 debe entenderse como un dato contextual. Por ejemplo:

> "Esta semana hiciste dos sesiones."

Es una descripción del registro. No significa automáticamente "Hiciste poco ejercicio". Tampoco significa "Hiciste suficiente ejercicio".

Para comprender qué representa el dato pueden ser relevantes: tipo de ejercicio, duración, intensidad, regularidad histórica, objetivos de la persona y contexto actual.

## 14. El indicador no es una evaluación moral

La cantidad de sesiones realizadas no constituye una medida del valor, voluntad o responsabilidad de la persona. La frecuencia puede verse afectada por: trabajo, horarios, responsabilidades familiares, disponibilidad, descanso, acceso a espacios o recursos, preferencias y circunstancias personales.

Por lo tanto, un número menor de sesiones no debe interpretarse automáticamente como falta de voluntad.

## 15. Qué puede hacer el agente

Puede:

- registrar las sesiones realizadas;
- observar cambios en la frecuencia;
- preguntar qué tipo de ejercicio realizó la persona;
- explorar duración e intensidad cuando sea relevante;
- reconocer progresos en la regularidad;
- ayudar a la persona a observar su propio patrón;
- relacionar el ejercicio con bienestar cuando el contexto lo justifique.

## 16. Qué NO debe hacer

No debe:

- diagnosticar enfermedades;
- prescribir ejercicio para una condición médica;
- establecer una rutina clínica individual;
- interpretar automáticamente un número de sesiones como suficiente o insuficiente;
- confundir sesiones de ejercicio con toda la actividad física;
- presentar recomendaciones poblacionales como obligación individual;
- afirmar que una cantidad concreta de sesiones garantiza un resultado de salud;
- evaluar moralmente a la persona por la cantidad de ejercicio realizada.

## 17. Principio de interpretación

CUE-10 mide la frecuencia semanal de sesiones de ejercicio. El número de sesiones es un indicador parcial de la práctica y debe interpretarse junto con el contexto, sin convertir una recomendación poblacional ni un dato cuantitativo en una evaluación moral o clínica de la persona.

## 18. Estado de verificación

- Definición de actividad física: **VERIFICADO** (Fuente F19).
- Definición de ejercicio: **VERIFICADO** (Fuente F19).
- Actividad física ≠ ejercicio: **VERIFICADO.**
- Frecuencia como dimensión de la actividad física: **VERIFICADO (parcial)** — concepto estándar de las guías (marco FITT), no citado palabra por palabra.
- Frecuencia ≠ duración ≠ intensidad: **VERIFICADO (parcial).**
- Relación entre actividad física regular y salud: **VERIFICADO** (Fuentes F19, F13).
- Beneficios generales sobre salud y bienestar: **VERIFICADO** (Fuentes F19, F13).
- Recomendaciones poblacionales (150-300 min/semana, fortalecimiento 2+ días): **VERIFICADO** — cifra exacta confirmada textualmente contra la página oficial de ODPHP.
- Alguna actividad es mejor que ninguna: **VERIFICADO** (Fuente F14).
- Número de sesiones como indicador parcial: **VERIFICADO / INTERPRETACIÓN DEL PARÁMETRO.**
- Sesiones semanales = medida completa de actividad física: **NO APROBADO.**
- Número de sesiones = evaluación de suficiencia individual: **NO APROBADO.**
- Prescripción clínica individual: **FUERA DEL DOMINIO.**

## Principio para el sistema

Las sesiones semanales de ejercicio son un indicador de frecuencia, no una medida completa de la práctica de actividad física ni una vara de evaluación moral — su valor está en observar regularidad y evolución, no en compararse contra una cifra poblacional convertida en obligación individual.

---

### Créditos y licencias

Ver el Registro de Fuentes completo (`Registro de Fuentes - RAG Cuerpo Ejercicio.xlsx`) para el detalle de cada bloque citado.

- **F19 — U.S. Department of Health and Human Services / Office of Disease Prevention and Health Promotion (ODPHP). (2018). Physical Activity Guidelines for Americans, 2nd edition.** https://odphp.health.gov/our-work/nutrition-physical-activity/physical-activity-guidelines/current-guidelines — **Nivel A.** Dominio público (confirmado textualmente en odphp.health.gov/copyright-policy: "The information presented on odphp.health.gov...is in the public domain. This means it may be freely distributed and copied"). Base redactada de esta hoja para la definición de actividad física/ejercicio y las cifras exactas de recomendación poblacional (150-300 min/semana; fortalecimiento 2+ días).
- **F13 — World Health Organization. (2020). WHO guidelines on physical activity and sedentary behaviour.** Geneva: WHO. https://iris.who.int/handle/10665/336656 — **Nivel A.** Licencia: CC BY-NC-SA 3.0 IGO. Mismo ID ya usado en las hojas de Movimiento (CUE-08, CUE-09) — no se duplicó como fuente nueva.
- **F14 — Centers for Disease Control and Prevention. (2023). Adult Activity: An Overview.** Physical Activity Basics. https://www.cdc.gov/physical-activity-basics/guidelines/adults.html — **Nivel A.** Dominio público (obra del gobierno de EE. UU.). Mismo ID ya usado en la hoja RAG-CUE-08 — no se duplicó como fuente nueva.

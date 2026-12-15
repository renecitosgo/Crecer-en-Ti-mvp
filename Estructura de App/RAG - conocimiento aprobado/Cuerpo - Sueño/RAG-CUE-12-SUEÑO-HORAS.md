# RAG-CUE-12 — Horas de sueño

**Código:** `RAG-CUE-12-SUEÑO-HORAS`
**Parámetros relacionados:** CUE-12 (Horas de sueño). Conecta conceptualmente con CUE-13 (Regularidad horaria), CUE-14 (Calidad percibida) y CUE-15 (Sensación al despertar) — ver sección 11.
**Dominio:** duración del sueño, necesidad general de sueño en adultos, sueño y salud.
**Estado:** v1 — conocimiento general y aprobado, todavía sin convertir a chunks para Pinecone.
**Última actualización:** 2026-10-13 (antes: 2026-09-08).

> **Actualización 2026-10-13:** se agrega el «Umbral de seguridad para la marca Alerta» (fuente nueva F196). No cambia el resto del contenido aprobado.

> Nota de fuentes (ver `Política de Fuentes del RAG - Crecer en Ti.md`): las 4 fuentes de esta hoja son **Nivel A**. Los IDs finales (F20-F23) difieren de la numeración provisional que trajo el usuario (F21-F24), corregidos contra el último registro acumulativo (el ID F19 ya estaba tomado por la guía HHS/ODPHP del área Ejercicio; F20 había quedado disponible al reutilizar F13 para la OMS en esa misma área). Además, la verificación independiente encontró y corrigió una cifra: la página del NHLBI dice textualmente "7 to 8 hours a day" para adultos de 18 años o más — no "7 a 9 horas" como se había propuesto — ver sección 3 para el detalle.

## 1. Alcance

Este corpus proporciona conocimiento general sobre:

- duración del sueño;
- necesidad general de sueño en adultos;
- relación entre duración del sueño y salud;
- consecuencias asociadas con dormir habitualmente poco;
- variabilidad individual de las necesidades de sueño;
- diferencia entre una recomendación poblacional y una necesidad individual.

CUE-12 registra cuántas horas durmió la persona durante la noche anterior.

El dato representa principalmente la duración del sueño de una noche concreta y no constituye por sí solo una evaluación completa de la salud o calidad del sueño.

## 2. Qué es la duración del sueño

La duración del sueño es la cantidad de tiempo que una persona permanece dormida durante un período determinado. En CUE-12 se registra principalmente:

> ¿Cuántas horas dormiste anoche?

El parámetro busca obtener un dato sencillo y cuantificable sobre la duración del sueño reciente.

La duración es solamente una de las dimensiones del sueño. Un sueño saludable también involucra aspectos como la calidad, el momento en que ocurre, la regularidad y la ausencia de alteraciones importantes.

## 3. ¿Cuánto sueño necesitan los adultos?

Las principales organizaciones de salud y medicina del sueño coinciden en que los adultos necesitan dormir una cantidad suficiente de horas de manera regular.

El consenso de la American Academy of Sleep Medicine y la Sleep Research Society (AASM/SRS) recomienda que los adultos duerman **7 horas o más** por noche de manera regular para promover una salud óptima. *(Fuente F23 — Nivel A.)*

El NHLBI/NIH, en su página oficial de referencia sobre sueño, utiliza como recomendación general para adultos (18 años o más) un rango de **7 a 8 horas** por noche. *(Fuente F20 — Nivel A; cifra confirmada textualmente contra la página oficial: "Adults 18 years or older — 7 to 8 hours a day". Esto corrige la cifra de "7 a 9 horas" que se había atribuido inicialmente a esta fuente — el rango más amplio de hasta 9 horas corresponde a la formulación del consenso AASM/SRS citado arriba, no a esta página específica del NHLBI. Ambas fuentes coinciden en el piso de 7 horas.)*

Estas cifras son referencias generales para población adulta saludable y no deben interpretarse como una cantidad exacta que todas las personas deban alcanzar cada noche.

## 4. La necesidad de sueño puede variar

La cantidad de sueño necesaria no es idéntica para todas las personas. Puede variar según: edad, características individuales, circunstancias de vida, recuperación de períodos de privación de sueño, y determinadas situaciones de salud.

El consenso sobre duración del sueño reconoce que existe variabilidad individual y que dormir más de 9 horas puede ser apropiado en determinadas circunstancias, como en personas jóvenes, personas que se están recuperando de una deuda de sueño o personas enfermas. *(Fuente F23 — Nivel A.)*

Por eso, el sistema no debe interpretar automáticamente que dormir una cantidad diferente de la referencia poblacional constituye un problema.

## 5. Una noche no define el patrón de sueño

CUE-12 pregunta por la noche anterior. Por lo tanto, el dato obtenido representa una observación puntual. Una noche con pocas horas de sueño no equivale necesariamente a un patrón crónico de sueño insuficiente.

Para comprender la evolución puede ser necesario observar: varias noches, regularidad, circunstancias particulares y cambios respecto del patrón habitual.

El parámetro permite comenzar esa observación sin convertir un único dato en una conclusión clínica.

## 6. Dormir habitualmente menos de lo necesario

Dormir regularmente menos de la cantidad recomendada se ha asociado con diversos resultados adversos para la salud. El consenso de la AASM/SRS señala asociaciones entre dormir habitualmente menos de 7 horas y diferentes resultados relacionados con: obesidad y aumento de peso, diabetes, hipertensión, enfermedad cardiovascular, accidente cerebrovascular, depresión, función inmunitaria, rendimiento, y errores y accidentes. *(Fuente F23 — Nivel A.)* La página del CDC sobre sueño y salud cardíaca corrobora específicamente la asociación con problemas de salud, incluyendo infarto, y también menciona presión arterial alta, diabetes tipo 2 y obesidad. *(Fuente F22 — Nivel A.)*

Estas son asociaciones observadas en la evidencia científica y no significan que una noche determinada con pocas horas vaya a causar alguno de esos resultados.

## Umbral de seguridad para la marca Alerta (agregado 2026-10-13)

> Decisión del proyecto (2026-10-13): CUE-12 tiene un **umbral de seguridad**, distinto del rango de referencia (7–9 h). No se usa para evaluar a la persona, sino para que el sistema sugiera consultar a un profesional cuando el patrón se sostiene.

**Umbral:** promedio de **5 horas o menos por noche** durante un período completo → marca Alerta: se suspende la evaluación del Momento en el Pilar Cuerpo, no se proponen metas sobre este parámetro y el acompañamiento sugiere consultar a un profesional de la salud. Nunca se avisa a terceros. La marca se levanta cuando el promedio vuelve a superar las 5 horas durante un período completo.

**Fundamento:** en la cohorte Whitehall II (más de 7.000 adultos seguidos durante 25 años), dormir 5 horas o menos a los 50, 60 y 70 años se asoció con un riesgo entre 30 y 40 % mayor de multimorbilidad (dos o más enfermedades crónicas) frente a 7 horas (HR 1,30, 1,32 y 1,40). Es una asociación observacional con sueño autorreportado, no una prueba de causa individual; por eso el sistema sugiere consultar y no diagnostica. *(Fuente F196 — Sabia et al., 2022.)*

Sigue valiendo §5: una noche corta no activa nada; cuenta el promedio sostenido.

## 7. Dormir más de lo habitual

Dormir durante períodos prolongados tampoco debe interpretarse automáticamente como perjudicial. El consenso de AASM/SRS señala que dormir más de 9 horas puede ser apropiado en determinadas circunstancias y que, para otras personas, la relación entre dormir más de 9 horas y riesgos para la salud no está establecida con certeza. *(Fuente F23 — Nivel A.)*

Por lo tanto:

> Más horas no significan automáticamente peor salud.

El contexto es importante.

## 8. Duración del sueño y calidad del sueño son dimensiones diferentes

Una persona puede dormir determinada cantidad de horas y aun así percibir que su sueño no fue reparador. La duración del sueño no informa por sí sola sobre: despertares nocturnos, continuidad, sensación de descanso, facilidad para conciliar el sueño, y otros aspectos de la experiencia subjetiva.

El NICHD señala que, además de la cantidad de sueño, otros aspectos como la calidad del sueño contribuyen a la salud y el bienestar. *(Fuente F21 — Nivel A.)*

Por eso CUE-12 debe complementarse, cuando corresponda, con parámetros como:

- CUE-13 — Regularidad horaria;
- CUE-14 — Calidad percibida;
- CUE-15 — Sensación al despertar.

## 9. Duración del sueño y funcionamiento durante el día

El sueño adecuado contribuye al funcionamiento normal durante el día. La evidencia y las guías relacionan el sueño insuficiente con aspectos como: rendimiento, atención, errores, seguridad y funcionamiento cotidiano. *(Fuentes F23, F22 — Nivel A.)*

La falta de sueño también puede afectar el bienestar general. Sin embargo, CUE-12 no debe utilizarse para diagnosticar la causa de cansancio, somnolencia u otros síntomas.

## 10. El sueño forma parte de la salud integral

El sueño es un componente importante de la salud y se relaciona con otros aspectos del bienestar. Puede interactuar con: actividad física, alimentación, estado de ánimo, funcionamiento cognitivo y recuperación física.

Estas relaciones no significan que una variable determine automáticamente otra. El sistema puede utilizarlas como contexto para conversar cuando el usuario menciona cambios relacionados con sueño, energía o estado de ánimo.

## 11. Relación con los demás parámetros de Sueño

Los cuatro parámetros observan dimensiones diferentes.

**CUE-12 — Horas de sueño.** ¿Cuánto durmió la persona?

**CUE-13 — Regularidad horaria.** ¿A qué hora se acuesta y se levanta, y cuánto varían esos horarios?

**CUE-14 — Calidad percibida.** ¿Cómo experimentó la calidad de su sueño?

**CUE-15 — Sensación al despertar.** ¿Cómo se sintió al comenzar el día?

No deben tratarse como medidas intercambiables. Una persona puede dormir suficientes horas y percibir mala calidad, o dormir menos horas de lo habitual y sentirse relativamente descansada en una ocasión concreta.

## 12. Una referencia poblacional no es una obligación individual

Las recomendaciones de sueño tienen utilidad como referencia general. No deben convertirse automáticamente en "Tienes que dormir exactamente 8 horas." Tampoco en "Dormiste 6 horas, por lo tanto duermes mal."

El dato debe interpretarse considerando: patrón habitual, edad, contexto, experiencia de la persona y evolución en el tiempo.

## 13. Qué puede hacer el agente

Puede:

- registrar las horas de sueño informadas;
- observar cambios respecto de registros anteriores;
- preguntar si la cantidad fue habitual;
- explorar si hubo circunstancias que modificaron el sueño;
- relacionar el dato con otros parámetros cuando el contexto lo justifique;
- ayudar a la persona a observar su propio patrón de descanso.

## 14. Qué NO debe hacer

No debe:

- diagnosticar trastornos del sueño;
- diagnosticar las causas de dormir poco o demasiado;
- interpretar una sola noche como un patrón crónico;
- establecer una cantidad exacta de horas como obligación individual;
- afirmar que dormir más de 9 horas es necesariamente perjudicial;
- afirmar que dormir menos de 7 horas una noche causará una enfermedad;
- utilizar el dato como diagnóstico de fatiga, depresión, ansiedad u otra condición;
- prescribir tratamientos para problemas de sueño.

## 15. Principio de interpretación

CUE-12 mide la duración del sueño de la noche anterior. Es un indicador cuantitativo útil para observar patrones, pero una noche aislada no define la salud del sueño y una referencia poblacional de duración no constituye una regla individual rígida.

## 16. Estado de verificación

- Definición de duración del sueño: **VERIFICADO.**
- Referencia general de 7 o más horas para adultos (AASM/SRS): **VERIFICADO** (Fuente F23).
- Referencia general de 7-8 horas (NHLBI): **VERIFICADO** — corregida contra el texto exacto de la página oficial (Fuente F20).
- Variabilidad individual de la necesidad de sueño: **VERIFICADO** (Fuente F23).
- Relación entre sueño insuficiente habitual y resultados adversos de salud: **VERIFICADO** (Fuentes F23, F22).
- Una noche aislada no equivale a un patrón crónico: **VERIFICADO CON CONTEXTO** — razonamiento del proyecto sobre la naturaleza del dato (medición de una sola noche), no un hallazgo específico de una fuente.
- Duración y calidad son dimensiones diferentes: **VERIFICADO** (Fuente F21).
- Duración y regularidad son dimensiones diferentes: **VERIFICADO CON CONTEXTO** — distinción conceptual del diseño de los parámetros de Sueño (arquitectura conceptual), no un hallazgo específico de una fuente.
- Más de 9 horas = necesariamente perjudicial: **NO APROBADO.**
- Menos de 7 horas una noche = problema de salud: **NO APROBADO.**
- Umbral de seguridad de 5 h o menos (promedio sostenido) para sugerir consulta: **INCORPORADO 2026-10-13** (F196).
- Cantidad exacta de sueño como obligación individual: **NO APROBADO.**
- Diagnóstico de trastornos del sueño: **FUERA DEL DOMINIO.**
- Prescripción médica individual: **FUERA DEL DOMINIO.**

## Principio para el sistema

Las horas de sueño son un dato objetivo y útil para observar un patrón de descanso — no una cifra exacta obligatoria ni una medida completa de la salud del sueño, que también depende de calidad, regularidad y experiencia subjetiva.

---

### Créditos y licencias

Ver el Registro de Fuentes completo (`Registro de Fuentes - RAG Cuerpo Sueño.xlsx`) para el detalle de cada bloque citado.

- **F20 — National Heart, Lung, and Blood Institute (NHLBI) / National Institutes of Health (NIH). Sleep Deprivation and Deficiency — How Much Sleep Is Enough.** https://www.nhlbi.nih.gov/health/sleep-deprivation/how-much-sleep — **Nivel A.** Dominio público (obra del gobierno de EE. UU.). Cifra "7 a 8 horas" para adultos de 18+ confirmada textualmente contra la tabla oficial de la página.
- **F21 — Eunice Kennedy Shriver National Institute of Child Health and Human Development (NICHD) / NIH. How much sleep do I need?** https://www.nichd.nih.gov/health/topics/sleep/conditioninfo/how-much — **Nivel A.** Dominio público (obra del gobierno de EE. UU.).
- **F22 — Centers for Disease Control and Prevention (CDC). About Sleep and Your Heart Health.** https://www.cdc.gov/heart-disease/about/sleep-and-heart-health.html — **Nivel A.** Dominio público (obra del gobierno de EE. UU.).
- **F23 — Watson, N. F., Badr, M. S., Belenky, G., et al. (2015). Recommended Amount of Sleep for a Healthy Adult: A Joint Consensus Statement of the American Academy of Sleep Medicine and Sleep Research Society.** *Journal of Clinical Sleep Medicine*, 11(6), 591–592. DOI: 10.5664/jcsm.4758 — **Nivel A**, de libre lectura (confirmado vía JCSM/AASM y Europe PMC — "free access via Europe PMC"), aunque clasificado como acceso "Bronze" según Semantic Scholar: gratuito para leer, sin licencia Creative Commons formal adjunta (a diferencia de un CC BY explícito). Se trata igual como Nivel A porque esta hoja solo reproduce hallazgos/cifras generales de un consenso científico ampliamente citado, nunca texto del artículo. No se pudo acceder al texto completo palabra por palabra en esta sesión (PMC bloqueado por verificación anti-bot); el contenido específico citado (7+ horas; más de 9 horas apropiado para jóvenes, recuperación de deuda de sueño o enfermedad; lista de asociaciones de salud) se corroboró contra el resumen disponible y fuentes secundarias consistentes (NHLBI cita expresamente a la AASM como base de su propia cifra).

### Fuente agregada el 2026-10-13

- **F196** — Sabia, S., Dugravot, A., Léger, D., Ben Hassen, C., Kivimaki, M. & Singh-Manoux, A. (2022). *Association of sleep duration at age 50, 60, and 70 years with risk of multimorbidity in the UK: 25-year follow-up of the Whitehall II cohort study.* PLOS Medicine, 19(10), e1004109. DOI: 10.1371/journal.pmed.1004109. Nivel A. **CC BY 4.0** (confirmada en la página del artículo), uso comercial compatible. Verificado el 2026-10-13. Se parafrasea.

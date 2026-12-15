# RAG-CUE-14 — Calidad percibida

**Código:** `RAG-CUE-14-SUEÑO-CALIDAD-PERCIBIDA`
**Parámetros relacionados:** CUE-14 (Calidad percibida). Conecta conceptualmente con CUE-12 (Horas de sueño), CUE-13 (Regularidad horaria) y CUE-15 (Sensación al despertar) — ver sección 12.
**Dominio:** percepción subjetiva de la calidad del sueño, satisfacción con el sueño, continuidad, despertares, diferencia entre percepción subjetiva y medición objetiva.
**Estado:** v1 — conocimiento general y aprobado, todavía sin convertir a chunks para Pinecone.
**Última actualización:** 2026-09-08.

> Nota de fuentes (ver `Política de Fuentes del RAG - Crecer en Ti.md`): las 4 fuentes de esta hoja son **Nivel A**. El usuario propuso los IDs F25-F28 como provisionales, a confirmar contra el registro acumulativo antes de incorporarlos. Se verificó: el último ID real ocupado hasta el momento era F24 (RAG-CUE-13), por lo que **F25-F28 sí son los siguientes IDs reales disponibles** — no hizo falta renumerar. Una de las cuatro fuentes (F25 — Buysse, 2014) resultó, al verificarla, de libre lectura vía PMC pero sin licencia Creative Commons formal («© University of Pittsburgh. All rights reserved. Used with permission»); se trata igual como Nivel A porque esta hoja solo parafrasea el marco conceptual y nunca reproduce texto del artículo — mismo criterio ya aplicado a F23 en RAG-CUE-12.

## 1. Alcance

Este corpus proporciona conocimiento general sobre:

- percepción subjetiva de la calidad del sueño;
- satisfacción con el sueño;
- continuidad del sueño;
- despertares nocturnos;
- facilidad para conciliar y mantener el sueño;
- diferencia entre calidad percibida y cantidad de sueño;
- diferencia entre percepción subjetiva y mediciones objetivas.

CUE-14 explora cómo percibe la persona su sueño, sin convertir esa percepción en un diagnóstico ni en una evaluación médica.

## 2. Qué entendemos por calidad del sueño

La expresión "calidad del sueño" se utiliza ampliamente en investigación y práctica relacionada con el sueño, pero no existe una única definición universalmente aceptada. *(Fuente F26 — Nivel A.)*

La calidad del sueño puede referirse a diferentes características de la experiencia de dormir, entre ellas:

- facilidad para conciliar el sueño;
- continuidad del sueño;
- cantidad de despertares;
- tiempo despierto durante la noche;
- sensación de descanso;
- percepción general de cómo fue el sueño.

Por este motivo, cuando una persona responde que "durmió mal", esa respuesta proporciona información válida sobre su experiencia subjetiva del sueño, aunque por sí sola no permita determinar qué aspecto específico produjo esa percepción.

## 3. Calidad percibida y duración del sueño son diferentes

Dormir más horas no garantiza necesariamente que la persona perciba su sueño como bueno. Del mismo modo, una persona puede considerar que durmió bien aunque la duración haya sido diferente de la habitual.

El marco de salud del sueño de Buysse distingue varias dimensiones del sueño saludable: satisfacción subjetiva, timing apropiado, duración adecuada, eficiencia y alerta durante la vigilia. *(Fuente F25 — Nivel A.)*

Por eso:

**CUE-12.** ¿Cuántas horas dormiste?

**CUE-13.** ¿Qué tan regulares fueron tus horarios?

**CUE-14.** ¿Cómo percibiste la calidad de tu sueño?

Estas dimensiones pueden relacionarse, pero no deben tratarse como si fueran el mismo dato.

## 4. La percepción de la persona es información relevante

La percepción subjetiva del sueño constituye una dimensión reconocida en la investigación sobre salud del sueño. El marco propuesto por Buysse (2014) define la salud del sueño como "un patrón multidimensional de sueño-vigilia, adaptado a las demandas individuales, sociales y ambientales, que promueve el bienestar físico y mental", caracterizado por "satisfacción subjetiva, timing apropiado, duración adecuada, alta eficiencia y alerta sostenida durante las horas de vigilia". *(Fuente F25 — Nivel A.)*

Por lo tanto, preguntar "¿Cómo dormiste anoche?" puede proporcionar información relevante incluso cuando no se dispone de mediciones objetivas del sueño.

## 5. Calidad del sueño no es una única variable

La expresión "calidad del sueño" puede utilizarse como un término general que reúne diferentes características. Entre los aspectos que pueden influir en cómo una persona evalúa su sueño se encuentran: cuánto tardó en dormirse, cuántas veces se despertó, cuánto tiempo permaneció despierta durante la noche, qué tan continuo fue el sueño, cómo percibió el descanso, y cómo se sintió respecto de su sueño en general.

Por ello, cuando una persona responde que su sueño fue "malo", el agente puede utilizar esa respuesta como punto de partida para explorar qué significa "malo" para esa persona, en lugar de asumir automáticamente una causa.

## 6. Calidad percibida y continuidad del sueño

La continuidad del sueño es una de las dimensiones utilizadas para estudiar la calidad del sueño. Puede verse afectada por fenómenos como dificultad para mantener el sueño, despertares durante la noche, períodos de vigilia después de haberse dormido, e interrupciones frecuentes.

Un panel de consenso de expertos convocado por la National Sleep Foundation identificó la latencia del sueño, el número de despertares mayores a 5 minutos, el tiempo despierto después del inicio del sueño (WASO) y la eficiencia del sueño como indicadores apropiados de buena calidad del sueño a lo largo de la vida adulta. *(Fuente F27 — Nivel A.)*

Sin embargo, CUE-14 no intenta medir clínicamente estas variables. Su función es permitir que la persona describa cómo experimentó su sueño.

## 7. Calidad percibida y satisfacción con el sueño

La satisfacción con el sueño está estrechamente relacionada con la percepción de calidad, pero no necesariamente constituye exactamente el mismo concepto. Una revisión rápida reciente —51 estudios, más de 218.000 participantes adultos de 20 países— encontró que la satisfacción con el sueño puede entenderse como "un juicio personal, introspectivo y global sobre el grado de satisfacción de una persona con su sueño, en un momento determinado". La misma revisión distingue la satisfacción de la calidad del sueño tradicional: mientras esta última suele centrarse en índices cuantificables (latencia, mantenimiento, duración) y en la ausencia de alteración, la satisfacción representa "un efecto positivo, no meramente la ausencia de un efecto negativo". *(Fuente F26 — Nivel A.)*

Esto refuerza la utilidad de preguntas abiertas como "¿Cómo dormiste anoche?", porque permiten captar la valoración global que la persona hace de su propia experiencia. El agente no debe asumir que una respuesta subjetiva negativa significa necesariamente que exista una alteración fisiológica determinada.

## 8. La calidad percibida puede cambiar de una noche a otra

La percepción del sueño puede variar según experiencias de la noche anterior, ambiente donde se durmió, horarios, acontecimientos del día, condiciones personales, y expectativas sobre el descanso.

Por ello, una noche percibida como mala no debe interpretarse automáticamente como evidencia de un problema persistente. El sistema puede observar la evolución de la percepción a lo largo del tiempo sin convertir una respuesta aislada en una conclusión clínica.

## 9. Percepción subjetiva y mediciones objetivas

La calidad percibida y las mediciones objetivas proporcionan tipos diferentes de información. Una persona puede informar "Dormí mal" mientras que una medición objetiva puede mostrar determinadas características del sueño. Del mismo modo, una persona puede considerar satisfactorio su descanso aunque determinados indicadores objetivos sean diferentes de los esperados.

Por eso, la percepción del usuario no debe ser descartada, pero tampoco debe interpretarse como una medición objetiva de la fisiología del sueño. CUE-14 registra deliberadamente la primera dimensión.

## 10. El PSQI como referencia científica

El Pittsburgh Sleep Quality Index (PSQI) es, según una revisión reciente, "unánimemente reconocido como la medida subjetiva más común de calidad del sueño": un cuestionario autoadministrado de 19 ítems que arroja puntuaciones para siete componentes distintos: calidad subjetiva del sueño, latencia, duración, eficiencia habitual, alteraciones del sueño, uso de medicación para dormir, y funcionamiento durante el día. *(Fuente F28 — Nivel A.)*

Esto demuestra que, en investigación, la expresión "calidad del sueño" puede abarcar múltiples dimensiones. CUE-14, sin embargo, es deliberadamente mucho más simple. No intenta reproducir el PSQI ni utilizar su puntuación como herramienta diagnóstica.

## 11. Por qué CUE-14 es reflexivo

CUE-14 no pretende obtener un número objetivo. La pregunta "¿Cómo dormiste anoche?" permite conocer la experiencia de la persona y puede abrir diferentes líneas de conversación. Por ejemplo, una respuesta como "Mal" puede llevar al agente a preguntar: "¿Qué fue lo que más notaste: que te costó dormirte, que te despertaste varias veces o que sentiste que no descansaste?"

La finalidad es comprender la experiencia, no clasificar automáticamente al usuario.

## 12. Relación con CUE-12, CUE-13 y CUE-15

Los cuatro parámetros de Sueño cumplen funciones diferentes.

**CUE-12 — Horas de sueño.** Cantidad de sueño.

**CUE-13 — Regularidad horaria.** Variación de los horarios de sueño.

**CUE-14 — Calidad percibida.** Cómo experimentó la persona su sueño.

**CUE-15 — Sensación al despertar.** Cómo se sintió la persona al comenzar el día.

Pueden existir relaciones entre ellos, pero no deben fusionarse. Por ejemplo: una persona puede dormir 8 horas, mantener horarios regulares y aun así decir que su sueño fue de mala calidad. También puede considerar que durmió bien pero levantarse con poca energía. Estas respuestas diferentes proporcionan información complementaria.

## 13. Qué puede hacer el agente

Puede:

- preguntar cómo percibió la persona su sueño;
- registrar la valoración subjetiva;
- preguntar qué aspecto hizo que el sueño se sintiera bueno o malo;
- explorar despertares o dificultad para conciliar el sueño cuando el usuario los mencione;
- observar cambios en la percepción a lo largo del tiempo;
- relacionar la experiencia con CUE-12, CUE-13 y CUE-15 cuando corresponda.

## 14. Qué NO debe hacer

No debe:

- diagnosticar insomnio;
- diagnosticar apnea del sueño;
- diagnosticar otros trastornos del sueño;
- interpretar una respuesta subjetiva como una medición fisiológica;
- afirmar que dormir pocas horas es necesariamente la causa de una mala percepción;
- asumir una causa concreta cuando el usuario solamente dice que durmió mal;
- convertir una noche de mala calidad percibida en un problema crónico;
- utilizar CUE-14 como sustituto de una evaluación clínica;
- imponer una puntuación subjetiva como si fuera una medición médica;
- utilizar automáticamente el PSQI como instrumento diagnóstico dentro del sistema.

## 15. Principio de interpretación

La calidad percibida del sueño representa cómo la persona experimenta y valora su propio descanso. Es información relevante, pero no equivale por sí sola a una medición objetiva ni a un diagnóstico. El sistema debe explorar la experiencia antes de atribuirle una causa.

## 16. Estado de verificación

- Calidad del sueño como concepto multidimensional, sin definición única: **VERIFICADO** (Fuente F26).
- Percepción subjetiva del sueño como dimensión reconocida: **VERIFICADO** (Fuente F25).
- Satisfacción con el sueño como valoración personal, introspectiva y global: **VERIFICADO TEXTUALMENTE** (Fuente F26).
- Calidad percibida ≠ duración: **VERIFICADO CON CONTEXTO** — distinción conceptual del marco de Buysse (F25) y del diseño de los parámetros de Sueño.
- Calidad percibida ≠ regularidad: **VERIFICADO CON CONTEXTO** — mismo motivo que el punto anterior.
- Continuidad del sueño (latencia, despertares, WASO, eficiencia) como dimensión relevante de consenso de expertos: **VERIFICADO** (Fuente F27).
- El PSQI y sus 7 componentes como instrumento subjetivo de referencia: **VERIFICADO** (Fuente F28).
- Percepción subjetiva = medición objetiva: **NO APROBADO.**
- Una noche de mala percepción = trastorno del sueño: **NO APROBADO.**
- Calidad percibida = diagnóstico: **NO APROBADO.**
- Uso del PSQI como diagnóstico dentro del sistema: **NO APROBADO.**
- Diagnóstico de trastornos del sueño: **FUERA DEL DOMINIO.**
- Prescripción médica individual: **FUERA DEL DOMINIO.**

## Principio para el sistema

La calidad del sueño no tiene una única definición científica universal, y la percepción de la persona es en sí misma una dimensión legítima y estudiada del sueño — el sistema explora esa experiencia subjetiva con preguntas abiertas, sin convertirla en una medición clínica ni en un diagnóstico.

---

### Créditos y licencias

Ver el Registro de Fuentes completo (`Registro de Fuentes - RAG Cuerpo Sueño.xlsx`) para el detalle de cada bloque citado.

- **F25 — Buysse, D. J. (2014). Sleep Health: Can We Define It? Does It Matter?** *SLEEP*, 37(1), 9–17. DOI: 10.5665/sleep.3298 — **Nivel A.** Libre lectura vía PMC/NIH (`is_oa: true`, `oa_status: green`), pero sin licencia Creative Commons formal — el PDF depositado indica "© 2013 University of Pittsburgh. All rights reserved. Used with permission." Se trata igual como Nivel A porque esta hoja únicamente parafrasea el marco conceptual de cinco dimensiones (satisfacción, timing, duración, eficiencia, alerta), nunca reproduce texto del artículo — mismo criterio aplicado a F23 en RAG-CUE-12.
- **F26 — Protogerou, C., et al. (2024). Conceptualizing Sleep Satisfaction: A Rapid Review.** *Behavioral Sciences*, 14(10), 942. DOI: 10.3390/bs14100942 — **Nivel A.** Acceso abierto dorado (gold OA), licencia **CC BY 4.0** (confirmado vía Unpaywall: `is_oa: true`, `oa_status: gold`, `license: cc-by`, `journal_is_oa: true`). Revisión rápida de 51 estudios, más de 218.000 participantes adultos de 20 países.
- **F27 — Ohayon, M., Wickwire, E. M., Hirshkowitz, M., et al. (2017). National Sleep Foundation's sleep quality recommendations: first report.** *Sleep Health*, 3(1), 6–19. DOI: 10.1016/j.sleh.2016.11.006 — **Nivel A.** Acceso abierto verde (green OA) vía repositorio institucional de la Universidad de California (eScholarship), licencia **CC BY** (confirmado vía Unpaywall). Copyright © 2017 The Regents of the University of California.
- **F28 — Carpi, M. (2025). The Pittsburgh Sleep Quality Index: a brief review.** *Occupational Medicine*, 75(1), 14–15. DOI: 10.1093/occmed/kqae121 — **Nivel A.** Acceso abierto híbrido, licencia **CC BY** (confirmado vía Unpaywall: `is_oa: true`, `oa_status: hybrid`, `license: cc-by`), publicado por Oxford University Press.

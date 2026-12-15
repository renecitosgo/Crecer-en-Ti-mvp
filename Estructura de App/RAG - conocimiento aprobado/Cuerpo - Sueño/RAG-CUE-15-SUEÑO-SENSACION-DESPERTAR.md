# RAG-CUE-15 — Sensación al despertar

**Código:** `RAG-CUE-15-SUEÑO-SENSACION-DESPERTAR`
**Parámetros relacionados:** CUE-15 (Sensación al despertar). Conecta conceptualmente con CUE-12 (Horas de sueño), CUE-13 (Regularidad horaria) y CUE-14 (Calidad percibida) — ver sección 9.
**Dominio:** sensación de descanso y alerta al despertar, somnolencia matutina, inercia del sueño, relación entre sueño y funcionamiento durante la vigilia.
**Estado:** v1 — conocimiento general y aprobado, todavía sin convertir a chunks para Pinecone.
**Última actualización:** 2026-10-13 (antes: 2026-09-08).

> **Actualización 2026-10-13:** se agregan en §13 los escalones del sistema (escala 1–5; primero ajustes, consulta solo si no mejora en las semanas 3 y 4). No cambia el resto del contenido aprobado.

> Nota de fuentes (ver `Política de Fuentes del RAG - Crecer en Ti.md`): las 4 fuentes de esta hoja son **Nivel A**. El usuario identificó las fuentes pero, siguiendo el mismo criterio ya aplicado en CUE-12–14, no les asignó IDs definitivos. Se verificó contra el registro acumulativo: el último ID real ocupado hasta el momento era F28 (RAG-CUE-14), por lo que los IDs asignados son **F29-F32**, sin colisión. Dos de las cuatro fuentes son páginas de NHLBI y CDC distintas de las ya citadas en RAG-CUE-12: la página de NHLBI de esta hoja (`.../health-effects`) es diferente de la usada en CUE-12 (`.../how-much-sleep`, F20), y la página de CDC de esta hoja (`cdc.gov/sleep/about/`) es diferente de la usada en CUE-12 (`cdc.gov/heart-disease/.../sleep-and-heart-health`, F22) — por tratarse de documentos distintos, cada una recibió un ID propio (F29 y F30) en vez de reutilizar F20/F22. Además, F31 (Hilditch & McHill, 2019) tiene licencia **CC BY-NC 3.0** (no CC BY simple — incluye restricción de uso no comercial) y F32 (Hilditch et al., 2016) es de libre lectura en una revista de acceso abierto pero sin una licencia CC explícita adjunta; ambas se tratan igual como Nivel A porque esta hoja solo parafrasea hallazgos generales, nunca reproduce texto — mismo criterio ya aplicado a F23/F25.

## 1. Alcance

Este corpus proporciona conocimiento general sobre:

- sensación de descanso al despertar;
- sensación de alerta;
- somnolencia después de despertar;
- relación entre sueño suficiente y funcionamiento durante el día;
- relación entre sueño deficiente y estado de ánimo, atención y rendimiento;
- fenómeno conocido como inercia del sueño;
- diferencias entre cantidad de sueño, calidad percibida y sensación al despertar.

CUE-15 registra cómo se siente la persona al comenzar el día, no cuántas horas durmió ni cómo evalúa globalmente la calidad de su sueño.

## 2. La sensación al despertar es una dimensión diferente del sueño

La experiencia de una persona al despertarse no depende exclusivamente de la cantidad de horas que durmió. Dentro de la experiencia del sueño pueden distinguirse diferentes dimensiones:

**CUE-12 — Horas de sueño.** ¿Cuánto tiempo durmió?

**CUE-13 — Regularidad horaria.** ¿A qué hora suele dormir y despertarse?

**CUE-14 — Calidad percibida.** ¿Cómo percibió el sueño?

**CUE-15 — Sensación al despertar.** ¿Cómo se siente al comenzar el día?

Estas dimensiones pueden estar relacionadas, pero no son equivalentes. Una persona puede haber dormido una cantidad determinada de horas y, aun así, despertarse sintiéndose poco descansada o poco alerta. El NHLBI señala que la deficiencia de sueño puede hacer que una persona no se sienta renovada o alerta al despertarse: "You may not feel refreshed and alert when you wake up." *(Fuente F29 — Nivel A.)*

## 3. Dormir adecuadamente favorece el funcionamiento durante la vigilia

El sueño cumple funciones importantes para el funcionamiento cerebral y físico. Dormir suficientemente y con buena calidad contribuye al funcionamiento durante el día, incluyendo atención, aprendizaje, memoria, capacidad de reacción, toma de decisiones, regulación emocional y desempeño cotidiano. La deficiencia de sueño puede interferir con estas funciones y también afectar el desempeño laboral, académico y social. *(Fuente F29 — Nivel A.)*

Por eso, preguntar cómo se siente una persona al despertar puede proporcionar información contextual útil sobre su experiencia reciente de sueño.

## 4. Sentirse cansado al despertar no significa automáticamente que exista un trastorno

Una persona puede despertarse cansada ocasionalmente por múltiples razones. La sensación puede estar relacionada con haber dormido menos de lo habitual, una noche de sueño poco reparador, horarios de sueño diferentes, interrupciones del sueño, despertar en un momento determinado del ciclo sueño-vigilia, acumulación previa de falta de sueño, o factores relacionados con el contexto de la persona.

Por lo tanto, una sensación puntual de cansancio al despertar no constituye por sí misma evidencia de una enfermedad o trastorno del sueño. El sistema debe observar evolución y contexto, no convertir una respuesta aislada en una conclusión clínica.

## 5. Inercia del sueño

La inercia del sueño describe el período transitorio inmediatamente posterior al despertar durante el cual una persona puede experimentar somnolencia, sensación de aturdimiento, menor alerta, dificultad para sentirse completamente despierta, y disminución temporal del rendimiento cognitivo.

Una revisión de acceso abierto define la inercia del sueño como "the temporary time of sleepiness, disorientation and impaired cognitive performance experienced upon awakening" (el período transitorio de somnolencia, desorientación y rendimiento cognitivo disminuido experimentado al despertar), y señala que estos deterioros "dissipate as time awake increases" (se disipan conforme aumenta el tiempo despierto). *(Fuente F31 — Nivel A.)* Una segunda revisión de acceso abierto describe la inercia del sueño de forma consistente, como "the period of impaired performance and grogginess experienced after waking" (el período de rendimiento disminuido y aturdimiento experimentado después de despertar). *(Fuente F32 — Nivel A.)*

Por lo tanto, sentirse algo aturdido inmediatamente después de despertarse no necesariamente significa que la noche de sueño haya sido mala. Puede tratarse de una transición normal entre sueño y vigilia.

## 6. La inercia del sueño puede variar

La intensidad de la inercia del sueño no es necesariamente igual todos los días. La evidencia indica que puede verse influida por factores como la pérdida previa de sueño, el momento del despertar (particularmente durante la fase circadiana de menor temperatura corporal/actividad), y la etapa del sueño desde la cual se produce el despertar (despertar desde sueño profundo tiende a producir mayor deterioro). *(Fuente F31 — Nivel A.)*

Los efectos sobre la alerta y el rendimiento suelen ser más importantes inmediatamente después de despertar y disminuir posteriormente. Esto ayuda a evitar una interpretación demasiado simple de la respuesta: "Me desperté cansado → dormí mal." La relación no es necesariamente tan directa.

## 7. Sensación al despertar y funcionamiento durante el día

La sensación matutina puede relacionarse con el funcionamiento posterior, pero no debe utilizarse como una medición objetiva del rendimiento. La falta de sueño puede asociarse con mayor somnolencia, dificultades de concentración, tiempos de reacción más lentos, mayor dificultad para completar tareas, y cambios en la regulación emocional.

El NHLBI señala que la deficiencia de sueño puede afectar el aprendizaje, la concentración, la reacción, la toma de decisiones y el manejo de las emociones: la falta de sueño puede dificultar "making decisions, solving problems, controlling your emotions and behavior, and coping with change." *(Fuente F29 — Nivel A.)*

El agente puede utilizar esta información para explorar el contexto, pero no para afirmar causalidad en un individuo a partir de una única respuesta.

## 8. Relación con el estado de ánimo

El sueño y el funcionamiento emocional están relacionados. La falta de sueño puede afectar la capacidad de manejar emociones y puede contribuir a cambios en el estado de ánimo. *(Fuente F29 — Nivel A.)*

Por eso, si una persona responde que se despertó particularmente cansada, irritable o emocionalmente afectada, el agente puede explorar la experiencia. Por ejemplo: "¿Sientes que hoy te levantaste diferente a lo habitual?" Pero no debería afirmar: "Estás así porque dormiste mal." La relación debe presentarse como una posibilidad contextual, no como una conclusión individual.

## 9. Relación con CUE-12, CUE-13 y CUE-14

CUE-15 complementa los otros parámetros del área Sueño.

**CUE-12 — Cantidad.** ¿Cuántas horas dormiste?

**CUE-13 — Regularidad.** ¿A qué hora te acostaste y levantaste?

**CUE-14 — Calidad percibida.** ¿Cómo percibiste tu sueño?

**CUE-15 — Experiencia al despertar.** ¿Cómo te sentiste al comenzar el día?

El sistema puede encontrar situaciones como: muchas horas + mala sensación (la persona durmió suficiente tiempo pero no se siente recuperada); pocas horas + buena sensación (la persona puede sentirse bien ocasionalmente pese a haber dormido menos); buena calidad percibida + somnolencia matutina (puede existir una diferencia entre la percepción general del sueño y la experiencia inmediatamente posterior al despertar, coherente con la inercia del sueño — ver sección 5).

Estas situaciones no deben considerarse contradicciones automáticas.

## 10. La sensación subjetiva es información válida

CUE-15 es un parámetro reflexivo. Por eso, frases como "Me levanté destruido", "Hoy me levanté con mucha energía", "Me costó muchísimo arrancar" o "Me desperté bien pero a la media hora estaba agotado" son información relevante para comprender la experiencia de la persona.

No es necesario convertir inmediatamente esas expresiones en una escala numérica. El objetivo principal es comprender la experiencia y su evolución.

## 11. Qué puede hacer el agente

Puede:

- preguntar cómo se sintió la persona al despertar;
- registrar cambios respecto de días anteriores;
- explorar si la sensación es habitual o excepcional;
- relacionar la respuesta con información reciente sobre sueño;
- preguntar cómo evoluciona la sensación durante la mañana;
- explorar posibles relaciones con otros hábitos cuando el contexto lo justifique.

Por ejemplo: "¿Te levantaste así otras veces esta semana o hoy fue diferente?"

## 12. Qué NO debe hacer

No debe:

- diagnosticar trastornos del sueño;
- diagnosticar depresión, ansiedad u otras condiciones a partir de la sensación matutina;
- afirmar que cansancio al despertar significa necesariamente falta de sueño;
- afirmar que una buena sensación demuestra que el sueño fue fisiológicamente adecuado;
- utilizar CUE-15 como sustituto de una evaluación clínica;
- convertir una respuesta subjetiva en una puntuación médica;
- juzgar a la persona por sentirse cansada.

## 13. Cuándo prestar especial atención

Una sensación ocasional de cansancio o somnolencia no debe interpretarse automáticamente como un problema clínico. Sin embargo, si la persona describe de manera persistente problemas importantes de somnolencia, falta de descanso o dificultades para funcionar durante el día, el sistema puede reconocer que existe un motivo para prestar atención y, cuando corresponda según las reglas globales, sugerir consulta profesional.

El CDC define el sueño de calidad como "uninterrupted and refreshing sleep" (sueño ininterrumpido y reparador) y aclara que la calidad no depende solo de la cantidad de horas: "Getting quality sleep is not just about how many hours you sleep, but how well you sleep." Entre los indicadores de mala calidad del sueño incluye explícitamente "feeling sleepy or tired even after getting enough sleep" (sentirse somnoliento o cansado incluso después de dormir suficiente), y recomienda: "Talk to your healthcare provider if you regularly have problems sleeping or notice signs or symptoms of common sleep disorders." *(Fuente F30 — Nivel A.)*

Esto debe manejarse como orientación y derivación apropiada, no como diagnóstico.

**Escalones del sistema (agregado 2026-10-13, decisión de René).** CUE-15 se registra con una escala de 1 a 5 (1 = muy mal descansado, 5 = muy bien descansado). Si durante dos semanas seguidas la mayoría de los días (al menos 4 de 7) están en 1 o 2, el sistema pasa a modo Acompañamiento y **primero propone ajustes** dentro de límites saludables: horas y horarios de sueño (CUE-12, CUE-13), pantalla antes de dormir (MEN-38, MEN-50), descanso y alimentación. Solo si en las semanas 3 y 4 no mejora (sigue en 1 o 2, o el promedio semanal no sube), se activa la marca Alerta y se sugiere consultar a un profesional de la salud, en línea con F30. Un día aislado no activa nada; la marca se levanta con una semana completa sin el patrón.

## 14. Principio de interpretación

La sensación al despertar es una experiencia subjetiva relevante para comprender cómo la persona vive su descanso, pero no constituye por sí sola una medición objetiva de la calidad del sueño ni un diagnóstico. El sistema debe observar sensación actual + evolución + contexto + otros datos del sueño, y no interpretar una respuesta aislada fuera de contexto.

## 15. Estado de verificación

- Relación entre sueño y funcionamiento diurno (atención, aprendizaje, memoria, reacción, decisiones, emociones): **VERIFICADO** (Fuente F29).
- Sensación de no sentirse renovado/alerta al despertar como efecto de la deficiencia de sueño: **VERIFICADO TEXTUALMENTE** (Fuente F29).
- Definición de inercia del sueño y su disipación con el tiempo despierto: **VERIFICADO TEXTUALMENTE** (Fuentes F31, F32).
- Factores que modulan la intensidad de la inercia del sueño (pérdida previa de sueño, momento del despertar, etapa del sueño): **VERIFICADO** (Fuente F31).
- Definición de sueño de calidad como "ininterrumpido y reparador", y cansancio pese a dormir suficiente como posible señal de mala calidad: **VERIFICADO TEXTUALMENTE** (Fuente F30).
- Recomendación de consultar a un profesional ante problemas persistentes: **VERIFICADO TEXTUALMENTE** (Fuente F30).
- "Sentirse cansado al despertar = dormí mal" (regla directa): **NO APROBADO.**
- "Sentirse cansado al despertar = trastorno del sueño": **NO APROBADO.**
- "Buena sensación al despertar = sueño fisiológicamente adecuado": **NO APROBADO.**
- Diagnóstico clínico de trastornos del sueño, depresión o ansiedad a partir de la sensación matutina: **FUERA DEL DOMINIO.**
- Prescripción médica individual: **FUERA DEL DOMINIO.**

## Principio para el sistema

Cómo se siente la persona al despertar es una experiencia subjetiva válida y distinta de cuánto, cuándo o con qué calidad percibida durmió — el sistema la explora como información contextual sobre el funcionamiento diurno, reconociendo que un aturdimiento transitorio (inercia del sueño) es normal, y reserva la sugerencia de consulta profesional para patrones persistentes, nunca para una respuesta aislada.

---

### Créditos y licencias

Ver el Registro de Fuentes completo (`Registro de Fuentes - RAG Cuerpo Sueño.xlsx`) para el detalle de cada bloque citado.

- **F29 — National Heart, Lung, and Blood Institute (NHLBI) / National Institutes of Health (NIH). Sleep Deprivation and Deficiency — How Sleep Affects Your Health.** https://www.nhlbi.nih.gov/health/sleep-deprivation/health-effects — **Nivel A.** Dominio público (obra del gobierno de EE. UU.). Página distinta de F20 (usada en RAG-CUE-12), dentro de la misma sección temática del sitio de NHLBI.
- **F30 — Centers for Disease Control and Prevention (CDC). About Sleep.** https://www.cdc.gov/sleep/about/index.html — **Nivel A.** Dominio público (obra del gobierno de EE. UU.). Página distinta de F22 (usada en RAG-CUE-12).
- **F31 — Hilditch, C. J., & McHill, A. W. (2019). Sleep inertia: current insights.** *Nature and Science of Sleep*, 11, 155–165. DOI: 10.2147/NSS.S188911 — **Nivel A.** Acceso abierto dorado (Dove Medical Press), licencia **CC BY-NC 3.0** (confirmada en la página del editor; incluye restricción de uso no comercial). Se trata como Nivel A porque esta hoja únicamente parafrasea hallazgos generales, nunca reproduce texto del artículo.
- **F32 — Hilditch, C. J., Dorrian, J., & Banks, S. (2016). Time to wake up: reactive countermeasures to sleep inertia.** *Industrial Health*, 54(6), 528–541. DOI: 10.2486/indhealth.2015-0236 — **Nivel A.** Acceso abierto dorado (revista de acceso abierto del National Institute of Occupational Safety and Health, Japón; confirmado `journal_is_oa: true` vía Unpaywall), de libre lectura pero sin una licencia Creative Commons explícita adjunta en los metadatos consultados. Se trata igual como Nivel A porque esta hoja únicamente parafrasea la caracterización general de la inercia del sueño, nunca reproduce texto del artículo — mismo criterio ya aplicado a F23/F25.

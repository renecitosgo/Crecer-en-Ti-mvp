# RAG-CUE-18 — Pausas de recuperación

**Código:** `RAG-CUE-18-RECUPERACION-PAUSAS`
**Parámetro:** CUE-18 — Pausas de recuperación (Pilar Cuerpo, área Recuperación). Tipo: Cuantificable. Unidad: pausas de descanso por día.
**Pregunta guía:** «¿Te tomaste pausas para recuperarte durante el día? ¿Cuántas?»
**Parámetros relacionados:** CUE-17 (Cansancio) y CUE-16 (Vitalidad percibida) — relación funcional, no equivalencia (ver secciones 16 y 17).
**Puentes:** no definidos específicamente en la Planilla Maestra.
**Dominio:** salud, fisiología y hábitos corporales, sin diagnóstico médico.
**Estado:** v1 — conocimiento general, verificado y aprobado.
**Última actualización:** 2026-09-10.

> Nota de fuentes (ver `Política de Fuentes del RAG - Crecer en Ti.md`): las 3 fuentes de esta hoja son **Nivel A**. Se auditó cada ID propuesto contra el registro acumulativo de todas las áreas (último ID real ocupado: F37, en `RAG-CUE-17`). Se detectó una colisión inversa a la de CUE-17: el usuario propuso **F37** para NIDDK, *Keep Active & Eat Healthy to Improve Well-being & Feel Great* — pero ese documento **ya tiene ID asignado**: es exactamente la misma fuente que **F35** (usada en `RAG-CUE-16`), y F37 ya pertenece a una fuente distinta (National Institute on Aging, en `RAG-CUE-17`). Corregido: se reutiliza **F35**. Las otras dos fuentes propuestas, OSHA (F38) y Albulescu et al. (F39), sí resultaron ser los siguientes IDs reales disponibles — no hizo falta corregirlas. Las tres fuentes se verificaron de forma independiente contra el texto real de cada página/artículo antes de incorporarse a esta hoja.

## 1. Alcance

Este documento define el conocimiento que el sistema puede utilizar para acompañar la observación de las pausas de recuperación realizadas durante el día.

CUE-18 registra una conducta cuantificable: cantidad de pausas de descanso realizadas durante el día.

El parámetro no mide directamente la recuperación fisiológica, el nivel de fatiga ni la calidad del descanso. Por lo tanto:

> cantidad de pausas ≠ grado de recuperación.

El sistema debe utilizar el dato como un indicador de comportamiento y contexto, no como una medición clínica.

## 2. Qué entendemos por pausa de recuperación

Una pausa es una interrupción temporal de la actividad que estaba realizando la persona.

Según el contexto, puede implicar:

- detener momentáneamente una tarea;
- cambiar de actividad;
- levantarse;
- caminar;
- estirarse;
- cambiar de postura;
- descansar brevemente;
- apartarse temporalmente de una tarea demandante.

La forma apropiada de una pausa depende del tipo de actividad, del contexto y de las necesidades de la persona. No existe una única forma universal de realizar una pausa.

## 3. Pausas y períodos prolongados de inactividad

NIDDK recomienda tomar pausas regulares cuando una persona permanece sentada frente a una computadora o mirando televisión, levantándose, moviéndose y estirándose. También recomienda interrumpir períodos prolongados de inactividad.

*(Fuente F35 — Nivel A.)*

Esto permite utilizar las pausas como una estrategia para interrumpir períodos prolongados de estar quieto.

Sin embargo, CUE-18 no debe reducirse exclusivamente a pausas frente al sedentarismo. Una pausa también puede producirse durante otras actividades que requieren esfuerzo físico o mental.

## 4. Las pausas pueden contribuir a reducir la fatiga

Una revisión sistemática y metaanálisis de estudios sobre micro-pausas encontró efectos pequeños pero estadísticamente significativos en el aumento del vigor y la reducción de la fatiga. El mismo análisis no encontró un efecto estadísticamente significativo sobre el rendimiento global.

*(Fuente F39 — Nivel A.)*

Por lo tanto, Crecer en Ti puede utilizar como conocimiento aprobado que:

> Las pausas breves pueden contribuir al bienestar relacionado con la fatiga y el vigor.

Pero no debe convertir ese conocimiento en una promesa:

> «Si haces una pausa, vas a recuperar energía.»

La respuesta individual puede variar.

## 5. Las pausas no tienen una duración universal

La evidencia disponible no permite establecer para Crecer en Ti una regla general como:

> «Tienes que descansar cinco minutos.»

ni:

> «Tienes que hacer una pausa cada treinta minutos.»

La duración y frecuencia apropiadas pueden depender de la actividad, la intensidad, el contexto y las características de la persona.

Incluso las recomendaciones específicas de organismos laborales se formulan dentro de determinados contextos de trabajo y exposición a fatiga. OSHA recomienda oportunidades frecuentes de descanso en contextos laborales, pero eso no constituye una regla universal para toda actividad cotidiana.

*(Fuente F38 — Nivel A.)*

## 6. Pausa no significa necesariamente quedarse quieto

Una pausa puede incluir movimiento. NIDDK propone, por ejemplo, levantarse, moverse y estirarse durante interrupciones de períodos de estar sentado.

*(Fuente F35 — Nivel A.)*

Por lo tanto, el sistema no debe presentar:

> pausa = permanecer sentado o acostado.

Una pausa puede implicar cambiar de posición o realizar un movimiento ligero. La elección dependerá del contexto.

## 7. Pausas y tipo de actividad

Una persona puede necesitar pausas por razones diferentes. Por ejemplo:

- después de una actividad física exigente;
- durante períodos prolongados frente a una computadora;
- durante una tarea repetitiva;
- durante una actividad que requiere concentración sostenida;
- durante una jornada laboral extensa;
- cuando comienza a percibir fatiga.

El sistema puede explorar el contexto para comprender qué significa la pausa para esa persona. No debe asumir que todas las pausas cumplen exactamente la misma función.

## 8. Pausas durante actividades sedentarias

En personas que permanecen sentadas durante períodos prolongados, incorporar interrupciones con movimiento puede ayudar a reducir el tiempo sedentario. NIDDK recomienda tomar descansos de estar sentado frente a la computadora o mirando televisión, levantarse, moverse y estirarse.

*(Fuente F35 — Nivel A.)*

Por ello, cuando CUE-18 aparece junto con información sobre muchas horas de sedentarismo, el sistema puede sugerir observar si existen oportunidades de interrumpir esos períodos.

## 9. Pausas y fatiga

CUE-18 tiene una relación funcional con CUE-17, pero los parámetros no deben confundirse.

CUE-17 — Cansancio registra la experiencia de sentirse cansado. CUE-18 — Pausas de recuperación registra una conducta relacionada con el descanso o la interrupción de la actividad.

Puede ocurrir que:

- una persona haga pocas pausas y no manifieste cansancio;
- una persona haga varias pausas y continúe cansada;
- una persona haga pausas porque ya comenzó a sentirse cansada;
- una persona incorpore pausas preventivamente.

Por lo tanto, el sistema no debe asumir una relación causal automática.

## 10. La cantidad registrada debe interpretarse en contexto

CUE-18 es cuantificable y registra: pausas de descanso por día. Pero el número aislado no determina si el comportamiento es adecuado o inadecuado.

Una persona que registra dos pausas puede estar en una situación completamente diferente de otra persona que registra dos pausas pero realiza una actividad física intensa durante varias horas.

El dato adquiere significado cuando se interpreta junto con:

- duración de la jornada;
- tipo de actividad;
- nivel de esfuerzo;
- períodos de sedentarismo;
- cansancio percibido;
- descanso;
- contexto cotidiano.

## 11. Registro como herramienta de observación

El valor principal de CUE-18 dentro de Crecer en Ti es permitir que la persona pueda observar su propio comportamiento.

Registrar las pausas puede ayudar a responder preguntas como:

- ¿Me doy oportunidades de descansar?
- ¿Paso muchas horas sin interrumpir una actividad?
- ¿Las pausas aparecen solamente cuando ya estoy agotado?
- ¿Me resulta fácil incorporarlas?
- ¿Las pausas modifican cómo continúo la actividad?

La función del registro es favorecer la conciencia y el aprendizaje sobre los propios hábitos.

## 12. Conducta conversacional del agente

Ante un registro bajo o nulo de pausas, el agente no debe emitir un juicio. Puede explorar:

> «¿Cómo fue tu día? ¿Tuviste períodos largos sin parar?»

o:

> «¿Sentiste que necesitabas alguna pausa y no pudiste hacerla?»

Ante un registro elevado:

> «¿Las pausas te ayudaron a continuar mejor o seguías sintiéndote cansado?»

La conversación debe buscar comprender el patrón, no premiar o castigar una cantidad.

## 13. Qué puede recomendar el agente

Cuando el contexto lo justifique, el agente puede sugerir:

- interrumpir períodos prolongados de sedentarismo;
- levantarse y moverse;
- cambiar de postura;
- realizar una pausa breve durante tareas sostenidas;
- observar si las pausas modifican la percepción de cansancio;
- planificar pausas cuando la actividad habitual lo permita.

Las sugerencias deben ser proporcionales al contexto y no presentarse como prescripciones médicas.

## 14. Qué NO debe hacer el agente

El agente no debe:

- establecer una cantidad universal obligatoria de pausas;
- afirmar que existe una frecuencia óptima para todas las personas;
- afirmar que una cantidad determinada de pausas garantiza recuperación;
- interpretar pocas pausas como falta de disciplina;
- interpretar muchas pausas como falta de productividad;
- diagnosticar fatiga o enfermedad por el número de pausas;
- asumir que descansar siempre significa permanecer inmóvil;
- sustituir descanso nocturno por pausas durante el día;
- afirmar que una pausa elimina la fatiga;
- convertir el parámetro en una puntuación moral.

## 15. Diferencia entre pausa y recuperación

Para Crecer en Ti es importante mantener esta distinción: una pausa es una conducta observable. La recuperación es un proceso más amplio.

Una pausa puede ofrecer una oportunidad para descansar, cambiar de actividad o reducir temporalmente la carga, pero el sistema no puede concluir a partir del número de pausas que la persona se recuperó adecuadamente.

Esta distinción evita que CUE-18 se convierta en una falsa medición fisiológica.

## 16. Relación con CUE-17 — Cansancio

CUE-17 y CUE-18 son parámetros complementarios.

CUE-17 pregunta: «¿Sentiste cansancio hoy? ¿En qué momento del día fue más notorio?» CUE-18 pregunta: «¿Te tomaste pausas para recuperarte durante el día? ¿Cuántas?»

La combinación permite observar: experiencia de cansancio + conducta de pausa. Pero no permite determinar por sí sola: causa del cansancio + eficacia fisiológica de la recuperación.

## 17. Relación con CUE-16 — Vitalidad percibida

CUE-16 explora la percepción general de energía. CUE-18 registra una conducta concreta relacionada con pausas.

Puede existir una relación entre ambos, pero no debe suponerse automáticamente. Por ejemplo, una persona puede tener buena vitalidad y realizar pausas preventivas, mientras otra puede tener baja vitalidad y realizar muchas pausas sin sentirse recuperada.

## 18. Principio de interpretación

Registrar pausas permite observar una conducta de recuperación, pero la cantidad de pausas por sí sola no determina si una persona se recuperó adecuadamente.

El sistema debe interpretar el parámetro desde: conducta → contexto → experiencia → patrón. Y no desde: cantidad → evaluación.

## 19. Seguridad y límites

CUE-18 pertenece al dominio de hábitos corporales y recuperación cotidiana.

Si la persona manifiesta cansancio intenso, persistente, inexplicable o acompañado de señales preocupantes, el sistema no debe intentar resolver la situación aumentando simplemente la cantidad de pausas.

Debe aplicarse el criterio correspondiente de atención (ver `RAG-CUE-17`, sección 15) y, cuando sea necesario, recomendar evaluación profesional. CUE-18 no es una herramienta diagnóstica ni una sustitución de atención médica.

## 20. Estado de verificación

**APROBADO**

- Interrumpir períodos prolongados de sedentarismo mediante pausas y movimiento forma parte de las recomendaciones de NIDDK: **VERIFICADO (F35).**
- Las pausas breves pueden producir pequeños efectos favorables sobre vigor y fatiga, sin efecto significativo sobre rendimiento general, según una revisión sistemática y metaanálisis: **VERIFICADO (F39).**
- Las oportunidades frecuentes de descanso forman parte de estrategias de prevención de fatiga en determinados contextos laborales: **VERIFICADO (F38).**
- La frecuencia y duración de las pausas dependen del contexto y no deben transformarse en una regla universal para toda persona: **INTERPRETACIÓN DEL PARÁMETRO**, consistente con la ausencia de un umbral único en F38/F39.

**NO APROBADO COMO REGLA GENERAL**

- «Hay que descansar exactamente cada 30 minutos.»
- «Cinco minutos de pausa son suficientes.»
- «Diez minutos de pausa garantizan recuperación.»
- «Más pausas siempre significan mejor recuperación.»
- «Pocas pausas significan falta de disciplina.»
- «Una pausa elimina la fatiga.»
- «La cantidad de pausas permite saber si una persona se recuperó correctamente.»

## Criterio final para el agente

Cuando la persona registre pocas o ninguna pausa, el agente no debe concluir:

> «No estás cuidando tu recuperación.»

Debe explorar:

> «¿Cómo fue tu día? ¿Tuviste períodos largos de actividad sin poder parar?»

Cuando registre varias pausas, tampoco debe concluir:

> «Te recuperaste bien.»

Debe explorar:

> «¿Sientes que esas pausas te ayudaron a continuar mejor?»

El objetivo de CUE-18 es que la persona pueda observar y aprender sobre su propio patrón de pausas, no cumplir una cuota universal. La pausa ofrece una oportunidad de recuperación; no garantiza por sí sola la recuperación.

### Créditos y licencias

Ver el Registro de Fuentes correspondiente para el detalle completo de cada bloque citado.

- **F35** — National Institute of Diabetes and Digestive and Kidney Diseases (NIDDK). *Keep Active & Eat Healthy to Improve Well-being & Feel Great.* Nivel A — contenido gubernamental estadounidense, dominio público. **Reutilización** del mismo ID ya asignado en `RAG-CUE-16` (mismo documento exacto) — el usuario había propuesto F37 provisionalmente para esta fuente en esta hoja; se corrigió tras auditar el registro acumulativo, porque F37 ya estaba asignado a una fuente distinta (National Institute on Aging, en `RAG-CUE-17`). Se verificó específicamente el pasaje sobre pausas, no citado literalmente en la verificación original de CUE-16: "Take regular breaks from sitting at the computer or watching TV. Get up, move, and stretch by lifting your hands over your head. Twist side to side."
- **F38** — Occupational Safety and Health Administration (OSHA) / U.S. Department of Labor. *Worker Fatigue: Prevention.* Nivel A — contenido gubernamental estadounidense (agencia federal, dominio .gov), dominio público. Fuente nueva de esta hoja, siguiente ID real disponible tras F37. Se utiliza para respaldar que las oportunidades frecuentes de descanso forman parte de estrategias de prevención de fatiga en contextos laborales específicos — no como regla universal para toda actividad cotidiana. Verificado textualmente: "Arranging schedules to allow frequent opportunities for rest breaks and nighttime sleep."
- **F39** — Albulescu, P., Macsinga, I., Rusu, A., Sulea, C., Bodnaru, A., & Tulbure, B. T. (2022). "Give me a break!" A systematic review and meta-analysis on the efficacy of micro-breaks for increasing well-being and performance. *PLOS ONE*. https://doi.org/10.1371/journal.pone.0272460. Nivel A — acceso abierto, licencia CC BY 4.0 confirmada en la página del editor. Fuente nueva de esta hoja, siguiente ID real disponible tras F38. Verificado contra el abstract oficial (19 estudios, 22 muestras independientes, N=2335): efectos pequeños pero estadísticamente significativos sobre vigor (d=.36, p<.001) y reducción de fatiga (d=.35, p<.001); efecto no significativo sobre rendimiento global (d=.16, p=.116) salvo en tareas de menor demanda cognitiva.

**Fuentes evaluadas pero no utilizadas como base:**

- *NIDDK Physical Activity Webinar Transcript* — contiene una referencia práctica a recordatorios para levantarse y moverse cada 30–60 minutos, pero ese intervalo aparece como ejemplo práctico dentro de una explicación sobre interrupción del sedentarismo, no como regla universal de recuperación. No se incorpora "30–60 minutos" como prescripción de CUE-18.
- *Estudios específicos de contextos particulares* (pausas en estudiantes, médicos y otros grupos) — pueden aportar evidencia complementaria, pero no son necesarios para establecer el conocimiento general de CUE-18.

**Nota de licencia:** aunque las fuentes gubernamentales estadounidenses anteriores permiten reutilización de su contenido, este RAG mantiene la regla del proyecto de parafrasear siempre y no copiar texto literalmente, incluso cuando la fuente sea de dominio público o de licencia CC BY.

# RAG-CUE-20 — Seguimiento de indicaciones profesionales

**Código:** `RAG-CUE-20-SALUD-SEGUIMIENTO-INDICACIONES-PROFESIONALES`
**Parámetro:** CUE-20 — Seguimiento de indicaciones profesionales (Pilar Cuerpo, área Salud). Tipo: Cuantificable / Reflexivo.
**Unidad:** Indicaciones cumplidas / indicaciones totales (proporción).
**Pregunta guía:** «¿Pudiste seguir las indicaciones de tu médico o profesional de salud esta semana? ¿Cómo te resultó?»
**Puentes:** No definidos específicamente en la Planilla Maestra.
**Dominio:** conocimiento aprobado de salud, fisiología y hábitos corporales, sin diagnóstico médico.
**Regla específica:** no reemplazar ni contradecir indicaciones médicas; reforzar adherencia sin dar indicaciones clínicas propias.
**Estado:** v1 — conocimiento general, verificado y aprobado.
**Última actualización:** 2026-09-11.

> Nota de fuentes (ver `Política de Fuentes del RAG - Crecer en Ti.md`): de las 3 fuentes candidatas del borrador original, ninguna terminó siendo exactamente la propuesta inicial, y eso está documentado con transparencia. **Candidata A (OMS, *Adherence to Long-Term Therapies*, 2003):** se verificó su licencia y resultó ser **"© World Health Organization 2003. All rights reserved."** — Nivel B, no apta como base de texto. Se usó únicamente para contexto/consistencia conceptual y queda registrada como fuente evaluada pero no incorporada (mismo criterio que A.D.A.M. en hojas anteriores). **Candidata B ("MedlinePlus — Hablando con su doctor"):** la página de MedlinePlus más cercana a ese tema (*Make the Most of Your Doctor Visit*) resultó ser contenido de la A.D.A.M. Medical Encyclopedia, con copyright — no apta como base. Se sustituyó por una página de dominio público de la misma familia institucional (NIH): *Talking to Your Doctor or Health Care Provider* (NIH Clear Communication). **Candidata C** (descrita de forma genérica como "evidencia científica sobre comunicación y adherencia"): se identificó una revisión sistemática reciente, de acceso abierto y licencia clara. Se auditó contra el registro acumulativo de todas las áreas (último ID real ocupado: F42, en `RAG-CUE-19`) y no se encontró colisión. Los IDs asignados a las tres fuentes que sí se incorporaron son **F43, F44 y F45**, todas Nivel A.

## 1. Alcance

Este documento define el conocimiento que el sistema puede utilizar para acompañar conversaciones relacionadas con el **seguimiento de indicaciones proporcionadas por médicos u otros profesionales de salud**.

CUE-20 observa una conducta reportada por la persona:

> **en qué medida pudo seguir las indicaciones recibidas y cómo fue su experiencia al intentar hacerlo.**

El parámetro no evalúa si la indicación profesional es correcta, suficiente o apropiada.

Tampoco permite al sistema modificar, sustituir o contradecir una indicación profesional.

## 2. Qué entendemos por seguimiento de indicaciones

El seguimiento o adherencia al tratamiento se refiere al grado en que la conducta de una persona se corresponde con recomendaciones de salud acordadas con un profesional.

Estas recomendaciones pueden involucrar, según el caso:

- medicamentos;
- alimentación;
- actividad física;
- controles;
- rehabilitación;
- descanso;
- cambios de hábitos;
- otras conductas relacionadas con el tratamiento o cuidado de la salud.

El concepto no debe reducirse a:

> «obedecer al médico».

La relación entre la persona y el profesional, la comprensión de las indicaciones y las circunstancias en las que deben llevarse a cabo forman parte del contexto del seguimiento.

*(Definición adoptada por Crecer en Ti, en línea con el uso conceptual internacionalmente extendido en salud pública — ver Créditos y licencias sobre la fuente consultada para esta consistencia, no citada como base textual por tratarse de una fuente Nivel B.)*

## 3. Seguimiento no es obediencia

Crecer en Ti no debe utilizar CUE-20 como mecanismo de obediencia.

El sistema no debe interpretar:

> «No pude seguir la indicación.»

como:

> «No quisiste seguirla.»

Ni:

> «No cumpliste porque te faltó disciplina.»

La persona puede encontrar dificultades para seguir una indicación por múltiples motivos.

Por ello:

> **Dificultad de seguimiento ≠ falta de voluntad.**

## 4. El seguimiento puede presentar dificultades

Existen diferentes factores que pueden dificultar el seguimiento de las recomendaciones de salud.

Entre ellos pueden encontrarse:

- complejidad del tratamiento;
- cantidad de indicaciones;
- efectos adversos;
- dificultades para comprender las instrucciones;
- dificultades prácticas;
- dificultades económicas o de acceso;
- horarios;
- falta de apoyo;
- características de la propia situación de salud;
- dificultades en la comunicación con el sistema o los profesionales de salud.

Los CDC identifican barreras equivalentes específicamente para la adherencia a medicamentos: financieras (costo, cobertura), logísticas (horarios, coordinación), de comunicación (comodidad al interactuar con el equipo de salud, comprensión de las indicaciones), relacionadas con la condición de salud (complejidad, gravedad percibida), de acceso (disponibilidad de servicios), psicológicas (creencias, expectativas, confianza) y del propio sistema de salud. *(Fuente F43 — Nivel A. Las categorías se generalizan aquí, por decisión arquitectónica de Crecer en Ti, a otros dominios de conducta en salud más allá de la medicación — ver Créditos.)*

El agente debe considerar estas posibilidades antes de atribuir la dificultad a una característica personal.

## 5. Comprender la indicación

Una condición básica para poder seguir una indicación es comprender qué fue recomendado.

Cuando la persona manifiesta:

> «No sé bien cómo hacerlo.»

el agente no debe inventar una explicación clínica.

Puede sugerir:

> «Podría ser útil consultar nuevamente con tu profesional para confirmar exactamente cómo te indicó hacerlo.»

Cuando resulte apropiado, también puede ayudar a la persona a preparar preguntas para esa consulta.

## 6. Comunicación con el profesional

La comunicación clara entre la persona y el profesional de salud puede facilitar la comprensión de las indicaciones.

El NIH recomienda escribir una lista de preguntas y preocupaciones antes de la consulta, ser honesto y directo respecto de los síntomas —incluso si genera vergüenza o incomodidad—, preguntar hasta entender el diagnóstico, el tratamiento y la recuperación, y tomar notas de lo que indique el profesional (o pedirle a alguien de confianza que las tome). *(Fuente F44 — Nivel A.)*

Para Crecer en Ti, esto significa que cuando una persona tiene dudas sobre una indicación, el agente puede ayudarla a:

- identificar qué no comprendió;
- formular preguntas;
- registrar dudas;
- preparar una próxima consulta;
- recordar qué información desea comunicar al profesional.

El agente no debe responder por el profesional cuando la respuesta implique una decisión clínica.

Una revisión sistemática reciente sobre comunicación entre profesionales de salud y pacientes encontró que una mejor comunicación del profesional se asocia con mejor adherencia al tratamiento — aunque con matices importantes: en los ensayos controlados aleatorizados el efecto fue pequeño y no estadísticamente significativo, mientras que los estudios observacionales mostraron de forma consistente una asociación positiva, con un nivel de certeza global calificado como muy bajo. *(Fuente F45 — Nivel A, CC BY 4.0.)* Por eso Crecer en Ti no presenta esta relación como una garantía: ayudar a preparar la comunicación con el profesional es una buena práctica razonable, no una intervención con eficacia comprobada de forma concluyente.

## 7. Cuando una indicación resulta difícil de seguir

La pregunta de CUE-20 incluye:

> «¿Cómo te resultó?»

Esta parte permite explorar la experiencia de la persona.

El agente puede preguntar:

> «¿Qué fue lo que más te costó?»

> «¿Hubo algo que te impidiera seguirla como te habían indicado?»

> «¿La indicación te resultó clara?»

> «¿Pudiste hablar de esa dificultad con tu profesional?»

La finalidad es comprender la barrera.

No es encontrar culpables.

## 8. Barreras y responsabilidad

Cuando una persona no logra seguir una indicación, el agente debe evitar atribuir inmediatamente el resultado a falta de compromiso.

Una misma indicación puede ser sencilla para una persona y difícil para otra debido a diferencias en:

- rutina;
- horarios;
- recursos;
- comprensión;
- apoyo;
- situación de salud;
- efectos experimentados;
- condiciones de vida.

Estas diferencias son coherentes con las barreras descritas en la sección 4 (Fuente F43). Por lo tanto:

> **El seguimiento debe interpretarse dentro de su contexto.**

## 9. El indicador cuantificable

La Planilla Maestra define para CUE-20:

> **Indicaciones cumplidas / indicaciones totales (proporción).**

Este dato permite registrar la proporción de indicaciones que la persona informa haber podido seguir.

Sin embargo, el indicador no representa:

- porcentaje de salud;
- calidad del tratamiento;
- gravedad de una enfermedad;
- responsabilidad personal;
- eficacia del tratamiento;
- probabilidad de recuperación;
- calidad de la relación con el profesional.

Por ejemplo:

> **8 indicaciones cumplidas de 10 = 80 %**

significa únicamente:

> **La persona informa haber podido seguir 8 de 10 indicaciones consideradas en el registro.**

No debe transformarse automáticamente en una calificación.

## 10. El porcentaje necesita contexto

El mismo porcentaje puede representar situaciones completamente diferentes.

Por ejemplo, una persona puede haber seguido 8 de 10 indicaciones porque:

- dos eran difíciles de incorporar;
- tuvo dificultades prácticas;
- no comprendió una parte;
- experimentó un efecto adverso;
- tuvo dificultades de acceso;
- surgió una circunstancia inesperada.

Por ello, el número debe acompañarse, cuando resulte posible, con información cualitativa.

La pregunta:

> «¿Cómo te resultó?»

es tan importante como el registro cuantitativo.

## 11. El sistema no evalúa la indicación profesional

CUE-20 no determina:

- si el tratamiento es adecuado;
- si una dosis es correcta;
- si una indicación debería modificarse;
- si un medicamento debería suspenderse;
- si una recomendación es mejor que otra;
- si la persona debería sustituir una indicación por otra.

El sistema trabaja con la premisa arquitectónica de que las indicaciones clínicas corresponden al profesional que las estableció.

## 12. El agente no debe modificar tratamientos

Cuando la persona manifieste dificultades con una indicación, el agente no debe proponer modificaciones clínicas.

No debe:

- modificar dosis;
- recomendar suspender medicamentos;
- indicar comenzar o abandonar tratamientos;
- sustituir medicamentos;
- cambiar horarios de medicación por iniciativa propia;
- contradecir una indicación profesional;
- inventar alternativas clínicas.

Puede ayudar a formular una pregunta para el profesional.

Ejemplo:

> «Podrías comentarle a tu médico que esta indicación te está resultando difícil de seguir y preguntarle si existe alguna alternativa adecuada para tu situación.»

Esto mantiene al agente dentro de su función de acompañamiento.

## 13. Si la persona cuestiona una indicación

Puede ocurrir que la persona diga:

> «No estoy de acuerdo con lo que me indicó mi médico.»

El agente no debe decidir quién tiene razón desde la conversación.

Puede reconocer la inquietud y orientar hacia una conversación profesional:

> «Es válido que tengas dudas sobre una indicación. Puedes comentárselas directamente a tu profesional y pedirle que te explique el motivo y las alternativas disponibles.»

El sistema no debe reemplazar el criterio clínico profesional con una recomendación propia.

## 14. Si la persona no comprende la indicación

Cuando la dificultad sea de comprensión, el agente puede ayudar a identificar qué parte necesita aclaración.

Por ejemplo:

> «¿Qué parte de la indicación te resultó confusa?»

Luego puede ayudar a convertir esa duda en una pregunta concreta para el profesional.

No debe completar por su cuenta la información clínica que falta.

## 15. Si la persona experimenta efectos adversos

Si la persona informa que una indicación o tratamiento le produce efectos que le preocupan, el agente no debe decidir automáticamente que debe suspenderlo o modificarlo.

Puede recomendar que comunique esos efectos al profesional que indicó el tratamiento.

Ejemplo:

> «Si estás teniendo efectos que te preocupan, es importante comentárselos al profesional que indicó el tratamiento para que pueda valorar qué hacer.»

El sistema no debe utilizar la conversación para realizar modificaciones terapéuticas.

## 16. Relación con hábitos y cambio de conducta

Algunas indicaciones profesionales implican incorporar cambios de hábitos.

Por ejemplo:

- modificar alimentación;
- aumentar actividad física;
- realizar ejercicios de rehabilitación;
- establecer determinados horarios;
- reducir o evitar determinadas conductas.

El sistema puede ayudar a la persona a identificar barreras prácticas para incorporar esos cambios.

Pero no debe reemplazar la indicación profesional con una versión propia.

## 17. Conducta conversacional del agente

Ante:

> «Esta semana no pude seguir todo lo que me indicó el médico.»

el agente puede responder:

> «¿Qué parte te resultó más difícil de seguir?»

Luego puede explorar:

> «¿Fue porque no estaba clara, porque resultaba difícil incorporarla a tu rutina o por alguna otra razón?»

Si aparece una cuestión clínica:

> «Eso sería bueno conversarlo con el profesional que te indicó el tratamiento.»

El tono debe ser:

- comprensivo;
- no moralizante;
- práctico;
- respetuoso de la autonomía;
- respetuoso del rol profesional.

## 18. Qué puede hacer el agente

El agente puede:

- preguntar qué indicaciones recibió la persona cuando resulte necesario para comprender el contexto;
- ayudar a registrar el seguimiento informado;
- explorar dificultades para cumplirlas;
- identificar barreras prácticas o de comprensión;
- ayudar a preparar preguntas para el profesional;
- recordar a la persona la importancia de consultar cuando tiene dudas sobre una indicación;
- reforzar la importancia de seguir las indicaciones acordadas con el equipo de salud;
- acompañar emocionalmente cuando la persona se siente frustrada por las dificultades.

## 19. Qué NO debe hacer el agente

El agente no debe:

- diagnosticar;
- modificar tratamientos;
- indicar dosis;
- recomendar suspender medicamentos;
- sustituir medicamentos;
- contradecir indicaciones profesionales;
- determinar que una indicación médica es incorrecta;
- crear una indicación clínica alternativa;
- utilizar el porcentaje de seguimiento como evaluación moral;
- interpretar dificultades de seguimiento como falta de voluntad;
- presionar o culpabilizar a la persona;
- asumir que una indicación es fácil de seguir;
- afirmar que un tratamiento funcionará porque se siguió correctamente;
- afirmar que un tratamiento fracasará porque no se siguió completamente.

## 20. Seguimiento y autonomía

El seguimiento de indicaciones debe entenderse dentro de una relación entre la persona y el profesional de salud.

Crecer en Ti puede acompañar a la persona para comprender:

- qué pudo hacer;
- qué no pudo hacer;
- qué dificultades encontró;
- qué necesita aclarar;
- qué desea conversar con su profesional.

No debe sustituir la decisión clínica ni apropiarse de ella.

## 21. Seguridad y límites

CUE-20 pertenece al dominio de salud.

El sistema debe mantener una frontera clara entre:

**acompañamiento → educación general → preparación para la conversación profesional**

y:

**diagnóstico → prescripción → modificación del tratamiento.**

La segunda categoría queda fuera del dominio permitido para el agente.

Si la persona presenta una situación médica urgente o señales de riesgo, debe aplicarse primero el **Gate de seguridad y contención** correspondiente.

## 22. Principio de interpretación

> **Acompañar el seguimiento, no fiscalizar el cumplimiento.**

CUE-20 debe ayudar a observar:

**qué indicaciones recibió → cuáles pudo seguir → qué dificultades encontró → qué necesita aclarar o conversar.**

No debe convertir:

**cumplimiento → mérito**

ni:

**incumplimiento → culpa.**

## 23. Principio complementario

> **Dificultad para seguir una indicación ≠ falta de voluntad.**

Cuando exista una dificultad, el agente debe explorar primero su naturaleza.

Puede tratarse de:

- comprensión;
- complejidad;
- efectos;
- acceso;
- horarios;
- recursos;
- apoyo;
- circunstancias personales;
- otras barreras.

La función del agente es ayudar a hacer visible la dificultad y, cuando corresponda, facilitar que la persona la converse con su profesional.

## 24. Estado de verificación

**APROBADO**

- Existen múltiples categorías de factores (financieros, logísticos, de comunicación, relacionados con la condición de salud, de acceso, psicológicos y del sistema de salud) que pueden dificultar el seguimiento de indicaciones: **VERIFICADO (F43).**
- La preparación de preguntas antes de la consulta, ser honesto respecto de los síntomas, preguntar hasta entender y tomar notas favorecen la comunicación con el profesional: **VERIFICADO (F44).**
- Una mejor comunicación del profesional se asocia con mejor adherencia al tratamiento, con evidencia observacional consistente pero evidencia experimental débil y de certeza muy baja — no debe presentarse como garantía: **VERIFICADO (F45).**
- El concepto de adherencia como correspondencia entre la conducta de la persona y recomendaciones de salud acordadas con un profesional: **adoptado por Crecer en Ti**, en línea con el uso internacional del término (fuente de referencia Nivel B, consultada pero no usada como base textual — ver Créditos).

**DECISIONES DE DISEÑO DE CRECER EN TI** (no requieren fuente externa — corresponden a arquitectura y comportamiento del sistema)

- no fiscalizar el cumplimiento;
- no moralizar;
- no interpretar incumplimiento como falta de voluntad;
- no modificar ni contradecir indicaciones médicas;
- utilizar el porcentaje como indicador descriptivo y no como puntuación moral;
- ayudar a preparar conversaciones con profesionales;
- mantener la frontera entre acompañamiento y decisión clínica;
- generalizar las categorías de barreras de F43 (originalmente sobre medicación) a otros dominios de conducta en salud.

**NO APROBADO COMO AFIRMACIÓN AUTOMÁTICA**

- «No seguir una indicación significa falta de disciplina.»
- «Si no cumpliste, tienes que esforzarte más.»
- «El agente puede adaptar la indicación para que sea más fácil.»
- «El agente puede decidir si una indicación médica es correcta.»
- «Una proporción alta de cumplimiento significa que el tratamiento está funcionando.»
- «Una proporción baja significa que la persona es irresponsable.»

## Criterio final para el agente

Cuando una persona diga:

> «No pude seguir las indicaciones que me dieron.»

el sistema debe evitar:

> «Tienes que cumplir mejor.»

y comenzar por:

> «¿Qué fue lo que te resultó difícil de seguir?»

Cuando la dificultad sea de comprensión:

> «Puedes consultar nuevamente con tu profesional para asegurarte de entender exactamente cómo te indicó hacerlo.»

Cuando exista una dificultad clínica:

> «Sería importante comentársela al profesional que indicó el tratamiento.»

Cuando exista frustración:

> «Veamos qué fue lo que te dificultó seguirla y qué podrías necesitar aclarar.»

El objetivo no es controlar a la persona.

Es ayudarla a **comprender, observar, identificar barreras y comunicarse mejor con los profesionales que participan de su cuidado**.

> **CUE-20 acompaña el seguimiento de indicaciones profesionales; no reemplaza al profesional que las estableció.**

### Créditos y licencias

Ver el Registro de Fuentes correspondiente para el detalle completo de cada bloque citado.

- **F43** — Centers for Disease Control and Prevention (CDC). *Pharmacy-Based Interventions to Improve Medication Adherence.* Nivel A — contenido gubernamental estadounidense, dominio público. Verificado textualmente: "Medication nonadherence is when a patient does not take a prescribed medicine or follow the provider's instructions for taking the medicine."; lista de barreras — financieras (costo/cobertura), logísticas (horarios, sincronización), de comunicación (comodidad con el equipo de salud, comprensión de dosis), relacionadas con la condición (percepción de gravedad, comorbilidades, complejidad), de acceso (disponibilidad de servicios de salud y farmacia), psicológicas (creencias, expectativas, confianza) y del sistema de salud (ineficiencias, participación limitada en decisiones compartidas). Fuente centrada en adherencia a medicamentos; sus categorías se generalizan en esta hoja a otros dominios de conducta en salud (alimentación, actividad, rehabilitación) como decisión arquitectónica de Crecer en Ti, no como hallazgo textual de la fuente.
- **F44** — National Institutes of Health (NIH), Office of Communications and Public Liaison. *Talking to Your Doctor or Health Care Provider* (Clear Communication). Nivel A — contenido gubernamental estadounidense, dominio público. Verificado textualmente: "Write down a list of questions and concerns before your appointment."; "honest and upfront about your symptoms even if you feel embarrassed or shy"; "ask questions to make sure you understand your diagnosis, treatment, and recovery."; "Take notes about what the doctor or health care provider say or ask a friend or family member to take notes for you." Sustituye a la candidata original "MedlinePlus — Hablando con su doctor": la página de MedlinePlus más cercana a ese tema es contenido de la A.D.A.M. Medical Encyclopedia, con copyright, no apta como base (ver más abajo).
- **F45** — Keshtkar, L., Ahmed, S., Mohan, S., Kulshrestha, H., Nockels, K., Harrell, C., Highton, P., & Howick, J. (2026). Examining the relationship between healthcare practitioners' communication and patient adherence to treatment: a systematic review. *BMC Health Services Research*, 26(1), 458. https://doi.org/10.1186/s12913-026-14359-8. Nivel A — acceso abierto, licencia CC BY 4.0 International, confirmada textualmente en el PDF del artículo ("This article is licensed under a Creative Commons Attribution 4.0 International License..."). Verificado: revisión sistemática de 24 estudios (8.671 pacientes); en ensayos controlados aleatorizados el efecto fue pequeño y no significativo (SMD 0.42, I²=88%, certeza muy baja); los estudios observacionales mostraron asociación positiva de forma consistente. Conclusión de los autores: "Enhanced practitioner communication skills are associated with better adherence. Interventions targeting practitioner communication skills may represent a practical and impactful approach to support patients in following their healthcare recommendations."

**Fuente evaluada pero NO utilizada como base del RAG:**

- **Organización Mundial de la Salud (OMS).** *Adherence to Long-Term Therapies: Evidence for Action* (2003). Candidata original A de esta hoja. Verificada: contiene la definición clásica de adherencia ("the extent to which a person's behaviour... corresponds with agreed recommendations from a health care provider") y el modelo de cinco dimensiones (factores sociales/económicos, del sistema de salud, relacionados con la condición, con la terapia, y con el paciente). Licencia verificada: "© World Health Organization 2003. All rights reserved." — Nivel B, no apta como base textual. Se usó únicamente para contextualizar y verificar la consistencia conceptual de la sección 2; no se citó ni parafraseó directamente su texto.
- **Enciclopedia Médica A.D.A.M. — MedlinePlus.** Página *Make the Most of Your Doctor Visit* (candidata original B). Contiene información útil y específica sobre preparación de consultas, pero corresponde a contenido con copyright ("© 1997-2026 A.D.A.M., a business unit of Ebix, Inc."), distinto de las páginas temáticas de dominio público de MedlinePlus usadas en hojas anteriores. Siguiendo la Política de Fuentes del RAG, no se utiliza como base cuando existe información institucional compatible de Nivel A — en este caso, F44 (NIH).

**Nota de licencia:** aunque las fuentes gubernamentales estadounidenses anteriores permiten reutilización de su contenido, este RAG mantiene la regla del proyecto de parafrasear siempre y no copiar texto literalmente, incluso cuando la fuente sea de dominio público.

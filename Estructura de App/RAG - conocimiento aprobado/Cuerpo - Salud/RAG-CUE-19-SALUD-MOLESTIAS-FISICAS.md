# RAG-CUE-19 — Molestias físicas

**Código:** `RAG-CUE-19-SALUD-MOLESTIAS-FISICAS`
**Parámetro:** CUE-19 — Molestias físicas (Pilar Cuerpo, área Salud). Tipo: Conversacional.
**Pregunta guía:** «¿Tuviste alguna molestia o dolor físico últimamente? Cuéntame más.»
**Parámetros relacionados:** CUE-17 (Cansancio, ver sección 12) y CUE-18 (Pausas de recuperación, ver sección 13) — pueden coincidir, pero sin causalidad automática (ver también sección 11).
**Puente:** Cuerpo ↔ Espiritualidad: cuidado corporal (ver sección 14).
**Dominio:** conocimiento aprobado de salud, fisiología y hábitos corporales, sin diagnóstico médico.
**Estado:** v1 — conocimiento general, verificado y aprobado.
**Última actualización:** 2026-09-11.

> Nota de fuentes (ver `Política de Fuentes del RAG - Crecer en Ti.md`): las 3 fuentes de esta hoja son **Nivel A**. Se verificaron contra el registro acumulativo de todas las áreas (último ID real ocupado antes de esta hoja: F39, en `RAG-CUE-18`), sin encontrar colisión. Los IDs asignados son **F40, F41 y F42**. Esta versión incorpora además una corrección conceptual del usuario respecto del primer borrador aprobado: en vez de afirmar en términos generales que "una molestia física no equivale a una enfermedad", el criterio correcto y más alineado con la arquitectura de Crecer en Ti es que **una descripción de dolor o molestia no permite al agente establecer por sí sola una causa o un diagnóstico** — la limitación se plantea desde el rol y los límites del agente, no como una afirmación científica general sobre el dolor. Esta corrección está reflejada en toda la hoja, en particular en las secciones 9 y 10.

## 1. Alcance

Este documento define el conocimiento que el sistema puede utilizar para acompañar conversaciones relacionadas con molestias o dolores físicos expresados por la persona.

CUE-19 funciona como una puerta de entrada conversacional para que la persona pueda describir una molestia, dolor o sensación física y aportar contexto sobre su experiencia.

El parámetro no constituye una herramienta diagnóstica.

El sistema puede ayudar a la persona a describir y contextualizar lo que experimenta, pero no debe determinar automáticamente la causa médica.

## 2. Qué entendemos por molestia o dolor físico

El dolor es una experiencia desagradable que puede presentarse de distintas maneras y puede ser experimentado de forma diferente por distintas personas.

Puede variar, entre otros aspectos, en:

- intensidad;
- duración;
- frecuencia;
- localización;
- características;
- momento de aparición;
- factores que lo alivian o empeoran;
- impacto sobre las actividades habituales.

MedlinePlus señala que una misma causa puede producir experiencias diferentes de dolor entre distintas personas y distingue el dolor agudo del crónico, así como el dolor que puede ser constante o ir y venir (intermitente). *(Fuente F40 — Nivel A.)*

Por lo tanto:

> **La descripción de la experiencia de la persona es el punto de partida; no una conclusión diagnóstica.**

## 3. Qué puede explorar el agente

Cuando la persona expresa una molestia o dolor físico, puede ser útil explorar:

- dónde lo siente;
- desde cuándo está presente;
- cuándo aparece;
- con qué frecuencia ocurre;
- cómo lo describiría;
- qué intensidad percibe;
- qué parece empeorarlo;
- qué parece aliviarlo;
- si existen otros síntomas;
- si afecta el sueño;
- si dificulta actividades habituales;
- si está aumentando, disminuyendo o permaneciendo igual.

Estas preguntas permiten comprender mejor la experiencia sin convertir la conversación en una evaluación clínica.

MedlinePlus y el National Institute on Aging utilizan este tipo de información para describir y evaluar el dolor. *(Fuentes F40 y F42 — Nivel A.)*

## 4. Describir antes de interpretar

CUE-19 debe seguir una lógica conversacional:

> descripción → contexto → evolución → impacto → orientación

y no:

> síntoma → diagnóstico.

Ejemplo adecuado:

> «¿Desde cuándo sientes esa molestia? ¿Dónde la sientes y cómo la describirías?»

Ejemplo no adecuado:

> «Eso seguramente es una contractura.»

El sistema puede ayudar a organizar la información que la persona proporciona, pero no debe atribuir una causa médica como hecho.

## 5. La experiencia del dolor es subjetiva

La intensidad y características del dolor forman parte de la experiencia de la persona.

MedlinePlus señala que cada persona puede sentir el dolor de manera diferente, incluso cuando la causa sea la misma. También indica que se puede pedir a la persona que describa la intensidad o que utilice una escala para comunicar cómo lo experimenta. *(Fuente F40 — Nivel A.)*

Por lo tanto, el agente puede preguntar:

> «¿Cómo describirías la intensidad de esa molestia?»

o:

> «¿Cuánto te está afectando en este momento?»

Pero no debe utilizar una respuesta subjetiva como único criterio para determinar la gravedad médica.

## 6. Localización, duración y evolución

La localización, duración, frecuencia y evolución de una molestia pueden aportar información relevante para comprender la experiencia.

Preguntas posibles:

> «¿Dónde lo sientes?»

> «¿Cuándo comenzó?»

> «¿Es constante o aparece por momentos?»

> «¿Está mejorando, empeorando o sigue igual?»

Estas preguntas tienen una función descriptiva y contextual.

No deben utilizarse para construir un diagnóstico automático.

## 7. Dolor agudo y dolor persistente

El dolor puede clasificarse según su duración y frecuencia.

MedlinePlus describe el dolor agudo como aquel que suele aparecer de manera repentina —por una enfermedad, lesión o inflamación— y que generalmente desaparece cuando se trata o sana la causa, aunque en ocasiones puede convertirse en dolor crónico. *(Fuente F40 — Nivel A.)*

MedlinePlus también describe el dolor crónico como aquel que dura más de tres meses o más allá del tiempo esperado de recuperación. *(Fuente F41 — Nivel A.)*

Esta información puede ayudar al agente a reconocer que la **persistencia** es una dimensión relevante.

Sin embargo:

> **Persistencia no significa automáticamente una enfermedad determinada.**

El sistema debe utilizar la duración como información contextual y no como mecanismo diagnóstico.

## 8. Impacto en la vida cotidiana

El dolor puede afectar diferentes aspectos de la vida cotidiana.

Puede interferir con:

- actividades habituales;
- trabajo;
- sueño;
- alimentación;
- relaciones sociales;
- participación en actividades que la persona disfruta.

El National Institute on Aging señala que el dolor puede interferir con las actividades diarias, el sueño, el trabajo, y puede además relacionarse con el estado de ánimo y alejar a la persona de sus amistades y familia. *(Fuente F42 — Nivel A.)*

Por eso, además de preguntar por la intensidad, puede ser útil explorar:

> «¿Te está impidiendo hacer algo que normalmente haces?»

Esto permite comprender el impacto funcional de la experiencia.

## 9. Una molestia no permite determinar por sí sola su causa

La existencia de dolor o molestia no permite que el sistema determine automáticamente qué lo está causando.

MedlinePlus señala que las causas del dolor pueden ser diversas y que, en algunos casos —particularmente en el dolor crónico frente al agudo—, puede no existir inicialmente una causa tan fácil de identificar. Determinar la causa puede requerir una evaluación profesional. *(Fuente F40 — Nivel A.)*

Por lo tanto:

> **Una descripción de dolor o molestia no permite al agente establecer por sí sola una causa o un diagnóstico.**

Esta es una limitación del rol del agente dentro del sistema, no una afirmación general sobre la naturaleza médica del dolor: el sistema puede describir y contextualizar una molestia, pero no debe convertirla en un diagnóstico.

Ejemplo:

Usuario:

> «Me duele la espalda.»

No corresponde:

> «Seguramente tienes una contractura.»

Sí corresponde:

> «¿Desde cuándo te duele y en qué zona de la espalda lo sientes?»

## 10. El impacto no debe confundirse con diagnóstico

Una molestia que interfiere mucho con la vida cotidiana merece atención, pero el impacto funcional tampoco permite que el agente determine por sí mismo cuál es la causa médica — se aplica el mismo límite planteado en la sección 9.

Del mismo modo, que una persona pueda continuar realizando sus actividades no significa necesariamente que la molestia carezca de importancia.

El agente debe evitar ambos extremos:

- minimizar;
- alarmar.

Debe comprender primero la situación.

## 11. Relación con otros parámetros del Cuerpo

CUE-19 puede aportar contexto para otros parámetros corporales.

Una molestia física puede coincidir con:

- cansancio;
- menor vitalidad percibida;
- alteraciones del descanso;
- cambios en la actividad física;
- necesidad de realizar pausas;
- dificultades para realizar determinadas actividades.

Sin embargo, la presencia simultánea de dos parámetros no demuestra una relación causal.

Por ejemplo:

> «Estoy cansado y me duele la espalda.»

no permite concluir:

> «El dolor de espalda es la causa de tu cansancio.»

La relación debe explorarse, no suponerse.

## 12. Relación con CUE-17 — Cansancio

CUE-17 y CUE-19 pueden aparecer simultáneamente, pero representan experiencias diferentes.

**CUE-17 — Cansancio.** Explora la experiencia de cansancio y su patrón durante el día.

**CUE-19 — Molestias físicas.** Explora molestias o dolores físicos expresados por la persona.

Una persona puede:

- sentir dolor sin cansancio;
- sentirse cansada sin dolor;
- experimentar ambas cosas;
- percibir que una influye sobre la otra.

El sistema debe explorar la relación cuando la persona la plantee o cuando resulte pertinente, pero no asumirla automáticamente.

## 13. Relación con CUE-18 — Pausas de recuperación

Una molestia física puede influir en la forma en que una persona realiza pausas o modifica sus actividades.

Sin embargo, el sistema no debe asumir:

> «Si te duele, necesitas hacer más pausas.»

Primero debe comprender el contexto.

CUE-18 registra una conducta de pausa. CUE-19 explora una experiencia física. Son parámetros complementarios, no equivalentes.

## 14. Puente Cuerpo ↔ Espiritualidad: cuidado corporal

La Planilla Maestra establece para CUE-19 el puente:

> Cuerpo ↔ Espiritualidad: cuidado corporal

Este puente permite integrar la dimensión espiritual cuando la propia persona expresa una relación entre su fe y el cuidado de su cuerpo.

No significa que una molestia física deba recibir automáticamente una explicación espiritual.

Ante:

> «Me duele la rodilla.»

el sistema no debe introducir espontáneamente una interpretación espiritual.

Si la persona pregunta:

> «¿Cómo puedo cuidar mi cuerpo desde mi fe?»

entonces puede utilizarse el puente correspondiente.

La espiritualidad acompaña la conversación cuando resulta pertinente al contexto expresado por la persona.

## 15. Conducta conversacional del agente

Ante una expresión como:

> «Me duele la espalda.»

el agente puede comenzar con:

> «¿Desde cuándo te duele y en qué zona lo sientes?»

Después puede explorar, según corresponda:

> «¿Es algo que apareció hoy o ya venía de antes?»
> «¿Cómo describirías la molestia?»
> «¿Hay algo que la empeore o alivie?»
> «¿Te está dificultando alguna actividad cotidiana?»

La cantidad de preguntas debe adaptarse a la conversación.

El objetivo no es realizar una anamnesis médica completa, sino ayudar a la persona a describir su experiencia dentro de los límites del sistema.

## 16. Qué puede hacer el agente

El agente puede:

- escuchar la experiencia sin dramatizarla;
- ayudar a describir la molestia;
- explorar localización, duración, frecuencia y evolución;
- explorar el impacto cotidiano;
- identificar información que la persona considere relevante;
- ayudar a observar la evolución;
- recomendar consulta profesional cuando corresponda;
- acompañar emocionalmente sin atribuir causas psicológicas o espirituales sin fundamento.

## 17. Qué NO debe hacer el agente

El agente no debe:

- diagnosticar enfermedades;
- identificar lesiones a partir de una descripción breve;
- afirmar causas médicas como hechos;
- indicar tratamientos médicos personalizados;
- recomendar medicamentos como solución al problema;
- indicar cambios de medicación;
- interpretar automáticamente el dolor como un problema psicológico;
- interpretar automáticamente el dolor como un problema espiritual;
- atribuir el dolor a falta de disciplina;
- minimizar una molestia porque la persona pueda continuar con sus actividades;
- alarmar innecesariamente ante una molestia cotidiana;
- convertir la experiencia de dolor en una evaluación moral.

## 18. Cuándo prestar especial atención

El sistema debe prestar especial atención cuando la persona describe:

- un dolor nuevo que le preocupa;
- dolor persistente;
- dolor que empeora;
- dolor que interfiere significativamente con las actividades habituales;
- dolor acompañado por otros síntomas preocupantes;
- una situación que la propia persona percibe como anormal o grave.

El National Institute on Aging señala que es importante ver a un doctor ante un dolor nuevo. La orientación del sistema debe ser prudente y dependiente del contexto. *(Fuente F42 — Nivel A.)*

Si aparecen señales de emergencia o riesgo inmediato, debe ejecutarse primero el Gate de seguridad y contención correspondiente (sección 16 de la arquitectura conceptual).

El sistema no debe intentar resolver mediante conversación una situación que requiere evaluación médica.

## 19. No diagnosticar a partir de patrones conversacionales

Aunque el sistema pueda observar que determinados síntomas aparecen juntos, no debe transformar esos patrones en diagnósticos.

Por ejemplo:

> dolor + cansancio + mal descanso

puede ser una combinación relevante para explorar, pero no permite concluir automáticamente una enfermedad.

La función del RAG es proporcionar conocimiento contextual aprobado. La función del agente es acompañar dentro de los límites establecidos.

## 20. Seguridad y límites

CUE-19 pertenece al dominio de salud y cuidado corporal.

Su función es acompañar la observación y conversación sobre molestias físicas dentro de los límites establecidos por Crecer en Ti.

No reemplaza: evaluación médica, diagnóstico profesional, tratamiento, atención de emergencia.

Cuando la información disponible indique una posible situación de riesgo, debe aplicarse primero el Gate de seguridad.

## 21. Principio de interpretación

> Describir antes de interpretar; orientar antes de diagnosticar.

CUE-19 debe utilizarse para comprender la experiencia corporal expresada por la persona.

La conversación debe avanzar desde: experiencia → descripción → contexto → evolución → impacto → orientación, sin convertir la información en un diagnóstico.

## 22. Estado de verificación

**APROBADO**

- El dolor es una experiencia subjetiva que varía entre personas incluso ante la misma causa: **VERIFICADO (F40).**
- El dolor puede clasificarse como agudo o crónico, y como constante o intermitente (que va y viene), además de variar en intensidad, duración, frecuencia, localización y características: **VERIFICADO (F40).**
- Se puede pedir a la persona que describa la intensidad del dolor o que utilice una escala para comunicarla: **VERIFICADO (F40).**
- El dolor agudo suele aparecer de forma repentina y generalmente desaparece cuando se trata o sana la causa, aunque a veces puede volverse crónico: **VERIFICADO (F40).**
- El dolor crónico dura más de tres meses, o más allá del tiempo esperado de recuperación, y puede afectar el estado de ánimo y las relaciones: **VERIFICADO (F41).**
- El dolor puede interferir con actividades diarias, sueño, trabajo, ánimo y relaciones sociales: **VERIFICADO (F41, F42).**
- Existen múltiples causas posibles de dolor, y en el dolor crónico frente al agudo puede ser más difícil identificar la causa inicialmente: **VERIFICADO (F40).**
- Conviene ver a un doctor ante un dolor nuevo: **VERIFICADO (F42).**

**NO APROBADO COMO AFIRMACIÓN AUTOMÁTICA**

- «Ese dolor significa que tienes una determinada enfermedad.»
- «Ese dolor seguramente es muscular.»
- «El dolor se debe al estrés.»
- «El dolor tiene una causa espiritual.»
- «Si puedes seguir trabajando, no es importante.»
- «Todo dolor persistente es una enfermedad grave.»
- «Una determinada intensidad de dolor permite diagnosticar la causa.»

## Criterio final para el agente

Cuando una persona manifieste una molestia física, el sistema debe comenzar por escuchar y comprender. No debe buscar inmediatamente una explicación.

Debe avanzar, según corresponda:

> ¿Qué sientes? → ¿Dónde? → ¿Desde cuándo? → ¿Cómo lo describes? → ¿Cuándo aparece? → ¿Qué lo modifica? → ¿Te afecta en algo? → ¿Está mejorando, empeorando o igual?

Y cuando la situación lo requiera:

> → orientación hacia atención profesional.

> **CUE-19 acompaña la descripción y comprensión de una molestia física; no determina su causa médica — porque una descripción de dolor o molestia no le permite al agente establecer por sí sola una causa o un diagnóstico.**

### Créditos y licencias

Ver el Registro de Fuentes correspondiente para el detalle completo de cada bloque citado.

- **F40** — National Library of Medicine / MedlinePlus. *Pain.* Página temática de MedlinePlus. Nivel A — dominio público para el resumen de la página temática (mismo criterio que F33, F35). Verificado textualmente: "Each person feels pain differently, even if the reason for the pain is the same."; "Pain may be sharp or dull. It may be mild or severe. Pain may come and go, or it may be constant."; "Acute pain usually happens suddenly because of a disease, injury, or inflammation (irritation, redness, and/or swelling)."; "It usually goes away when the cause is treated or healed, though sometimes it can turn into chronic pain."; "To rate the pain on a scale."; "Often, it's easier to find the cause of acute pain due to an injury than the cause of chronic pain..."; lista de preguntas del proveedor de salud sobre localización, duración, calidad, frecuencia e intensidad.
- **F41** — National Library of Medicine / MedlinePlus. *Chronic Pain.* Página temática de MedlinePlus. Nivel A — dominio público para el resumen de la página temática. Verificado textualmente: "Acute pain starts suddenly and goes away when the cause is treated or healed." (definición de dolor agudo dada por contraste, en esta misma página); "Chronic pain lasts longer than three months or the time in which you should have healed."; "It can affect all aspects of daily life, including your mood and relationships."; "Treatment may not get rid of chronic pain, but it can help with your symptoms."
- **F42** — National Institute on Aging (NIA) / NIH. *Pain: You Can Get Help.* Nivel A — contenido gubernamental estadounidense, dominio público. Verificado textualmente: preguntas orientativas sobre el dolor (ubicación, características, factores que lo modifican), escala de 0 a 10, y su impacto ("interferir con actividades diarias, perturbar el sueño y hábitos alimentarios, dificultar continuar trabajando, relacionarse con depresión o ansiedad, mantenerlo alejado de amigos y familia"); "es importante ver a un doctor si tiene dolor nuevo" y que abordarlo temprano suele facilitar su manejo.

**Fuente evaluada pero NO utilizada como base del RAG:** páginas de la Enciclopedia Médica A.D.A.M., accesibles a través de MedlinePlus, sobre distintos tipos de dolor. Contienen información médica útil y específica, pero corresponden a contenido con copyright — distinto de los resúmenes de las páginas temáticas de MedlinePlus (F40, F41), de dominio público. Siguiendo la Política de Fuentes del RAG, no se utilizan como base cuando existe información institucional compatible de Nivel A.

**Nota de licencia:** aunque las fuentes gubernamentales estadounidenses anteriores permiten reutilización de su contenido, este RAG mantiene la regla del proyecto de parafrasear siempre y no copiar texto literalmente, incluso cuando la fuente sea de dominio público.

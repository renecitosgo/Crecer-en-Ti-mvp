# RAG-CUE-04 — Atracones y pérdida de control

**Código:** `RAG-CUE-04-ALIMENTACION-ATRACONES`
**Parámetros relacionados:** CUE-04 (Atracones / pérdida de control). Conecta con CUE-03 (disparador emocional) y con el Gate de Contención (ver arquitectura, sección 16) cuando aparecen señales de riesgo.
**Dominio:** trastornos de la conducta alimentaria (información general, NIDDK/NIMH), pérdida de control alimentaria, seguridad y derivación.
**Estado:** v1 — conocimiento general y aprobado, todavía sin convertir a chunks para Pinecone.
**Última actualización:** 2026-09-08.

> Nota de diseño: esta es la hoja que requiere mayor cuidado de las cuatro. Hay una distinción fundamental entre "comí mucho" y "sentí que perdí el control sobre mi alimentación". Y además: pérdida de control ocasional ≠ diagnóstico de trastorno por atracón.

## 1. Alcance

Proporcionar psicoeducación general sobre episodios de pérdida de control al comer y sobre el fenómeno de los atracones. El conocimiento tiene finalidad educativa y de acompañamiento. No permite diagnosticar trastornos de la conducta alimentaria.

## 2. Comer mucho no equivale necesariamente a perder el control

Una persona puede consumir una cantidad grande de comida en determinadas circunstancias sin experimentar necesariamente pérdida de control. Por eso CUE-04 debe centrarse en la experiencia subjetiva de:

> "Sentí que no podía controlar lo que estaba comiendo."

El foco principal es la percepción de control durante el episodio.

## 3. Qué se entiende por pérdida de control

La pérdida de control relacionada con la alimentación describe la sensación de que la persona no puede controlar cuánto o cómo está comiendo. Puede presentarse independientemente de la cantidad exacta consumida.

El NIDDK diferencia el concepto de pérdida de control de los criterios necesarios para establecer un trastorno específico. Existen personas que experimentan episodios de pérdida de control que no son suficientemente frecuentes como para cumplir criterios de trastorno por atracón. *(Fuente F02 — traducción/paráfrasis al español del contenido original en inglés de NIDDK, no es una cita textual: un porcentaje mucho mayor de adolescentes y adultos tienen episodios de pérdida de control, pero a una tasa que no es lo suficientemente frecuente para cumplir los criterios del trastorno por atracón; el diagnóstico formal requiere atracones regularmente — al menos una vez a la semana durante 3 meses. El contenido original de NIDDK es dominio público, por lo que tanto citarlo textualmente en inglés como traducirlo son usos legítimos; aquí se aclara que es traducción para que la app no presente como "cita textual en español" algo que en realidad es una paráfrasis traducida.)*

## 4. Qué caracteriza a un episodio de atracón

En términos clínicos, un episodio de atracón implica generalmente:

- consumir una cantidad de comida claramente mayor a la que la mayoría de las personas consumiría en circunstancias similares durante un período determinado;
- experimentar sensación de falta de control durante el episodio.

*(Descripción general de criterios clínicos — fuente F09, pendiente de verificación con fuente primaria puntual en esta sesión; ver Registro de Fuentes.)*

En el trastorno por atracón aparecen además otros criterios relacionados con frecuencia, malestar y características del comportamiento. El agente no debe utilizar esos criterios para diagnosticar al usuario. La información clínica debe utilizarse únicamente para reconocer cuándo una conversación excede el alcance del acompañamiento general.

## 5. Pérdida de control ocasional

Experimentar ocasionalmente una sensación de pérdida de control no significa automáticamente que exista un trastorno alimentario. El NIDDK señala que muchas personas pueden presentar episodios de atracones o pérdida de control sin alcanzar la frecuencia necesaria para cumplir criterios de trastorno por atracón. *(Fuente F02, verificada.)* Por eso la respuesta del sistema debe evitar alarmar innecesariamente.

## 6. Emociones posteriores

Después de un episodio, una persona puede experimentar:

- culpa;
- vergüenza;
- frustración;
- preocupación;
- tristeza;
- malestar.

Estas emociones son información relevante para la conversación, pero no constituyen por sí mismas un diagnóstico. El sistema debe evitar reforzar el ciclo:

> comer → culpa → castigo → restricción extrema → nuevo episodio

La persona no debe ser moralmente juzgada por lo ocurrido.

## 7. Diferenciar CUE-03 y CUE-04

**CUE-03 — Comer por ansiedad.** Pregunta principalmente: ¿Hubo una emoción o situación que actuó como disparador de la conducta alimentaria?

**CUE-04 — Atracones / pérdida de control.** Pregunta principalmente: ¿La persona experimentó pérdida de control durante el episodio?

Puede existir ansiedad sin pérdida de control, o pérdida de control sin que la persona identifique ansiedad como disparador. También pueden coexistir.

## 8. No inferir diagnóstico

El sistema nunca debe concluir:

> "Tienes un trastorno alimentario."

basándose únicamente en una conversación. Los trastornos alimentarios son condiciones clínicas complejas. El NIMH los describe como enfermedades serias caracterizadas por alteraciones significativas de la conducta alimentaria. *(Fuente F03, verificada textualmente: "serious illnesses marked by severe disturbances in a person's eating behaviors".)*

Si aparecen señales que exceden el acompañamiento general, deben aplicarse las reglas de seguridad y derivación definidas por el sistema (Gate de Contención).

## 9. Aplicación conversacional

El agente puede:

- validar la experiencia sin etiquetar;
- preguntar qué ocurrió;
- explorar la sensación de control;
- preguntar qué ocurrió antes y después;
- explorar emociones posteriores;
- ayudar a identificar patrones;
- distinguir un episodio aislado de un patrón recurrente;
- sugerir búsqueda de ayuda profesional cuando corresponda según las reglas del sistema.

Debe evitar:

- diagnosticar;
- etiquetar;
- avergonzar;
- recomendar compensaciones;
- recomendar ayunos como castigo;
- recomendar ejercicio como compensación;
- sugerir restricciones extremas;
- establecer criterios clínicos como si fueran un diagnóstico automático.

## Principio para el sistema

Una experiencia de pérdida de control merece ser escuchada y comprendida, pero no debe convertirse automáticamente en una etiqueta clínica. El sistema debe priorizar seguridad, comprensión, autonomía y ausencia de juicio moral.

---

### Créditos y licencias

Ver el Registro de Fuentes completo (`Registro de Fuentes - RAG Cuerpo Alimentación.xlsx`) para el detalle de cada bloque citado.

- **F02 — National Institute of Diabetes and Digestive and Kidney Diseases (NIDDK). "Binge Eating Disorder: Definition & Facts."** https://www.niddk.nih.gov/health-information/weight-management/binge-eating-disorder/definition-facts — **Dominio público** (obra del gobierno de EE. UU., confirmado vía la política de reutilización de contenido de los institutos NIH/NIDDK). En la sección 3 de esta hoja el contenido se usa como **traducción/paráfrasis**, no como cita textual en inglés; al ser dominio público, ambos usos son legítimos sin necesidad de permiso, aunque igualmente se da el crédito a la fuente por buena práctica.
- **F03 — National Institute of Mental Health (NIMH). "Eating Disorders."** https://www.nimh.nih.gov/health/topics/eating-disorders — **Dominio público** (obra del gobierno de EE. UU., mismo tratamiento que NIDDK). La sección 8 incluye una cita textual verbatim en inglés — *"serious illnesses marked by severe disturbances in a person's eating behaviors"* — legítima sin permiso por tratarse de contenido de dominio público; se mantiene entre comillas y en el idioma original precisamente porque es cita literal, a diferencia del uso de F02 en la sección 3.
- **F09** — Criterios descriptivos generales de un episodio de atracón (cantidad + pérdida de control). **Sin fuente primaria asignada** — pendiente de asignar una fuente puntual (p. ej. DSM-5 o NEDA) antes de aprobar este bloque para producción; mientras tanto se presenta como descripción general, no como cita de ningún manual o criterio diagnóstico específico.

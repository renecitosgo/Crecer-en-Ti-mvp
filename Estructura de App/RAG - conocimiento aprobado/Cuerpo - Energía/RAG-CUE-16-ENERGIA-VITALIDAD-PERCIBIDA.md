# RAG-CUE-16 — Vitalidad percibida

**Código:** `RAG-CUE-16-ENERGIA-VITALIDAD-PERCIBIDA`
**Parámetros relacionados:** CUE-16 (Vitalidad percibida). Conecta conceptualmente con CUE-17 (Cansancio), y puede contextualizarse con información de Sueño, Alimentación, Hidratación, Movimiento y Ejercicio cuando exista evidencia contextual suficiente.
**Dominio:** percepción subjetiva de energía y vitalidad, funcionamiento cotidiano, fatiga, sueño, actividad física, alimentación y otros factores que pueden influir en la experiencia de energía.
**Estado:** v1 — conocimiento general y aprobado, todavía sin convertir a chunks para Pinecone.
**Última actualización:** 2026-09-10.

> Nota de fuentes (ver `Política de Fuentes del RAG - Crecer en Ti.md`): las 5 fuentes de esta hoja son **Nivel A**. Se verificó contra el registro acumulativo de todas las áreas: el último ID real ocupado hasta el momento era F32 (RAG-CUE-15, Sueño), por lo que las cuatro fuentes nuevas de esta hoja toman los IDs **F33-F36**, sin colisión. La quinta fuente, F22 (CDC, "About Sleep and Your Heart Health"), es una **reutilización exacta** del mismo ID ya asignado en RAG-CUE-12 — se trata del mismo documento, no de una página distinta, por lo que corresponde reutilizar el ID en vez de crear uno nuevo. Las cinco fuentes se verificaron de forma independiente contra el texto real de cada página antes de incorporarse a esta hoja.

## 1. Alcance

Este corpus proporciona conocimiento general para comprender la percepción que una persona tiene sobre su nivel de energía o vitalidad durante el día.

CUE-16 registra principalmente una experiencia subjetiva:

> "¿Cómo describirías tu nivel de energía hoy?"

La percepción de energía no constituye por sí misma una medición fisiológica objetiva ni permite establecer un diagnóstico.

CUE-16 es más amplio que CUE-17. Puede describir cómo se siente globalmente la persona respecto de su energía durante el día, mientras que CUE-17 se concentra específicamente en la experiencia de cansancio y en cuándo aparece.

## 2. Vitalidad percibida y energía subjetiva

La vitalidad percibida pertenece al ámbito de la experiencia subjetiva.

Una persona puede describir su día como:

- con mucha energía;
- con energía normal;
- con poca energía;
- agotador;
- con energía variable;
- con momentos de mayor y menor vitalidad.

Estas expresiones proporcionan información válida sobre cómo la persona experimenta su funcionamiento cotidiano.

El sistema no debe transformar automáticamente esa percepción en una medición fisiológica de energía disponible en el organismo.

Por ejemplo:

> "Hoy tengo mucha energía."

no significa necesariamente:

> "Mi organismo tiene un nivel fisiológico elevado de energía."

Del mismo modo:

> "Hoy estoy sin energía."

no permite determinar por sí solo cuál es la causa.

## 3. Energía y fatiga no son exactamente lo mismo

La fatiga puede describirse como una sensación de cansancio, agotamiento o falta de energía. Puede interferir con las actividades habituales y puede aparecer como respuesta normal a factores como actividad física, estrés emocional, aburrimiento o falta de sueño.

Por lo tanto, la experiencia de poca energía puede relacionarse con cansancio, pero CUE-16 no debe reducirse automáticamente a CUE-17.

*(Fuente F33 — Nivel A.)*

CUE-16 pregunta principalmente:

> "¿Cómo está tu energía hoy?"

CUE-17 pregunta principalmente:

> "¿Sentiste cansancio hoy y cuándo fue más notorio?"

Pueden estar relacionadas, pero no son equivalentes.

## 4. La percepción de energía puede variar durante el día

El nivel de energía que una persona percibe no necesariamente permanece constante durante toda la jornada.

Una persona puede experimentar:

- buena energía por la mañana y cansancio por la tarde;
- poca energía al despertar y recuperación posterior;
- energía estable durante el día;
- momentos alternados de mayor y menor energía.

La observación de estos patrones puede aportar más información que una única valoración aislada.

Por ello, cuando sea relevante, el agente puede preguntar:

> "¿Cómo fue cambiando tu energía a lo largo del día?"

o:

> "¿En qué momento sentiste que tenías más o menos energía?"

La existencia de una variación diaria no constituye por sí misma una señal de enfermedad.

## 5. Sueño y energía durante el día

El sueño adecuado participa en el funcionamiento durante la vigilia. Las fuentes oficiales utilizadas en el corpus de Sueño señalan que dormir adecuadamente favorece el funcionamiento normal durante el día y que el sueño también es importante para los niveles de energía.

*(Fuente F22 — reutilizada del RAG-CUE-12, Nivel A.)*

Por lo tanto, cuando una persona informa una disminución de energía, puede ser pertinente explorar su experiencia reciente de sueño.

Sin embargo: poca energía ≠ necesariamente falta de sueño. También puede haber otros factores involucrados.

El sistema debe explorar la relación en contexto y no convertirla automáticamente en una explicación causal.

## 6. Actividad física y energía

La actividad física puede relacionarse con aspectos del bienestar y del funcionamiento cotidiano. Las fuentes oficiales señalan beneficios de la actividad física tanto inmediatos como a largo plazo, incluyendo mejoras en cómo una persona se siente y funciona.

*(Fuente F34 — Nivel A.)*

Además, NIDDK señala que mantenerse físicamente activo y adoptar hábitos saludables puede asociarse con una mayor disponibilidad de energía para las actividades cotidianas.

*(Fuente F35 — Nivel A.)*

Esto permite que el agente explore si la persona percibe alguna relación entre su actividad física y su energía.

No debe afirmar:

> "Te falta energía porque no haces ejercicio."

La relación entre actividad física y experiencia individual debe explorarse, no imponerse.

## 7. Alimentación y energía

Los alimentos y bebidas proporcionan energía y nutrientes necesarios para el funcionamiento del organismo.

La información oficial de NIDDK señala que los alimentos y las bebidas proporcionan la energía y los nutrientes necesarios para la salud.

*(Fuente F36 — Nivel A.)*

Esto permite explicar de manera general que la alimentación participa en las necesidades energéticas del organismo.

Sin embargo, CUE-16 no debe utilizarse para concluir que una determinada sensación de energía es causada por una comida concreta.

Por ejemplo:

> "Comí esto y después me sentí cansado."

es una experiencia que puede explorarse. No significa automáticamente:

> "Ese alimento produjo tu cansancio."

## 8. La energía percibida tiene múltiples posibles influencias

La fatiga o sensación de falta de energía puede relacionarse con múltiples factores.

Entre ellos pueden encontrarse:

- sueño insuficiente;
- actividad física;
- estrés;
- estado emocional;
- alimentación;
- consumo de alcohol u otras sustancias;
- medicamentos;
- enfermedades;
- dolor;
- alteraciones del sueño;
- otros factores personales.

La existencia de múltiples causas posibles es precisamente una razón para no utilizar CUE-16 como herramienta diagnóstica.

*(Fuente F33 — Nivel A.)*

El agente debe preferir preguntas exploratorias antes que atribuir una causa única.

## 9. Energía percibida y funcionamiento

La percepción de energía puede ser relevante para comprender cómo la persona está desarrollando sus actividades cotidianas.

Puede explorarse:

- si pudo realizar sus actividades habituales;
- si la energía fue suficiente para sus responsabilidades;
- si tuvo momentos de agotamiento;
- si la percepción fue diferente de otros días;
- si existe un patrón repetido.

Pero una percepción subjetiva de energía no debe convertirse automáticamente en una evaluación objetiva del rendimiento.

Por ejemplo:

> "Hoy tengo poca energía."

no significa necesariamente:

> "Hoy estoy funcionando mal."

La experiencia y el funcionamiento pueden estar relacionados, pero deben explorarse en contexto.

## 10. Diferenciar experiencia puntual de patrón persistente

Una jornada con poca energía puede ocurrir por circunstancias normales de la vida cotidiana.

El sistema debe distinguir:

**Situación puntual**

> "Hoy estoy cansado porque anoche dormí poco."

de:

**Patrón persistente**

> "Hace varias semanas que estoy agotado y no logro recuperarme."

La persistencia de una fatiga inexplicada puede justificar la recomendación de consultar a un profesional de salud. MedlinePlus señala que cuando el cansancio persiste durante semanas debe buscarse evaluación profesional para investigar posibles causas.

*(Fuente F33 — Nivel A.)*

Esto no constituye un diagnóstico del sistema.

## 11. CUE-16 y CUE-17

Los parámetros son complementarios.

**CUE-16 — Vitalidad percibida.** Pregunta: "¿Cómo describirías tu nivel de energía hoy?" Observa principalmente la experiencia global de energía/vitalidad.

**CUE-17 — Cansancio.** Pregunta: "¿Sentiste cansancio hoy? ¿En qué momento del día fue más notorio?" Observa principalmente la experiencia de cansancio y su distribución temporal.

Puede ocurrir:

- mucha energía y algún momento puntual de cansancio;
- poca energía sin que la persona se describa como "cansada";
- cansancio junto con buena energía general;
- poca energía y cansancio persistente.

El sistema no debe asumir que ambos parámetros siempre tendrán el mismo estado.

## 12. Relación con otros parámetros

CUE-16 puede contextualizarse con otros parámetros cuando la información del usuario lo justifique.

**Sueño.** Puede explorarse si la percepción de energía coincide con cambios recientes en sueño.

**Alimentación.** Puede explorarse la percepción de energía en relación con patrones alimentarios, sin establecer causalidad automática.

**Hidratación.** Puede explorarse cuando el usuario menciona simultáneamente ingesta de líquidos, calor, actividad física u otros factores relevantes.

**Movimiento y ejercicio.** Puede explorarse si la persona relaciona su actividad física con su experiencia de energía.

**Mente.** El puente previsto por la Planilla Maestra es:

> Cuerpo ↔ Mente: cansancio → concentración

La existencia de este puente no significa que poca energía determine automáticamente un problema de concentración. La relación debe evaluarse en contexto y con conocimiento aprobado.

## 13. Aplicación conversacional

El agente puede:

- preguntar cómo se siente la persona respecto de su energía;
- explorar variaciones durante el día;
- comparar con días habituales;
- preguntar por sueño cuando sea relevante;
- explorar actividad física;
- explorar alimentación cuando corresponda;
- observar patrones;
- distinguir una situación puntual de una persistente;
- utilizar el puente hacia concentración cuando exista evidencia contextual.

Puede utilizar preguntas como:

> "¿Cómo estuvo tu energía comparada con un día habitual?"
> "¿Fue así durante todo el día o hubo momentos en que te sentiste mejor?"
> "¿Dormiste diferente anoche?"
> "¿Notaste que esa falta de energía afectara alguna actividad concreta?"

## 14. Qué NO debe hacer

No debe:

- diagnosticar la causa de la falta de energía;
- diagnosticar fatiga crónica;
- asumir que la falta de energía se debe al sueño;
- asumir que se debe a la alimentación;
- asumir que se debe a falta de ejercicio;
- interpretar una percepción subjetiva como una medición fisiológica;
- convertir una jornada de baja energía en una evaluación moral;
- afirmar que una persona tiene un problema médico a partir de CUE-16;
- prescribir tratamientos;
- indicar suplementos para "subir la energía";
- recomendar modificar medicamentos;
- convertir la vitalidad percibida en una meta médica.

## 15. Cuándo prestar especial atención

Una disminución puntual de energía no debe interpretarse automáticamente como un problema clínico.

Si la persona describe fatiga intensa, inexplicable o persistente, especialmente cuando interfiere con sus actividades habituales, el sistema debe reconocer que la situación puede exceder el acompañamiento general y aplicar las reglas de seguridad y derivación correspondientes.

MedlinePlus señala que la fatiga puede tener múltiples causas y que la persistencia durante varias semanas justifica consultar a un profesional de salud.

*(Fuente F33 — Nivel A.)*

El agente debe limitarse a orientar y derivar cuando corresponda; no debe intentar determinar la causa.

## 16. Principio de interpretación

CUE-16 registra cómo experimenta la persona su nivel de energía, no cuánto "energía fisiológica" posee ni cuál es la causa de esa experiencia.

El sistema debe observar: percepción + momento + evolución + contexto + otros datos disponibles, antes de establecer relaciones interpretativas.

Una percepción puntual de poca energía no constituye por sí misma un problema clínico.

## 17. Estado de verificación

- Vitalidad percibida como parámetro reflexivo de Crecer en Ti: **DECISIÓN DE DISEÑO / NO REQUIERE PAPER.**
- Vitalidad percibida ≠ medición fisiológica objetiva: **INTERPRETACIÓN DEL PARÁMETRO.**
- Fatiga como sensación de cansancio, agotamiento o falta de energía: **VERIFICADO (F33).**
- La fatiga puede aparecer como respuesta a actividad física, estrés emocional, aburrimiento o falta de sueño: **VERIFICADO (F33).**
- La fatiga puede tener múltiples causas: **VERIFICADO (F33).**
- Sueño y funcionamiento/energía durante el día: **VERIFICADO (F22, reutilizada).**
- Actividad física y bienestar/funcionamiento: **VERIFICADO (F34/F35).**
- Alimentos y bebidas como fuente de energía y nutrientes: **VERIFICADO (F36).**
- Fatiga persistente durante varias semanas como motivo para consulta profesional: **VERIFICADO (F33).**
- "Poca energía = falta de sueño": **NO APROBADO.**
- "Poca energía = falta de ejercicio": **NO APROBADO.**
- "Poca energía = mala alimentación": **NO APROBADO.**
- "Poca energía = enfermedad": **NO APROBADO.**
- Diagnóstico a partir de CUE-16: **FUERA DEL DOMINIO.**
- Prescripción médica o suplementación: **FUERA DEL DOMINIO.**

## Principio para el sistema

La vitalidad percibida expresa cómo la persona experimenta su energía durante el día. Es información subjetiva válida para explorar patrones y contexto, pero no constituye una medición fisiológica ni permite determinar por sí sola una causa. El sistema debe explorar relaciones posibles con sueño, alimentación, actividad física, estrés y otros factores sin convertir ninguna de ellas en una explicación automática.

### Créditos y licencias

Ver el Registro de Fuentes correspondiente para el detalle completo de cada bloque citado.

- **F22** — Centers for Disease Control and Prevention (CDC). *About Sleep and Your Heart Health.* Documento ya utilizado en el corpus de Sueño. Nivel A — dominio público, según las reglas aplicables al contenido gubernamental estadounidense. Se reutiliza el mismo ID porque se trata exactamente del mismo documento.
- **F33** — National Library of Medicine / MedlinePlus. *Fatigue.* Página temática de MedlinePlus. Nivel A — dominio público para el resumen de la página temática. La política de MedlinePlus distingue expresamente los resúmenes de las páginas temáticas, que son de dominio público, del contenido de la Enciclopedia Médica A.D.A.M., que está protegido por copyright. Para este RAG se utiliza únicamente el contenido público de la página temática, siempre parafraseado.
- **F34** — Centers for Disease Control and Prevention (CDC). *Health Benefits of Physical Activity for Adults.* 2026. Nivel A — contenido gubernamental estadounidense. Se utiliza para respaldar los beneficios generales de la actividad física sobre cómo las personas se sienten y funcionan, sin convertirlos en resultados individuales garantizados.
- **F35** — National Institute of Diabetes and Digestive and Kidney Diseases (NIDDK). *Keep Active & Eat Healthy to Improve Well-being & Feel Great.* Nivel A — contenido gubernamental estadounidense, copyright-free según la política de NIDDK. Se utiliza para el conocimiento general sobre actividad física, alimentación y experiencia de energía/bienestar.
- **F36** — National Institute of Diabetes and Digestive and Kidney Diseases (NIDDK). *Diet & Nutrition.* Nivel A — contenido gubernamental estadounidense, copyright-free según la política de NIDDK. Se utiliza para respaldar que alimentos y bebidas proporcionan energía y nutrientes necesarios para el organismo.

**Nota de licencia:** aunque las fuentes gubernamentales estadounidenses anteriores permiten reutilización de su contenido, este RAG mantiene la regla del proyecto de parafrasear siempre y no copiar texto literalmente, incluso cuando la fuente sea de dominio público.

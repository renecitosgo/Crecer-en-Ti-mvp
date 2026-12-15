# RAG-CUE-02 — Calidad percibida de la alimentación

**Código:** `RAG-CUE-02-ALIMENTACION-CALIDAD-PERCIBIDA`
**Parámetros relacionados:** CUE-02 (Calidad percibida de alimentación). Conecta conceptualmente con CUE-01 (dato objetivo de horarios/cantidad) y con CUE-03/CUE-04 (componente emocional).
**Dominio:** nutrición general, alimentación saludable (OMS/FAO), percepción subjetiva versus evaluación nutricional objetiva.
**Estado:** v1 — conocimiento general y aprobado, todavía sin convertir a chunks para Pinecone.
**Última actualización:** 2026-09-08.

> Nota de diseño: "calidad percibida" no significa que la percepción del usuario sea objetivamente equivalente a la calidad nutricional real. Esa distinción es el eje de esta hoja.

## 1. Alcance

Proporcionar conocimiento general sobre alimentación saludable y sobre la diferencia entre una evaluación objetiva de la alimentación y la percepción subjetiva que una persona tiene de lo que comió. El parámetro CUE-02 registra principalmente la percepción del usuario. No constituye una evaluación nutricional clínica.

## 2. Qué significa alimentación saludable

Una alimentación saludable no se reduce a un alimento individual ni a un único indicador. La OMS señala, en su ficha informativa "Healthy diet", que una dieta saludable protege contra la malnutrición en todas sus formas, así como contra enfermedades no transmisibles, y que su composición concreta puede variar según características individuales, estilo de vida, actividad física, contexto cultural, disponibilidad de alimentos y costumbres — manteniendo, aun así, principios básicos comunes. *(Fuente F01, verificada — ver Registro de Fuentes.)*

> ⚠️ **Nota de estado, agregada 2026-09-08:** la versión anterior de esta sección atribuía a una "declaración conjunta FAO/OMS" el listado específico de cinco principios (adecuación, equilibrio, moderación, diversidad, seguridad). El documento conjunto FAO/OMS existe, pero el intento de acceder a su texto primario devolvió un error de acceso (403) y no pudo confirmarse la redacción exacta en esta sesión. Se retira esa atribución puntual hasta poder verificarla — no debe presentarse como cita confirmada de OMS/FAO mientras siga pendiente (ver Fuente F06 en el Registro de Fuentes, estado "Pendiente de verificación", y la Política de copyright de la Leyenda).

## 3. Percepción versus medición objetiva

CUE-02 pregunta cómo percibe la persona su alimentación. Por ejemplo:

> "¿Cómo sientes que fue tu alimentación hoy?"

La respuesta:

> "Comí muy mal."

es una percepción subjetiva. No significa necesariamente que una evaluación nutricional profesional concluiría lo mismo. Por lo tanto, el sistema debe distinguir entre: percepción del usuario y evaluación nutricional objetiva.

## 4. La alimentación no debe convertirse en juicio moral

Los alimentos y las decisiones alimentarias no deben utilizarse para clasificar moralmente a la persona. Evitar conceptos como:

- "fuiste bueno";
- "fuiste malo";
- "fallaste";
- "pecaste con la comida";
- "comiste mal, por lo tanto no tienes disciplina".

Una alimentación saludable es un concepto relacionado con salud y nutrición, no con el valor moral de una persona.

## 5. Un día no define necesariamente el patrón

La percepción de un día particular debe entenderse dentro del contexto. Una jornada diferente puede ocurrir por:

- reuniones;
- viajes;
- falta de tiempo;
- celebraciones;
- disponibilidad de alimentos;
- cambios laborales;
- situaciones emocionales.

Por eso el sistema debe evitar convertir un único día en una conclusión sobre la alimentación habitual.

## 6. Diversidad y adecuación

Una alimentación saludable puede incluir una variedad amplia de alimentos. La OMS señala que una dieta saludable se fundamenta, entre otros aspectos, en diversidad y adecuación a las necesidades del organismo. *(Fuente F01, verificada — ver también nota de F06 en la sección 2.)*

La aplicación puede utilizar este conocimiento para educar cuando corresponda, pero no debe realizar una evaluación nutricional completa a partir de una simple conversación.

## 7. Contexto y acceso

La alimentación también está condicionada por factores sociales y económicos. El acceso a alimentos nutritivos y seguros no es igual para todas las personas. Por ello, el sistema no debe interpretar automáticamente una determinada elección alimentaria como falta de voluntad, disciplina o interés.

## 8. Aplicación conversacional

El agente puede:

- preguntar cómo percibió la persona su alimentación;
- explorar qué aspectos considera positivos;
- preguntar qué le gustaría mejorar;
- ayudar a identificar patrones;
- proporcionar educación general;
- diferenciar percepción de evaluación nutricional.

Debe evitar:

- juzgar;
- avergonzar;
- diagnosticar;
- prescribir dietas;
- inferir salud nutricional a partir de una sola respuesta.

## Principio para el sistema

La percepción de la persona es información valiosa sobre su experiencia, pero no constituye por sí sola una evaluación objetiva de la calidad nutricional. El objetivo es comprender, educar y acompañar; no calificar moralmente.

---

### Créditos y licencias

Ver el Registro de Fuentes completo (`Registro de Fuentes - RAG Cuerpo Alimentación.xlsx`) para el detalle de cada bloque citado.

- **F01 — World Health Organization. *Healthy diet* [fact sheet]. Geneva: WHO.** https://www.who.int/news-room/fact-sheets/detail/healthy-diet — Licencia: **CC BY-NC-SA 3.0 IGO** (uso no comercial, con atribución; permite adaptar). Cita sugerida por la propia OMS: "Healthy diet. Geneva: World Health Organization. Licence: CC BY-NC-SA 3.0 IGO." **Uso comercial de esta app: a confirmar** — la licencia no cubre uso comercial sin permiso adicional de la OMS; lo que se reproduce acá es la idea general (no protegida por derecho de autor), no el texto de la ficha.
- **F06 — Declaración conjunta FAO/OMS sobre dietas saludables.** No verificada en esta sesión (acceso bloqueado) — no se le atribuye ninguna afirmación puntual hasta confirmar el texto primario y su licencia.

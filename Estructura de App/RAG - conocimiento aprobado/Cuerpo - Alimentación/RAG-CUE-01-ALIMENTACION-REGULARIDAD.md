# RAG-CUE-01 — Regularidad de comidas

**Código:** `RAG-CUE-01-ALIMENTACION-REGULARIDAD`
**Parámetros relacionados:** CUE-01 (Regularidad de comidas). Conecta conceptualmente con CUE-02, CUE-03 y CUE-04 (ver notas).
**Dominio:** fisiología alimentaria, cronobiología, horarios de alimentación, sueño y actividad física.
**Estado:** v1 — conocimiento general y aprobado, todavía sin convertir a chunks para Pinecone.
**Última actualización:** 2026-10-12 (antes: 2026-09-08).

> **Actualización 2026-10-12:** se agrega la sección «Referencia orientativa para empezar» por decisión del proyecto (fuente nueva: F189). No cambia el resto del contenido aprobado.

## 1. Alcance

Proporcionar conocimiento general y aprobado sobre la relación entre la alimentación, los horarios de las comidas, los ritmos circadianos, el sueño y la actividad física. Este conocimiento tiene finalidad educativa y de acompañamiento de hábitos. No permite diagnosticar enfermedades ni establecer tratamientos o planes alimentarios individualizados.

## 2. Qué es la regularidad de las comidas

La regularidad de las comidas se refiere al patrón temporal con el que una persona realiza sus ingestas a lo largo del día. Puede observarse mediante:

- cantidad de comidas realizadas;
- horarios aproximados;
- distribución de las comidas durante el día;
- variación de los horarios entre días;
- períodos de alimentación y ayuno;
- relación del patrón alimentario con la rutina diaria.

La regularidad es diferente de la calidad nutricional. Una persona puede presentar un patrón horario regular y, al mismo tiempo, tener una alimentación poco variada. Del mismo modo, puede tener alimentos nutricionalmente adecuados pero horarios muy variables. Por ello, CUE-01 debe mantenerse separado conceptualmente de CUE-02.

## 3. No existe necesariamente un único patrón universal

La cantidad y distribución de comidas no debe interpretarse como una regla universal idéntica para todas las personas. Los patrones alimentarios pueden variar según:

- edad;
- actividad física;
- horarios laborales;
- rutina familiar;
- cultura;
- disponibilidad de alimentos;
- preferencias;
- contexto social;
- necesidades individuales.

La OMS señala que la composición de una alimentación saludable depende de características individuales, estilo de vida, actividad física, contexto cultural, disponibilidad local y costumbres alimentarias. Por lo tanto, el sistema debe observar primero el patrón real de la persona antes de emitir recomendaciones generales. *(Fuente F01 — ver Registro de Fuentes.)*

## Referencia orientativa para empezar (agregado 2026-10-12)

> Decisión del proyecto (2026-10-12): para que quien no sabe por dónde empezar tenga un punto de partida, este parámetro muestra una referencia general. Es una **orientación**, no una meta obligatoria ni un requerimiento individual. Lo anterior de esta hoja sigue vigente: no se impone una cifra como regla, y lo que cuenta es el punto de partida de cada persona y la dirección en la que avanza.

**Referencia:** 4 comidas al día: desayuno, almuerzo, merienda y cena (entre 3 y 5 según la rutina de cada persona).

Las Guías Alimentarias para la Población Argentina proponen organizar la alimentación diaria en cuatro comidas. Se toma como punto de partida general; los patrones válidos siguen siendo variados (§3).

Forma de mostrarla: «Referencia general: … Es una orientación para empezar, no una meta para ti; lo que cuenta es tu punto de partida.»

**Cuándo NO se usa esta referencia.** Si el parámetro forma parte del trabajo de la persona (por ejemplo, alguien que programa de noche o trabaja frente a una pantalla) o si tiene indicaciones de un profesional (médico, fisioterapeuta, nutricionista u otro especialista), la referencia es esa indicación o su propia rutina. El sistema acompaña a sostenerla; no le propone la referencia general ni le corrige su forma de trabajar.

*(Fuente: F189 (Ministerio de Salud de la Nación (Argentina)).)*

## 4. Ritmos circadianos

El organismo posee sistemas biológicos que organizan numerosos procesos fisiológicos aproximadamente en ciclos de 24 horas. El ciclo luz-oscuridad es uno de los principales sincronizadores del sistema circadiano. También existen señales conductuales que pueden influir en la sincronización de los relojes biológicos, entre ellas:

- sueño y vigilia;
- alimentación y ayuno;
- actividad física.

La investigación sobre cronobiología muestra que los ciclos de alimentación y actividad física interactúan con los sistemas circadianos y con procesos metabólicos. *(Fuente F05.)*

## 5. Horarios de alimentación

El momento del día en que se consumen alimentos puede formar parte del contexto metabólico. La literatura científica estudia especialmente:

- distribución temporal de las comidas;
- duración del período diario de alimentación;
- relación entre alimentación y sueño;
- relación entre alimentación y actividad física;
- sincronización entre alimentación y ciclos de luz-oscuridad.

La evidencia disponible no debe simplificarse en una única regla como "comer siempre a determinada hora". El efecto de los horarios depende del contexto y de múltiples factores individuales. *(Fuente F05.)*

## 6. Alimentación, sueño y actividad física

La alimentación, el sueño y la actividad física forman parte de los ciclos conductuales diarios. Existe interacción entre:

> alimentación ↔ sueño ↔ actividad física ↔ ritmos circadianos

La investigación describe estos comportamientos como señales temporales que pueden contribuir a sincronizar relojes biológicos periféricos y procesos metabólicos. *(Fuente F05.)* Esto permite que el agente explore conexiones cuando el contexto del usuario las haga relevantes. No significa que una alteración de un comportamiento demuestre automáticamente una alteración en otro.

## 7. Regularidad no significa perfección

Un patrón saludable de hábitos no requiere necesariamente que todos los días sean idénticos. La vida cotidiana puede producir variaciones por:

- trabajo;
- viajes;
- reuniones;
- acontecimientos familiares;
- actividad física;
- cambios de horarios;
- situaciones imprevistas.

Una variación ocasional no debe interpretarse automáticamente como fracaso del hábito. El seguimiento debe observar tendencias y evolución, no convertir una excepción aislada en una valoración global de la persona.

## 8. Relación con energía

La alimentación aporta energía y nutrientes necesarios para el funcionamiento del organismo. Los carbohidratos constituyen una fuente importante de energía, mientras que proteínas y grasas también cumplen funciones esenciales. *(Conocimiento nutricional general — fuente F07, pendiente de verificación puntual, ver Registro de Fuentes.)*

Sin embargo, la percepción de energía de una persona no depende exclusivamente de la alimentación. También pueden influir:

- sueño;
- actividad física;
- estrés;
- estado emocional;
- enfermedad;
- hidratación;
- contexto cotidiano.

Por ello, si un usuario relaciona sus horarios de alimentación con su energía, el agente puede explorar esa percepción sin establecer una relación causal automática.

## 9. Aplicación conversacional

El conocimiento de esta hoja permite al agente:

- explicar conceptos generales;
- ayudar a observar patrones;
- preguntar por horarios;
- explorar cambios;
- relacionar alimentación con rutina;
- explorar la percepción de energía;
- reconocer que existen diferencias individuales.

No permite:

- diagnosticar;
- determinar que un horario es médicamente correcto para una persona concreta;
- imponer una cantidad universal de comidas; *(como obligación; la referencia orientativa para empezar sí se muestra — ver sección «Referencia orientativa para empezar», agregada el 2026-10-12)*
- establecer dietas terapéuticas;
- interpretar un único día como diagnóstico de un patrón.

## Principio para el sistema

El horario y la frecuencia de las comidas son datos para comprender un patrón de comportamiento, no una calificación moral de la persona. La aplicación debe observar patrones, contexto y evolución.

---

### Créditos y licencias

Ver el Registro de Fuentes completo (`Registro de Fuentes - RAG Cuerpo Alimentación.xlsx`) para el detalle de URL, tipo, fecha de consulta, licencia y estado de aprobación de cada una.

- **F01 — World Health Organization. *Healthy diet* [fact sheet]. Geneva: WHO.** https://www.who.int/news-room/fact-sheets/detail/healthy-diet — Licencia: **CC BY-NC-SA 3.0 IGO** (no comercial, con atribución). Uso comercial de esta app: a confirmar con OMS; acá solo se usa la idea general, no el texto de la ficha.
- **F05 — Reytor-González, C., Simancas-Racines, D., Román-Galeano, N. M., Annunziata, G., Galasso, M., Zambrano-Villacres, R., Verde, L., Muscogiuri, G., Frias-Toral, E., & Barrea, L. (2025). Chrononutrition and energy balance: How meal timing and circadian rhythms shape weight regulation and metabolic health.** *Nutrients*, 17(13), 2135. https://doi.org/10.3390/nu17132135 — Licencia: **CC BY 4.0** (permite reutilización, adaptación y uso comercial con atribución a los autores). Crédito requerido cada vez que se use esta fuente: nombrar a los autores y citar el DOI, como se hizo arriba.
- **F07** — Conocimiento nutricional general sobre macronutrientes y energía. **Sin fuente primaria asignada** — no se atribuye a ningún autor u organismo específico; pendiente de asignar una fuente puntual antes de aprobar este bloque para producción.

### Fuente agregada el 2026-10-12

- **F189** — Ministerio de Salud de la Nación (Argentina). *Guías Alimentarias para la Población Argentina* — mensajes y gráfica de la alimentación diaria. https://www.argentina.gob.ar/salud/alimentacion-saludable/grafico. Nivel A — guía oficial. Licencia: **CC BY 4.0** (Términos y condiciones de argentina.gob.ar: "El Administrador licencia todos sus contenidos bajo la licencia Creative Commons Atribución 4.0 Internacional"), uso comercial permitido con atribución. Verificado el 2026-10-12. Se parafrasea, no se copia el texto.

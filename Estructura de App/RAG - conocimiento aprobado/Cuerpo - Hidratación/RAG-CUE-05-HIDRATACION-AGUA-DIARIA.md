# RAG-CUE-05 — Agua diaria

**Código:** `RAG-CUE-05-HIDRATACION-AGUA-DIARIA`
**Parámetros relacionados:** CUE-05 (Agua diaria). Conecta conceptualmente con CUE-06 (Atención a la sed) — ver sección 14.
**Dominio:** fisiología del agua, balance hídrico, hidratación, actividad física y temperatura.
**Estado:** v1 — conocimiento general y aprobado, todavía sin convertir a chunks para Pinecone.
**Última actualización:** 2026-10-12 (antes: 2026-09-08).

> **Actualización 2026-10-12:** se agrega la sección «Referencia orientativa para empezar» por decisión del proyecto (fuente nueva: F189). No cambia el resto del contenido aprobado.

> Nota de diseño: **CUE-05 mide un comportamiento simple — el agua que la persona declara beber.** La fisiología, en cambio, describe algo más amplio — el agua total que recibe el organismo, incluida la de bebidas y alimentos. Esta hoja mantiene ambas ideas separadas a propósito (ver sección 4) para que el registro de CUE-05 nunca se presente como si fuera la ingesta total de agua de la persona. No se modifica la definición de CUE-05 en la Planilla Maestra — sigue siendo "litros/vasos de agua consumidos en el día" — pero el conocimiento debe usarse con esta distinción presente.

## 1. Alcance

Este documento proporciona conocimiento general sobre:

- función fisiológica del agua;
- balance hídrico;
- pérdidas de agua;
- ingreso de agua mediante bebidas y alimentos;
- sed como señal fisiológica;
- factores que modifican las necesidades de líquidos;
- actividad física y temperatura;
- señales generales asociadas a una hidratación insuficiente.

El conocimiento se utilizará para proporcionar respuestas educativas relacionadas con CUE-05. El sistema registra el consumo informado por el usuario; el RAG no determina por sí mismo si ese consumo es suficiente para una persona concreta.

## 2. El agua y el organismo

El agua es un componente esencial del organismo y participa en numerosas funciones fisiológicas. El agua contribuye a procesos como:

- mantenimiento de la homeostasis celular;
- transporte de sustancias;
- circulación;
- eliminación de productos de desecho;
- digestión;
- absorción y transporte de nutrientes;
- regulación de la temperatura corporal.

Las National Academies describen el agua como esencial para la homeostasis celular y para funciones como el transporte de materiales, el mantenimiento del volumen vascular y la eliminación de desechos. *(Fuente F02 — paráfrasis de un concepto general, no cita textual; ver Registro de Fuentes.)*

La OMS también describe funciones del agua relacionadas con la digestión, absorción, transporte y utilización de nutrientes y eliminación de desechos. *(Fuente F01.)*

## 3. Balance hídrico

El organismo mantiene un equilibrio entre el agua que ingresa y el agua que pierde. Las principales vías de pérdida incluyen:

- orina;
- materia fecal;
- respiración;
- piel;
- sudoración.

La sudoración puede aumentar especialmente cuando aumenta la temperatura ambiental o la actividad física. El mantenimiento de una hidratación adecuada requiere reponer las pérdidas de agua. *(Fuente F01 — ver Registro de Fuentes.)*

## 4. El agua no proviene solamente de beber agua

El agua corporal procede de diferentes fuentes. El aporte total de agua puede incluir:

- agua consumida directamente;
- otras bebidas;
- agua contenida en los alimentos.

Las National Academies definen el consumo total de agua incluyendo agua potable, otras bebidas y agua presente en los alimentos. *(Fuente F02 — paráfrasis, no cita textual.)*

Por lo tanto, CUE-05 debe distinguir entre:

> agua consumida como bebida

y

> agua total incorporada al organismo.

Si el registro de la aplicación utiliza específicamente "litros/vasos de agua", no debe presentarse automáticamente ese dato como equivalente al consumo total de agua.

> **Regla para el agente:** un registro de "1,5 L de agua" en CUE-05 describe el comportamiento reportado por la persona (agua que declara beber). No debe traducirse ni presentarse como "su ingesta total de agua fue de 1,5 L" — la ingesta total incluye también el agua de otras bebidas y de los alimentos, que CUE-05 no mide.

## 5. Necesidades de agua

Las necesidades de líquidos no son idénticas para todas las personas ni permanecen necesariamente constantes todos los días. Pueden verse influidas por factores como:

- actividad física;
- temperatura ambiental;
- sudoración;
- alimentación;
- condiciones ambientales;
- características individuales;
- situaciones fisiológicas particulares.

Las National Academies señalan que existe una amplia variabilidad en las necesidades de agua y que los valores de referencia no deben interpretarse como una necesidad específica idéntica para cada individuo. También señalan que las necesidades pueden aumentar con actividad física o exposición a ambientes calurosos. *(Fuente F02 — paráfrasis, no cita textual.)*

## 6. No utilizar una cifra universal como regla individual

El sistema no debe convertir una recomendación poblacional en una prescripción personalizada. Por ejemplo, no debe responder automáticamente:

> "Necesitas tomar exactamente X litros por día."

Los valores de referencia de ingesta adecuada son herramientas para poblaciones saludables y planificación nutricional; no equivalen necesariamente a una necesidad individual exacta. Por esta razón, CUE-05 registra el comportamiento real del usuario y no pretende calcular automáticamente su requerimiento hídrico individual.

## Referencia orientativa para empezar (agregado 2026-10-12)

> Decisión del proyecto (2026-10-12): para que quien no sabe por dónde empezar tenga un punto de partida, este parámetro muestra una referencia general. Es una **orientación**, no una meta obligatoria ni un requerimiento individual. Lo anterior de esta hoja sigue vigente: no se impone una cifra como regla, y lo que cuenta es el punto de partida de cada persona y la dirección en la que avanza.

**Referencia:** alrededor de 2 litros por día de líquidos sin azúcar, preferentemente agua segura (unos 8 vasos); más con calor o actividad física.

Las Guías Alimentarias para la Población Argentina proponen tomar a diario unos 8 vasos de agua segura. Sigue valiendo §6: no es el requerimiento individual de la persona ni su ingesta total (§4); es una orientación general para empezar.

Forma de mostrarla: «Referencia general: … Es una orientación para empezar, no una meta para ti; lo que cuenta es tu punto de partida.»

**Cuándo NO se usa esta referencia.** Si el parámetro forma parte del trabajo de la persona (por ejemplo, alguien que programa de noche o trabaja frente a una pantalla) o si tiene indicaciones de un profesional (médico, fisioterapeuta, nutricionista u otro especialista), la referencia es esa indicación o su propia rutina. El sistema acompaña a sostenerla; no le propone la referencia general ni le corrige su forma de trabajar.

*(Fuente: F189 (Ministerio de Salud de la Nación (Argentina)).)*

## 7. Sed

La sed constituye una señal fisiológica relacionada con la regulación del balance de agua. La OMS describe que la pérdida de agua puede activar una señal de sed. *(Fuente F01 — paráfrasis, no cita textual.)* La sed es, por lo tanto, una señal corporal relevante para comprender la hidratación.

Sin embargo, CUE-05 no mide la percepción de sed. La atención consciente que una persona presta a esa señal pertenece a CUE-06.

## 8. Hidratación insuficiente

Cuando el organismo recibe menos agua de la que necesita para compensar sus pérdidas puede producirse deshidratación. Entre las señales generales que pueden acompañar una hidratación insuficiente se encuentran:

- sed intensa;
- boca seca;
- dolor de cabeza;
- orina más oscura;
- sequedad de la piel en determinados casos.

NIH presenta estas manifestaciones como signos que pueden aparecer cuando una persona se deshidrata. *(Fuente F03 — paráfrasis del contenido de NIH News in Health, dominio público.)* Estas señales no son específicas de una única causa. Por lo tanto, el sistema no debe interpretar una señal aislada como diagnóstico de deshidratación.

## 9. Deshidratación leve y severa

La deshidratación puede presentar distintos grados. NIH señala que la deshidratación grave puede acompañarse de manifestaciones como:

- confusión;
- desmayo;
- incapacidad para orinar;
- respiración rápida;
- frecuencia cardíaca elevada.

*(Fuente F03 — paráfrasis, dominio público.)*

Estas señales exceden el propósito normal de CUE-05 y, si aparecen en una conversación real, deben quedar sometidas a los protocolos de seguridad y contención definidos por el sistema. El RAG no debe diagnosticar el estado de la persona.

## 10. Actividad física

La actividad física puede aumentar la pérdida de agua, particularmente cuando produce sudoración. Durante el ejercicio en ambientes calurosos pueden producirse pérdidas importantes de agua mediante el sudor: la sudoración puede superar los 30 g/min (1,8 kg/h) en humanos, y el volumen de líquido perdido depende de la carga térmica total — la combinación de intensidad del ejercicio y condiciones ambientales (temperatura, humedad, viento). La tasa de sudoración también varía considerablemente entre personas. *(Fuente F04 — American College of Sports Medicine, ver Registro de Fuentes.)*

La cantidad de líquido necesaria puede variar según:

- intensidad del ejercicio;
- duración;
- temperatura;
- condiciones ambientales;
- tasa individual de sudoración.

Por ello, el sistema debe evitar transformar información general sobre ejercicio en una fórmula universal.

## 11. Temperatura y ambiente

Las condiciones ambientales pueden modificar las pérdidas de agua. El calor puede aumentar la sudoración y, por consiguiente, las pérdidas de agua. La OMS señala específicamente que las pérdidas mediante sudor aumentan con temperaturas ambientales elevadas y mayores niveles de actividad. *(Fuente F01 — paráfrasis, no cita textual.)*

Por lo tanto, el mismo consumo registrado en dos días diferentes puede ocurrir bajo condiciones fisiológicas y ambientales distintas.

## 12. Hidratación y actividad cotidiana

El consumo de líquidos debe comprenderse dentro del contexto diario. Al interpretar el dato de CUE-05 pueden ser relevantes:

- actividad física;
- clima;
- temperatura;
- tiempo transcurrido;
- rutina;
- momentos de mayor actividad;
- percepción de sed.

El sistema debe utilizar estos factores para contextualizar, no para establecer automáticamente una conclusión clínica.

## 13. Relación con rendimiento y funcionamiento

La deshidratación puede afectar el funcionamiento físico, especialmente durante ejercicio y estrés térmico — pero el efecto no es uniforme ni universal. Una revisión sistemática con metaanálisis encontró que reponer líquidos mejora de forma clara el rendimiento en ejercicio **continuo** (tamaño de efecto pequeño-moderado, g = 0,46), y que esa mejora es **mayor en ambientes más calurosos y en esfuerzos de mayor duración**. En cambio, la evidencia de beneficio fue menos clara para ejercicio intermitente, de fuerza, específico de un deporte, de equilibrio, y para el rendimiento cognitivo — la revisión señala explícitamente que esos casos "requieren mayor investigación". El volumen o el momento exacto de la ingesta de líquido no pareció modificar el tamaño del efecto. *(Fuente F05 — ver Registro de Fuentes.)*

Por eso el sistema **no debe** transformar esto en una regla absoluta del tipo "deshidratarte te baja el rendimiento": el efecto depende del tipo de ejercicio, la duración, el ambiente y otros factores — y en varios contextos la evidencia todavía no es concluyente. El sistema no debe atribuir automáticamente cansancio, falta de concentración o bajo rendimiento a la hidratación. Estos fenómenos tienen múltiples causas posibles.

## 14. Diferencia entre CUE-05 y CUE-06

**CUE-05 — Agua diaria.** Registra: cuánto agua consumió la persona. Es un dato cuantificable.

**CUE-06 — Atención a la sed.** Explora: qué tan consciente está la persona de su señal de sed. Es un dato reflexivo.

Ambos parámetros están relacionados fisiológicamente, pero no deben fusionarse. Una persona puede consumir determinada cantidad de agua sin prestar especial atención consciente a la sed.

## 15. Qué puede hacer el agente utilizando este conocimiento

El conocimiento permite al agente:

- explicar por qué el agua es importante;
- contextualizar el dato registrado;
- preguntar por actividad física;
- preguntar por condiciones ambientales;
- explorar patrones de consumo;
- explicar la relación entre pérdidas y reposición de líquidos;
- explicar de manera general qué es la sed;
- ayudar a diferenciar consumo de agua y consumo total de líquidos.

## 16. Qué NO puede hacer el agente utilizando este conocimiento

El agente no debe:

- diagnosticar deshidratación;
- diagnosticar enfermedades;
- establecer tratamientos;
- establecer restricciones médicas de líquidos;
- calcular automáticamente una cantidad exacta que la persona "debe" beber;
- interpretar una cifra aislada como diagnóstico;
- asumir que toda fatiga es consecuencia de una hidratación insuficiente;
- convertir el consumo de agua en una evaluación moral.

## 17. Contenido fuera del dominio CUE-05

No pertenece al corpus general de CUE-05:

- enfermedad renal;
- insuficiencia cardíaca;
- restricciones médicas de líquidos;
- tratamientos con diuréticos;
- alteraciones electrolíticas como diagnóstico;
- terapias de rehidratación;
- protocolos hospitalarios;
- prescripciones individuales;
- diagnóstico clínico.

Estos temas requieren fuentes clínicas específicas y/o intervención profesional y no forman parte del conocimiento general de este parámetro.

## 18. Principio de interpretación

El dato de consumo de agua permite observar un comportamiento, pero no permite por sí solo determinar el estado de salud o las necesidades individuales de hidratación de una persona. El sistema debe considerar: dato actual + contexto + evolución + información aportada por la persona.

## 19. Estado de aprobación por tema

- Contenido fisiológico general: **VERIFICADO.**
- Balance hídrico: **VERIFICADO.**
- Pérdidas de agua: **VERIFICADO.**
- Sed: **VERIFICADO.**
- Variabilidad de necesidades: **VERIFICADO.**
- Actividad física y calor (sudoración): **VERIFICADO.**
- Relación con rendimiento: **VERIFICADO** — con la salvedad explícita de que el efecto depende del tipo de ejercicio, duración y ambiente (ver sección 13); no debe presentarse como una regla universal.
- Signos generales de deshidratación: **VERIFICADO.**
- Fórmula universal de consumo diario: **NO INCORPORAR.** *(como obligación; la referencia orientativa para empezar sí se muestra — ver sección «Referencia orientativa para empezar», agregada el 2026-10-12)*
- Prescripción individual: **NO INCORPORAR.**
- Contenido clínico renal/cardiovascular: **FUERA DEL DOMINIO.**

## 20. Regla de utilización en RAG

Cuando el agente consulte este corpus:

1. utilizar primero el contexto actual proporcionado por el usuario;
2. utilizar este conocimiento para educación y contextualización;
3. no convertir valores poblacionales en recomendaciones individuales;
4. no diagnosticar;
5. no sustituir evaluación profesional;
6. mantener separado el dato cuantitativo de CUE-05 de la percepción reflexiva de CUE-06;
7. mantener separado "agua que la persona declara beber" (lo que mide CUE-05) de "ingesta total de agua" (concepto fisiológico más amplio, ver sección 4);
8. al hablar de hidratación y rendimiento físico (sección 13), no recuperar ni presentar la relación como absoluta — usar lenguaje que refleje que el efecto depende del tipo de ejercicio, la duración y el ambiente, según la evidencia disponible.

## Principio para el sistema

El agua es una necesidad fisiológica básica cuya cobertura varía de persona a persona y de día a día. El sistema debe observar el comportamiento reportado, contextualizarlo y evitar convertirlo en una prescripción o un diagnóstico.

---

### Créditos y licencias

Ver el Registro de Fuentes completo (`Registro de Fuentes - RAG Cuerpo Hidratación.xlsx`) para el detalle de cada bloque citado.

- **F01 — Howard, G., Bartram, J., Williams, A., et al. (2020). Domestic water quantity, service level and health** (2nd ed.). Geneva: World Health Organization. https://www.who.int/publications/i/item/9789240015241 — Licencia: **CC BY-NC-SA 3.0 IGO** (confirmada en who.int/about/who-we-are/publishing-policies/copyright), no comercial, con atribución, las adaptaciones deben compartirse bajo la misma licencia. Uso comercial de esta app: pendiente de confirmar con la OMS antes de producción (misma nota que F01 de la hoja de Alimentación). Todo el contenido tomado de esta fuente en esta hoja es paráfrasis/traducción, no cita textual.
- **F02 — Institute of Medicine (US) Panel on Dietary Reference Intakes for Electrolytes and Water. (2005). Dietary Reference Intakes for Water, Potassium, Sodium, Chloride, and Sulfate.** Washington, DC: The National Academies Press. https://doi.org/10.17226/10925 — **Derechos reservados** (confirmado en nationalacademies.org/legal y nationalacademies.org/request-rights-and-permissions: "copyrighted by the National Academy of Sciences... all rights reserved... may not distribute, post, or copy our work without written permission"). Por eso esta hoja solo reproduce **conceptos y datos generales** del informe (qué es el consumo total de agua, que existe variabilidad de necesidades) — nunca oraciones ni párrafos del texto — y da crédito a la fuente igual, por buena práctica académica.
- **F03 — NIH News in Health. (2023, mayo). Hydrating for Health.** National Institutes of Health, Office of Communications and Public Liaison. https://newsinhealth.nih.gov/2023/05/hydrating-health — **Dominio público** — la propia página indica textualmente: *"Our material is not copyrighted. Please acknowledge NIH News in Health as the source."* Mismo tratamiento que NIDDK/NIMH en la hoja de Alimentación: no requiere permiso, se da crédito igual.
- **F04 — American College of Sports Medicine; Sawka, M. N., Burke, L. M., Eichner, E. R., Maughan, R. J., Montain, S. J., & Stachenfeld, N. S. (2007). American College of Sports Medicine position stand: Exercise and fluid replacement.** *Medicine & Science in Sports & Exercise*, 39(2), 377–390. PMID: 17277604 — **Derechos reservados** (Wolters Kluwer/LWW, revista de suscripción, sin licencia CC). Esta hoja solo reproduce datos y conceptos generales (tasa de sudoración, efecto de la carga térmica), nunca oraciones del position stand; se da crédito igual por buena práctica académica.
- **F05 — McCartney, D., Desbrow, B., & Irwin, C. (2017). The effect of fluid intake following dehydration on subsequent athletic and cognitive performance: A systematic review and meta-analysis.** *Sports Medicine – Open*, 3, 13. https://doi.org/10.1186/s40798-017-0079-y — Licencia: **CC BY 4.0** (acceso abierto, confirmado en el artículo). Permite reutilización y adaptación con atribución a los autores — cita completa arriba.

### Fuente agregada el 2026-10-12

- **F189** — Ministerio de Salud de la Nación (Argentina). *Guías Alimentarias para la Población Argentina* — mensajes y gráfica de la alimentación diaria. https://www.argentina.gob.ar/salud/alimentacion-saludable/grafico. Nivel A — guía oficial. Licencia: **CC BY 4.0** (Términos y condiciones de argentina.gob.ar: "El Administrador licencia todos sus contenidos bajo la licencia Creative Commons Atribución 4.0 Internacional"), uso comercial permitido con atribución. Verificado el 2026-10-12. Se parafrasea, no se copia el texto.

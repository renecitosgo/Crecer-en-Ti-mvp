# RAG-CUE-09 — Pausas activas

**Código:** `RAG-CUE-09-MOVIMIENTO-PAUSAS-ACTIVAS`
**Parámetros relacionados:** CUE-09 (Pausas activas). Conecta conceptualmente con CUE-07 (Pasos diarios) y CUE-08 (Minutos de actividad) — ver sección 8.
**Dominio:** comportamiento sedentario, interrupción del sedentarismo, movimiento ligero.
**Estado:** v1 — conocimiento general y aprobado, todavía sin convertir a chunks para Pinecone.
**Última actualización:** 2026-10-12 (antes: 2026-09-08).

> **Actualización 2026-10-12:** se agrega la sección «Referencia orientativa para empezar» por decisión del proyecto (fuente nueva: F191). No cambia el resto del contenido aprobado.

> Nota de fuentes (ver `Política de Fuentes del RAG - Crecer en Ti.md`): la definición de sedentarismo y la recomendación general de reducir el tiempo sentado se apoyan en OMS (F13 — **Nivel A**, acceso abierto con restricción de uso no comercial). El efecto agudo de interrumpir el sedentarismo sobre la glucosa y la insulina posprandiales se apoya en dos fuentes **Nivel A** independientes: F18 (Loh et al., 2019/2020) y **F16** (Buffey et al., 2022). F16 se había clasificado como Nivel B (paywall) en la versión anterior de esta hoja; una nueva verificación directa contra el texto completo del artículo (Springer) confirmó que es de acceso abierto con **licencia CC BY 4.0** — se corrige su clasificación a **Nivel A**. F16 también aporta un hallazgo Nivel A sobre presión arterial sistólica: el metaanálisis **no** encontró un efecto agudo significativo de las pausas sobre ese marcador — por eso esta hoja no afirma un beneficio cardiovascular general, solo el metabólico. Con esto, el pendiente que había quedado abierto sobre esta sección queda cerrado sin depender de fuentes Nivel B. F17 (da Silva et al.) queda documentada como fuente evaluada en el Registro de Fuentes — ya no es necesaria como respaldo de ningún punto de esta hoja.

## 1. Alcance

Este corpus proporciona conocimiento general sobre:

- comportamiento sedentario;
- períodos prolongados de estar sentado;
- interrupción del tiempo sedentario;
- movimiento ligero durante el día;
- relación entre pausas de movimiento y algunos indicadores de salud.

CUE-09 registra la realización de pausas de movimiento durante períodos de sedentarismo.

## 2. Qué es el comportamiento sedentario

El comportamiento sedentario comprende períodos en los que una persona permanece despierta sentada o recostada con un gasto energético bajo. Puede producirse:

- trabajando;
- estudiando;
- utilizando dispositivos;
- viajando;
- mirando televisión;
- durante otras actividades cotidianas.

La OMS recomienda limitar el tiempo sedentario y señala que reemplazar parte del tiempo sedentario por actividad física de cualquier intensidad, incluida la ligera, proporciona beneficios para la salud. *(Fuente F13 — Nivel A.)*

## 3. Sedentarismo y actividad física no son exactamente lo mismo

Una persona puede cumplir determinada cantidad de actividad física y, al mismo tiempo, pasar períodos prolongados sentada. Por eso existen dos dimensiones diferentes:

> actividad física

y

> tiempo sedentario.

Reducir el tiempo sedentario no significa necesariamente realizar una sesión de ejercicio.

## 4. Interrumpir períodos prolongados de estar sentado

Interrumpir períodos prolongados de sedentarismo mediante pausas de actividad física puede producir efectos favorables sobre algunos marcadores metabólicos, especialmente sobre la respuesta de glucosa e insulina después de las comidas. Dos revisiones sistemáticas y metaanálisis independientes, ambas de acceso abierto, coinciden en este hallazgo:

- Un metaanálisis de 37 estudios encontró una reducción moderada de la glucosa posprandial (diferencia de medias estandarizada de −0,54) y de la insulina posprandial (−0,56), y una reducción pequeña de los triglicéridos (−0,26), al interrumpir el sedentarismo con pausas de actividad, con una atenuación algo mayor en personas con mayor índice de masa corporal. *(Fuente F18 — Nivel A.)*
- Otro metaanálisis encontró que tanto estar de pie como caminar a intensidad ligera reducen la glucosa posprandial (reducción pequeña al estar de pie, moderada al caminar), y que caminar —pero no estar de pie— también reduce la insulina posprandial; caminar resultó superior a estar de pie en ambos marcadores. *(Fuente F16 — Nivel A.)*

Estos resultados describen efectos fisiológicos agudos observados en estudios experimentales y no significan que una determinada frecuencia de pausas constituya una prescripción individual ni que prevenga o trate por sí sola una enfermedad.

Sobre la presión arterial, en cambio, la evidencia disponible no muestra el mismo patrón favorable: el mismo metaanálisis no encontró un efecto agudo significativo de las pausas —ni de pie ni caminando— sobre la presión arterial sistólica frente a permanecer sentado. *(Fuente F16 — Nivel A.)* Por eso esta hoja no afirma un beneficio cardiovascular agudo de las pausas activas — el efecto bien respaldado es el metabólico (glucosa e insulina), no uno cardiovascular general.

Los efectos varían según el tipo de pausa, su duración y frecuencia, y el marcador estudiado — no es un efecto uniforme ni garantizado en toda circunstancia.

## 5. Una pausa activa no necesita ser ejercicio intenso

Una pausa activa puede consistir simplemente en incorporar movimiento después de un período de sedentarismo. Ejemplos generales:

- levantarse;
- caminar brevemente;
- desplazarse por el espacio;
- realizar una tarea de pie;
- realizar movimientos ligeros.

El objetivo del parámetro no es medir entrenamiento físico. Su objetivo es observar si la persona interrumpe períodos prolongados de inactividad.

## 6. No existe una única duración universal

La investigación experimental utiliza diferentes protocolos de pausas:

- distintas duraciones;
- distintas frecuencias;
- diferentes intensidades;
- diferentes poblaciones.

Por ello, CUE-09 no debe convertir automáticamente un protocolo experimental específico en una regla universal del tipo:

> "Tienes que levantarte exactamente cada X minutos durante Y minutos."

Las investigaciones disponibles utilizan condiciones variadas y no permiten establecer una única fórmula aplicable a todas las personas.

## Referencia orientativa para empezar (agregado 2026-10-12)

> Decisión del proyecto (2026-10-12): para que quien no sabe por dónde empezar tenga un punto de partida, este parámetro muestra una referencia general. Es una **orientación**, no una meta obligatoria ni un requerimiento individual. Lo anterior de esta hoja sigue vigente: no se impone una cifra como regla, y lo que cuenta es el punto de partida de cada persona y la dirección en la que avanza.

**Referencia:** levantarse y moverse aproximadamente cada 30 minutos sentado (una pausa breve de 5 a 10 minutos), o micro-pausas de 1 a 2 minutos cada 30 a 60 minutos.

El material DeskFit de NASA propone cortar el tiempo sentado cada 30 minutos con una pausa breve, o hacer micro-pausas para pararse y estirarse cada 30 a 60 minutos. Sigue valiendo §6: no hay una duración ni una frecuencia que sea regla universal.

Forma de mostrarla: «Referencia general: … Es una orientación para empezar, no una meta para ti; lo que cuenta es tu punto de partida.»

**Cuándo NO se usa esta referencia.** Si el parámetro forma parte del trabajo de la persona (por ejemplo, alguien que programa de noche o trabaja frente a una pantalla) o si tiene indicaciones de un profesional (médico, fisioterapeuta, nutricionista u otro especialista), la referencia es esa indicación o su propia rutina. El sistema acompaña a sostenerla; no le propone la referencia general ni le corrige su forma de trabajar.

*(Fuente: F191 (NASA Headquarters).)*

## 7. Pausas activas y trabajo

El sedentarismo puede estar relacionado con:

- trabajo de oficina;
- conducción;
- estudio;
- tareas frente a computadora;
- actividades prolongadas con pantallas.

En estos contextos, las pausas de movimiento pueden constituir una estrategia práctica para reducir períodos prolongados de estar sentado. El CDC recomienda reducir el tiempo sentado y aumentar el movimiento cotidiano. *(Fuente F14 — Nivel A, ver `RAG-CUE-08-MOVIMIENTO-MINUTOS-ACTIVIDAD.md`.)*

## 8. Relación con CUE-07 y CUE-08

CUE-09 tiene una función diferente.

**CUE-07.** ¿Cuántos pasos acumuló la persona?

**CUE-08.** ¿Cuántos minutos de actividad física realizó?

**CUE-09.** ¿Interrumpió períodos prolongados de sedentarismo?

Una pausa activa puede aumentar algunos pasos o aportar algunos minutos de actividad, pero el propósito del registro es identificar la interrupción del sedentarismo, no duplicar esos datos.

## 9. Relación con el trabajo y proyectos

Cuando el usuario pasa muchas horas sentado por motivos laborales, puede ser útil explorar el contexto. Por ejemplo:

> "¿Tu trabajo te obliga a estar muchas horas sentado?"

Esto permite comprender la causa del patrón sin convertirlo en una evaluación personal.

## 10. No interpretar el sedentarismo como falta de voluntad

El tiempo sedentario puede estar determinado por:

- características del trabajo;
- estudio;
- transporte;
- responsabilidades;
- contexto familiar;
- accesibilidad;
- entorno físico.

Por lo tanto, el sistema no debe presentar el sedentarismo como una falla moral.

## 11. Qué puede hacer el agente

Puede:

- registrar cuántas pausas activas realizó la persona;
- preguntar cuánto tiempo suele pasar sentada;
- explorar en qué momentos permanece sentada;
- identificar oportunidades prácticas de movimiento;
- ayudar a observar cambios en la rutina.

## 12. Qué NO debe hacer

No debe:

- diagnosticar efectos del sedentarismo;
- establecer tratamientos;
- imponer una frecuencia universal; *(como obligación; la referencia orientativa para empezar sí se muestra — ver sección «Referencia orientativa para empezar», agregada el 2026-10-12)*
- convertir una pausa activa en entrenamiento;
- afirmar que una cantidad determinada de pausas elimina los riesgos del sedentarismo;
- juzgar moralmente a la persona por permanecer sentada.

## 13. Principio de interpretación

Una pausa activa es una interrupción deliberada de un período sedentario; su valor dentro del sistema está en ayudar a observar y modificar la distribución cotidiana del movimiento, no en reemplazar toda la actividad física.

## 14. Estado de verificación

- Sedentarismo prolongado (definición y recomendación de reducirlo): **VERIFICADO** (Fuente F13, Nivel A).
- Efecto agudo de pausas de actividad sobre glucosa e insulina posprandiales: **VERIFICADO** (Fuentes F18 y F16, Nivel A — dos metaanálisis independientes, con cifras concretas — ver sección 4).
- Efecto agudo de pausas sobre presión arterial sistólica: **VERIFICADO** (Fuente F16, Nivel A) — sin efecto significativo encontrado; esta hoja no afirma un beneficio cardiovascular agudo.
- Movimiento ligero como pausa: **VERIFICADO** (Fuente F13).
- Frecuencia universal de pausas: **NO APROBADA.** *(como obligación; la referencia orientativa para empezar sí se muestra — ver sección «Referencia orientativa para empezar», agregada el 2026-10-12)*
- Pausa activa = ejercicio: **NO APROBADO.**
- Prescripción clínica: **FUERA DEL DOMINIO.**

## Principio para el sistema

Interrumpir el sedentarismo es una estrategia práctica y de bajo umbral, no una prescripción de ejercicio ni una obligación con una fórmula fija — su valor es ayudar a que la persona se mueva más a lo largo del día, no cumplir un protocolo experimental.

---

### Créditos y licencias

Ver el Registro de Fuentes completo (`Registro de Fuentes - RAG Cuerpo Movimiento.xlsx`) para el detalle de cada bloque citado, incluyendo la hoja de fuentes evaluadas y no incorporadas.

- **F13 — World Health Organization. (2020). WHO guidelines on physical activity and sedentary behaviour.** Geneva: WHO. https://iris.who.int/handle/10665/336656 — **Nivel A.** Licencia: CC BY-NC-SA 3.0 IGO. Base redactada de esta hoja para la definición de sedentarismo y la recomendación de reducirlo.
- **F18 — Loh, R., Stamatakis, E., Folkerts, D., Allgrove, J. E., & Moir, H. J. (2019/2020). Effects of Interrupting Prolonged Sitting with Physical Activity Breaks on Blood Glucose, Insulin and Triacylglycerol Measures: A Systematic Review and Meta-analysis.** *Sports Medicine*, 50(2), 295–330. https://doi.org/10.1007/s40279-019-01183-w — **Nivel A**, acceso abierto. Licencia: **CC BY** (confirmada vía Semantic Scholar y la propia página de Springer — "© The Author(s) 2019", badge "Open access"; la versión exacta del punto decimal no se pudo confirmar textualmente contra Crossref por límites de tasa de esa API en esta sesión, pero el estándar de Springer para artículos de acceso abierto de esta fecha es CC BY 4.0). Base redactada de esta hoja para el efecto agudo de pausas de actividad sobre glucosa, insulina y triglicéridos posprandiales.
- **F16 — Buffey, A. J., Herring, M. P., Langley, C. K., Donnelly, A. E., & Carson, B. P. (2022). The Acute Effects of Interrupting Prolonged Sitting Time in Adults with Standing and Light-Intensity Walking on Biomarkers of Cardiometabolic Health in Adults: A Systematic Review and Meta-analysis.** *Sports Medicine*, 52(8), 1765–1787. https://doi.org/10.1007/s40279-022-01649-4 — **Nivel A**, acceso abierto. Licencia: **CC BY 4.0** (confirmada textualmente en el texto completo del artículo: *"This article is licensed under a Creative Commons Attribution 4.0 International License..."*). **Corrección respecto de la versión anterior de esta hoja**, que había clasificado esta misma fuente como Nivel B (paywall) sin haber verificado directamente el texto completo del artículo. Base redactada de esta hoja para el refuerzo del hallazgo sobre glucosa/insulina posprandiales y para el hallazgo (sin efecto significativo) sobre presión arterial sistólica.

Fuente evaluada y ya no utilizada como base de esta hoja (documentada por transparencia en el Registro de Fuentes):

- **F17 — da Silva, G. O., Santini, L. B., Farah, B. Q., Germano-Soares, A. H., Correia, M. A., & Ritti-Dias, R. M. (2021/2022). Effects of breaking up prolonged sitting on cardiovascular parameters: A systematic review.** *International Journal of Sports Medicine*, 43(1), 1–10. https://doi.org/10.1055/a-1502-6787 — Derechos reservados (Georg Thieme Verlag); confirmado como cerrado/de suscripción. Ya no es necesaria como respaldo: F16 (Nivel A) cubre directamente el sub-punto de presión arterial con evidencia mejor (Nivel A, aunque de signo nulo).

### Fuente agregada el 2026-10-12

- **F191** — NASA Headquarters. *DeskFit* (folleto de bienestar en el escritorio, 2020). https://www.nasa.gov/wp-content/uploads/2020/03/hq_deskfit_booklet_6.10.2020.pdf. Nivel B — material práctico de un organismo público. **Dominio público** (obra del gobierno de EE. UU.). Verificado el 2026-10-12. Se parafrasea.

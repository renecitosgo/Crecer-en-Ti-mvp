# RAG-CUE-13 — Regularidad horaria

**Código:** `RAG-CUE-13-SUEÑO-REGULARIDAD`
**Parámetros relacionados:** CUE-13 (Regularidad horaria). Conecta conceptualmente con CUE-12 (Horas de sueño), CUE-14 (Calidad percibida) y CUE-15 (Sensación al despertar) — ver sección 8.
**Dominio:** regularidad de los horarios de sueño, hora de acostarse y levantarse, variabilidad entre días, relación entre regularidad del sueño y ritmos circadianos y salud.
**Estado:** v1 — conocimiento general y aprobado, todavía sin convertir a chunks para Pinecone.
**Última actualización:** 2026-10-12 (antes: 2026-09-08).

> **Actualización 2026-10-12:** se agrega la sección «Referencia orientativa para empezar» por decisión del proyecto (fuente nueva: F190). No cambia el resto del contenido aprobado.

> Nota de fuentes (ver `Política de Fuentes del RAG - Crecer en Ti.md`): esta hoja usa una única fuente, **Nivel A** — Chaput et al. (2020). El usuario propuso F24 como "ID de trabajo" a confirmar contra el registro acumulativo, dado que la colisión de IDs de Ejercicio ya nos había enseñado a no asumir un número sin chequearlo. Se verificó: el último ID real ocupado hasta el momento era F23 (RAG-CUE-12, Sueño), por lo que **F24 sí es el siguiente ID real disponible** — no hizo falta renumerar esta vez. También se verificó de forma independiente el estado de licencia y el contenido citado (ver sección 16 y el footer) antes de aceptar la propuesta del usuario.

## 1. Alcance

Este corpus proporciona conocimiento general sobre:

- regularidad de los horarios de sueño;
- hora de acostarse;
- hora de levantarse;
- variabilidad de los horarios entre días;
- relación entre regularidad del sueño y salud;
- relación entre sueño y ritmos circadianos;
- diferencia entre duración y regularidad del sueño.

CUE-13 registra principalmente a qué hora se acostó y a qué hora se levantó la persona, permitiendo observar cuánto se apartan esos horarios de su patrón habitual.

## 2. Qué es la regularidad del sueño

La regularidad del sueño describe la consistencia de los horarios y patrones de sueño entre diferentes días. Puede observarse, por ejemplo, mediante:

- variación de la hora de acostarse;
- variación de la hora de levantarse;
- variación de la duración del sueño;
- diferencias entre días laborales y días libres.

La regularidad constituye una dimensión diferente de la cantidad de sueño. Una persona puede dormir una cantidad suficiente de horas pero hacerlo en horarios muy variables. Del mismo modo, puede mantener horarios relativamente constantes pero dormir una cantidad insuficiente.

## 3. Regularidad no significa dormir exactamente a la misma hora

La regularidad no requiere que una persona se acueste y se levante exactamente al mismo minuto todos los días. En investigación se utilizan diferentes medidas para cuantificar la variabilidad del sueño, entre ellas: variación de la duración, variación de la hora de inicio del sueño, variación de la hora de despertar, y diferencia entre horarios de días laborales y días libres.

Por lo tanto, CUE-13 debe utilizarse para observar patrones de variación, no para imponer una precisión horaria artificial.

## 4. Regularidad y ritmos circadianos

El organismo humano posee sistemas biológicos que organizan numerosos procesos fisiológicos aproximadamente en ciclos de 24 horas. El sueño y la vigilia forman parte de estos ritmos. Los horarios de sueño constituyen una de las señales conductuales que interactúan con el sistema circadiano. Por ello, cambios frecuentes en los horarios de sueño pueden alterar la relación entre el horario habitual de la persona y sus ritmos biológicos. La investigación sobre regularidad del sueño considera esta posible relación con la organización circadiana.

## 5. Regularidad de acostarse y levantarse

Mantener horarios relativamente consistentes de sueño y vigilia constituye un componente de la salud del sueño. Una revisión sistemática de estudios realizados en adultos —41 artículos, 92.340 participantes únicos de 14 países— encontró que un horario de sueño más temprano y una mayor regularidad en los patrones de sueño (con horarios consistentes de acostarse y levantarse) se asociaban favorablemente con la salud, mientras que un horario más tardío y una mayor variabilidad del sueño se asociaban generalmente con resultados de salud menos favorables. *(Fuente F24 — Nivel A.)*

La misma revisión señala que la calidad de la evidencia varió entre "muy baja" y "moderada" según GRADE, según el resultado de salud y el diseño de estudio considerado. *(Fuente F24 — Nivel A.)*

## 6. No existe una cifra universal de regularidad

La investigación utiliza diferentes maneras de medir la regularidad, por ejemplo: diferencia promedio entre horarios, desviación de la duración del sueño, variabilidad de la hora de acostarse, variabilidad de la hora de levantarse, social jetlag, e índices específicos de regularidad.

La misma revisión de Chaput et al. señala explícitamente que **no fue posible identificar umbrales** para lo que constituye un "horario de sueño tardío" o una "variabilidad de sueño grande". *(Fuente F24 — Nivel A.)*

Debido a esta diversidad de métodos y a la ausencia de un umbral establecido en la evidencia, no debe transformarse un determinado valor observado en un estudio en una regla universal del tipo: "No puedes variar más de X minutos." La evidencia disponible no establece un único límite aplicable a todas las personas.

## Referencia orientativa para empezar (agregado 2026-10-12)

> Decisión del proyecto (2026-10-12): para que quien no sabe por dónde empezar tenga un punto de partida, este parámetro muestra una referencia general. Es una **orientación**, no una meta obligatoria ni un requerimiento individual. Lo anterior de esta hoja sigue vigente: no se impone una cifra como regla, y lo que cuenta es el punto de partida de cada persona y la dirección en la que avanza.

**Referencia:** acostarse y levantarse a la misma hora todos los días; los fines de semana, una diferencia de no más de alrededor de 1 hora.

NHLBI recomienda mantener los mismos horarios de sueño todos los días y limitar la diferencia del fin de semana a alrededor de una hora. Sigue valiendo §6: la evidencia no fija un umbral de variabilidad; esto es una pauta práctica.

Forma de mostrarla: «Referencia general: … Es una orientación para empezar, no una meta para ti; lo que cuenta es tu punto de partida.»

**Cuándo NO se usa esta referencia.** Si el parámetro forma parte del trabajo de la persona (por ejemplo, alguien que programa de noche o trabaja frente a una pantalla) o si tiene indicaciones de un profesional (médico, fisioterapeuta, nutricionista u otro especialista), la referencia es esa indicación o su propia rutina. El sistema acompaña a sostenerla; no le propone la referencia general ni le corrige su forma de trabajar.

*(Fuente: F190 (National Heart, Lung, and Blood Institute (NHLBI/NIH)).)*

## 7. Regularidad y días laborales versus días libres

Los horarios de sueño pueden cambiar entre días de trabajo, fines de semana, días libres y períodos de vacaciones. Cuando existe una diferencia importante entre los horarios de sueño de días laborales y días libres, la literatura suele referirse al fenómeno como *social jetlag*. La revisión de Chaput et al. encontró asociaciones entre social jetlag y determinados resultados adversos de salud, aunque los resultados dependen del indicador y del contexto estudiado. *(Fuente F24 — Nivel A.)*

Por ello, el agente puede explorar diferencias entre días laborales y días libres cuando resulten relevantes para comprender el patrón del usuario.

## 8. Regularidad y duración son dimensiones diferentes

CUE-12 y CUE-13 deben mantenerse conceptualmente separados.

**CUE-12 — Horas de sueño.** ¿Cuánto tiempo durmió la persona?

**CUE-13 — Regularidad horaria.** ¿Cuánto varían sus horarios de sueño entre días?

Ejemplo: una persona puede dormir aproximadamente 8 horas todas las noches pero acostarse a horarios muy diferentes. Otra puede acostarse y levantarse aproximadamente a la misma hora pero dormir solamente 5 o 6 horas. Los dos patrones requieren interpretaciones diferentes.

## 9. Regularidad no significa necesariamente horario temprano

Regularidad y horario temprano no son exactamente lo mismo. Una persona puede mantener horarios relativamente constantes aunque estos sean más tardíos. La revisión de Chaput et al. encontró que tanto los horarios de sueño más tardíos como una mayor variabilidad del sueño se asociaban generalmente con resultados de salud menos favorables, pero —como se señaló en la sección 6— no estableció un umbral universal para definir qué horario debe considerarse "demasiado tarde". *(Fuente F24 — Nivel A.)*

Por lo tanto: regularidad no debe confundirse con acostarse temprano.

## 10. Regularidad y salud

La evidencia disponible indica asociaciones entre patrones de sueño más irregulares y diferentes resultados de salud. Los resultados estudiados por Chaput et al. incluyeron diferentes dimensiones de salud, por lo que no debe interpretarse que la irregularidad del sueño causa automáticamente una enfermedad determinada. La calidad de la evidencia varió entre resultados y diseños de estudio, desde muy baja hasta moderada según GRADE. *(Fuente F24 — Nivel A.)*

## 11. Regularidad y bienestar cotidiano

Los horarios variables pueden coincidir con cambios en la sensación de descanso, el funcionamiento durante el día, la organización de las actividades y las diferencias entre días laborales y libres. Estas relaciones pueden utilizarse como contexto conversacional. Sin embargo, CUE-13 no debe utilizarse para atribuir automáticamente cansancio, malestar emocional u otros síntomas a la irregularidad del sueño.

## 12. Relación con actividad física, alimentación y otros ritmos

El sueño forma parte de un sistema temporal más amplio. Los horarios de sueño, alimentación, actividad física y exposición a la luz pueden interactuar con los ritmos circadianos. Esto permite que CUE-13 pueda relacionarse con otros parámetros cuando el usuario mencione cambios coordinados en sus rutinas. Sin embargo, una asociación entre dos comportamientos no significa que uno sea necesariamente la causa del otro.

## 13. Qué puede hacer el agente

Puede:

- registrar hora de acostarse;
- registrar hora de levantarse;
- observar variaciones respecto del patrón habitual;
- preguntar si los horarios cambian entre días laborales y días libres;
- ayudar a identificar patrones;
- explorar posibles factores que estén modificando los horarios;
- relacionar la regularidad con otros parámetros cuando el contexto lo justifique.

## 14. Qué NO debe hacer

No debe:

- establecer una hora universal para acostarse;
- imponer que todas las personas deban levantarse a la misma hora;
- establecer un límite universal de variación en minutos; *(como obligación; la referencia orientativa para empezar sí se muestra — ver sección «Referencia orientativa para empezar», agregada el 2026-10-12)*
- diagnosticar un trastorno circadiano;
- diagnosticar insomnio u otro trastorno del sueño;
- afirmar que una variación ocasional constituye un problema de salud;
- interpretar automáticamente un horario tardío como patológico;
- atribuir automáticamente síntomas a la irregularidad del sueño;
- convertir una asociación epidemiológica en una relación causal individual;
- prescribir tratamientos para problemas del sueño.

## 15. Principio de interpretación

CUE-13 observa la regularidad de los horarios de sueño a través del tiempo. La regularidad es una dimensión distinta de la duración y no exige una precisión horaria absoluta. El sistema debe observar patrones y variaciones sin convertirlos automáticamente en diagnósticos, juicios o reglas universales.

## 16. Estado de verificación

- Definición de regularidad del sueño: **VERIFICADO** (Fuente F24).
- Hora de acostarse y levantarse como dimensiones del timing del sueño: **VERIFICADO** (Fuente F24).
- Variabilidad del sueño como dimensión diferente de duración: **VERIFICADO CON CONTEXTO** — distinción conceptual del diseño de los parámetros de Sueño, corroborada por la propia revisión (que trata timing/consistencia y duración como dimensiones distintas).
- Relación entre mayor irregularidad y resultados de salud menos favorables: **VERIFICADO CON CONTEXTO** — asociación epidemiológica confirmada en la fuente (GRADE muy bajo a moderado), no una relación causal establecida para casos individuales.
- Social jetlag como diferencia entre patrones de días laborales y libres: **VERIFICADO** (Fuente F24).
- Relación entre regularidad y ritmos circadianos: **VERIFICADO CON CONTEXTO** — marco fisiológico general (ritmo circadiano de 24 horas), no una cifra o hallazgo específico y aislado de la fuente citada.
- Ausencia de un umbral universal de variabilidad ("no fue posible identificar umbrales"): **VERIFICADO TEXTUALMENTE** (Fuente F24 — confirmado contra el abstract de la revisión).
- Existencia de un límite universal de variación en minutos: **NO APROBADO.** *(como obligación; la referencia orientativa para empezar sí se muestra — ver sección «Referencia orientativa para empezar», agregada el 2026-10-12)*
- Regularidad = acostarse temprano: **NO APROBADO.**
- Una variación ocasional = problema de salud: **NO APROBADO.**
- Irregularidad = causa directa de enfermedad: **NO APROBADO.**
- Diagnóstico de trastornos circadianos o del sueño: **FUERA DEL DOMINIO.**
- Prescripción médica individual: **FUERA DEL DOMINIO.**

## Principio para el sistema

La regularidad de los horarios de sueño es una dimensión distinta de cuánto se duerme, y la propia evidencia científica no permite fijar un número universal de minutos como frontera entre "regular" e "irregular" — el sistema observa patrones y variaciones respecto del propio patrón habitual de la persona, sin imponer una precisión horaria que la ciencia misma no respalda.

---

### Créditos y licencias

Ver el Registro de Fuentes completo (`Registro de Fuentes - RAG Cuerpo Sueño.xlsx`) para el detalle de cada bloque citado.

- **F24 — Chaput, J.-P., Dutil, C., Featherstone, R., Ross, R., Giangregorio, L., Saunders, T. J., Janssen, I., Poitras, V. J., Kho, M. E., Ross-White, A., Zankar, S., & Carrier, J. (2020). Sleep timing, sleep consistency, and health in adults: a systematic review.** *Applied Physiology, Nutrition, and Metabolism*, 45(10, Suppl. 2), S232–S247. DOI: 10.1139/apnm-2020-0032 — **Nivel A.** Acceso abierto híbrido, licencia **CC BY 4.0** (confirmado vía Unpaywall: `is_oa: true`, `oa_status: hybrid`, `license: cc-by`). Revisión sistemática de 41 artículos con 92.340 participantes de 14 países; calidad de evidencia GRADE de muy baja a moderada según resultado. Abstract verificado textualmente vía NCBI E-utilities (no se pudo acceder al PDF/HTML completo del editor por bloqueo 403/429 en esta sesión; el contenido citado en esta hoja corresponde a lo confirmado en el abstract oficial, sin necesidad de citar el cuerpo del artículo).

### Fuente agregada el 2026-10-12

- **F190** — National Heart, Lung, and Blood Institute (NHLBI/NIH). *Healthy Sleep Habits*. https://www.nhlbi.nih.gov/health/sleep-deprivation/healthy-sleep-habits. Nivel A — página oficial. **Dominio público** (obra del gobierno de EE. UU.). Verificado el 2026-10-12. Distinta de F20 y F29 (otras páginas del mismo sitio). Se parafrasea.

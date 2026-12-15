# RAG-CUE-07 — Pasos diarios

**Código:** `RAG-CUE-07-MOVIMIENTO-PASOS-DIARIOS`
**Parámetros relacionados:** CUE-07 (Pasos diarios). Conecta conceptualmente con CUE-08 (Minutos de actividad) y CUE-09 (Pausas activas) — ver sección 6.
**Dominio:** epidemiología de la actividad física, pasos diarios como indicador de movimiento, salud cardiovascular y metabólica, salud mental.
**Estado:** v1 — conocimiento general y aprobado, todavía sin convertir a chunks para Pinecone.
**Última actualización:** 2026-09-08.

> Nota de fuentes (ver `Política de Fuentes del RAG - Crecer en Ti.md`): las 3 fuentes de esta hoja son **Nivel A** — acceso abierto confirmado. Dos (F11, F13 en otras hojas del área) tienen licencia Creative Commons con restricción de uso no comercial confirmada; para F10 y F12 el acceso abierto está confirmado pero no se pudo confirmar con certeza en esta sesión si la licencia exacta es CC BY o una variante más restrictiva (CC BY-NC-ND) — se tratan con la misma cautela que las fuentes con restricción NC ya identificadas, hasta poder confirmarlo textualmente contra el artículo. Ninguna fuente de pago fue necesaria ni utilizada para esta hoja.

> Decisión de diseño explícita del proyecto: **no convertimos "10.000 pasos" en una meta universal.** La evidencia no respalda que 10.000 sea un umbral mágico — los beneficios aparecen también por debajo de esa cifra, y el punto de asociación óptima varía según población y resultado estudiado (ver sección 5).

## 1. Alcance

Este corpus proporciona conocimiento general sobre:

- pasos diarios como indicador cuantificable de movimiento;
- relación entre cantidad de pasos y resultados de salud;
- variabilidad individual;
- interpretación prudente del número de pasos;
- diferencias entre pasos diarios y actividad física total.

CUE-07 registra un dato objetivo: cantidad de pasos realizados durante el día. No pretende utilizar el número de pasos como diagnóstico ni como evaluación moral de la persona.

## 2. Los pasos como medida de movimiento

El número de pasos diarios constituye una medida objetiva y sencilla de una parte del movimiento cotidiano. Puede registrarse mediante:

- podómetros;
- relojes;
- teléfonos móviles;
- dispositivos de actividad.

Los pasos permiten observar cuánto movimiento basado en desplazamiento caminando se acumuló durante el día. Sin embargo, no representan toda la actividad física de una persona. Actividades como:

- bicicleta;
- natación;
- entrenamiento de fuerza;
- determinados ejercicios estacionarios;

pueden producir actividad física sin generar una cantidad equivalente de pasos. Por este motivo, CUE-07 debe mantenerse diferenciado de CUE-08.

## 3. Pasos diarios y salud

La evidencia observacional disponible muestra una asociación entre mayores cantidades de pasos diarios y mejores resultados en diversos indicadores de salud.

Una revisión general de revisiones sistemáticas y metaanálisis de estudios observacionales encontró que incrementos de 500 a 1000 pasos diarios se asociaban con menor mortalidad por todas las causas y menor riesgo de eventos cardiovasculares, además de asociaciones favorables para diversos resultados metabólicos. *(Fuente F10 — Nivel A, ver Registro de Fuentes.)*

Una revisión sistemática previa, basada en 15 cohortes prospectivas internacionales, encontró asociaciones entre mayores cantidades de pasos y menor riesgo de mortalidad, con beneficios observados incluso por debajo de 10.000 pasos diarios — ver el detalle cuantitativo en la sección 5. *(Fuente F11 — Nivel A, con restricción de licencia no comercial.)*

## 4. Más pasos no significa automáticamente "mejor persona"

La cantidad de pasos es un indicador de comportamiento físico. No constituye:

- una medida del valor personal;
- una medida de disciplina moral;
- una clasificación de personas;
- una evaluación global de salud.

Un día con pocos pasos no significa que la persona haya "fallado". El sistema debe interpretar el dato dentro del contexto y la evolución del usuario.

## 5. No existe una cifra universal obligatoria

La conocida referencia de 10.000 pasos diarios no debe tratarse como un requisito universal de salud. La investigación indica que existe una relación dosis-respuesta entre pasos diarios y diversos resultados de salud, pero el nivel asociado con los mayores beneficios varía según:

- edad;
- población;
- resultado estudiado;
- nivel inicial de actividad;
- características individuales.

El metaanálisis de 15 cohortes (F11) — que incluyó datos de más de 47.000 adultos — encontró que la relación entre pasos y mortalidad variaba según la edad: en adultos de 60 años o más, el riesgo de mortalidad disminuyó progresivamente hasta aproximadamente 6.000-8.000 pasos diarios, mientras que en adultos menores de 60 años la disminución continuó hasta aproximadamente 8.000-10.000 pasos diarios — en ambos grupos, la curva tiende a aplanarse a partir de esos rangos, en vez de seguir mejorando indefinidamente cuantos más pasos se sumen. En términos comparativos, ese mismo estudio encontró una reducción del riesgo de mortalidad de aproximadamente 40-53% en los grupos con mayor cantidad de pasos diarios respecto del grupo con menos pasos, con la mayor parte de la reducción ya presente en niveles intermedios (muy por debajo de 10.000). *(Fuente F11 — Nivel A.)*

La revisión general de revisiones (F10) agrega otro matiz importante: no solo "10.000" carece de base como piso obligatorio, sino que **más tampoco es automáticamente mejor sin límite** — esa misma revisión encontró que, en determinadas poblaciones, superar cierto volumen muy alto de pasos se asoció con mayor riesgo de algunos problemas específicos (por ejemplo, de patología meniscal). Esto refuerza que no existe una cifra universal, ni como piso ni como objetivo a maximizar sin más. *(Fuente F10 — Nivel A.)*

## 6. Pasos y actividad física no son equivalentes

Los pasos son un indicador parcial del movimiento. Una persona puede:

- caminar mucho y realizar pocos minutos de actividad moderada;
- realizar bicicleta o natación y acumular pocos pasos;
- realizar entrenamiento de fuerza con pocos pasos;
- tener muchos pasos derivados de actividades cotidianas.

Por lo tanto:

> CUE-07 = pasos diarios

no debe interpretarse como:

> actividad física total del día.

## 7. Evolución del propio usuario

Para el seguimiento de hábitos puede ser útil observar:

- promedio habitual;
- variación entre días;
- tendencia semanal;
- cambios respecto de períodos anteriores.

La evolución individual puede ser más informativa para el acompañamiento que comparar automáticamente al usuario con una cifra universal.

## 8. Interpretación contextual

El número de pasos puede cambiar por:

- trabajo;
- viajes;
- clima;
- enfermedad o malestar;
- descanso;
- actividades familiares;
- tiempo disponible;
- rutina habitual.

Por ello, una reducción puntual no debe interpretarse automáticamente como deterioro del hábito.

## 9. Relación con salud mental

La evidencia observacional también ha encontrado asociaciones entre mayor cantidad de pasos y menor presencia de síntomas depresivos. Una revisión sistemática y metaanálisis encontró que mayores cantidades de pasos diarios estaban asociadas con menos síntomas depresivos en adultos. *(Fuente F12 — Nivel A.)*

Sin embargo, estos resultados son asociaciones observacionales y no permiten afirmar que aumentar pasos por sí solo prevenga o trate la depresión. Este contenido debe utilizarse únicamente como información general y no como herramienta de diagnóstico.

## 10. Qué puede hacer el agente

Puede:

- registrar el número informado;
- observar tendencias;
- preguntar por cambios;
- contextualizar un aumento o descenso;
- explicar que caminar más generalmente se asocia con beneficios para la salud;
- ayudar al usuario a observar su propia evolución.

## 11. Qué NO debe hacer

No debe:

- diagnosticar;
- prescribir ejercicio;
- establecer una meta clínica individual;
- afirmar que 10.000 pasos son obligatorios;
- considerar menos pasos como fracaso;
- afirmar que más pasos siempre producen más beneficios, sin límite;
- interpretar pasos como equivalente de actividad física total.

## 12. Principio de interpretación

Los pasos diarios son un indicador cuantificable de movimiento cotidiano, no una evaluación integral de la salud ni del valor de la persona.

## 13. Estado de verificación

- Pasos diarios como indicador de movimiento: **VERIFICADO.**
- Relación pasos-salud (mortalidad, eventos cardiovasculares): **VERIFICADO.**
- Beneficios observados por debajo de 10.000 pasos, y variación por edad: **VERIFICADO**, con cifras concretas (sección 5).
- Pasos y síntomas depresivos: **VERIFICADO** (asociación observacional, no causal).
- 10.000 pasos como requisito universal: **NO APROBADO.**
- Pasos = actividad física total: **NO APROBADO.**
- Pasos como diagnóstico: **FUERA DEL DOMINIO.**
- Prescripción individual: **FUERA DEL DOMINIO.**

## Principio para el sistema

Los pasos diarios son un dato objetivo y útil para observar un patrón de movimiento — no una vara de medir el valor o la disciplina de la persona, ni una cifra con un umbral mágico que haya que alcanzar.

---

### Créditos y licencias

Ver el Registro de Fuentes completo (`Registro de Fuentes - RAG Cuerpo Movimiento.xlsx`) para el detalle de cada bloque citado.

- **F10 — Zhao, B., Wang, H., Zhang, F., Luo, N., Xu, C., Jia, J., & Yuan, M. (2024). Objectively measured daily steps and health outcomes: An umbrella review of systematic reviews and meta-analyses of observational studies.** *BMJ Open*, 14(10), e088524. https://doi.org/10.1136/bmjopen-2024-088524 — **Nivel A**, acceso abierto (BMJ Open). Licencia CC exacta no confirmada con certeza en esta sesión (tratada con cautela, ver nota de fuentes arriba).
- **F11 — Paluch, A. E., Bajpai, S., Bassett, D. R., et al. (2022). Daily steps and all-cause mortality: A meta-analysis of 15 international cohorts.** *The Lancet Public Health*, 7(3), e219–e228. https://doi.org/10.1016/S2468-2667(21)00302-9 — **Nivel A**, acceso abierto. Licencia: **CC BY-NC-ND 4.0** (confirmada) — atribución requerida, uso no comercial, sin obras derivadas de la expresión del artículo (esta hoja solo reproduce hallazgos/cifras, nunca texto del artículo, por lo que la restricción de "no derivados" no aplica al uso que se le da acá).
- **F12 — Bizzozero-Peroni, B., Díaz-Goñi, V., Jiménez-López, E., Rodríguez-Gutiérrez, E., Sequí-Domínguez, I., Núñez de Arenas-Arroyo, S., López-Gil, J. F., Martínez-Vizcaíno, V., & Mesas, A. E. (2024). Daily step count and depression in adults: A systematic review and meta-analysis.** *JAMA Network Open*, 7(12), e2451208. https://doi.org/10.1001/jamanetworkopen.2024.51208 — **Nivel A**, acceso abierto (JAMA Network Open). Licencia CC exacta no confirmada con certeza en esta sesión (tratada con cautela, ver nota de fuentes arriba).

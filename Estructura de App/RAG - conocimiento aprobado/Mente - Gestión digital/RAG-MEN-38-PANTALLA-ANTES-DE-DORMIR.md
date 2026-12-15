# RAG-MEN-38 — PANTALLA ANTES DE DORMIR

**Código:** `RAG-MEN-38-PANTALLA-ANTES-DE-DORMIR`
**Parámetro:** MEN-38 — Pantalla antes de dormir
**Pilar:** Mente
**Área:** Gestión digital
**Tipo:** Cuantificable
**Unidad / frecuencia:** Minutos de uso de pantalla en la hora previa a dormir
**Pregunta guía:** «¿Usaste pantallas en la hora antes de dormir? ¿Cuánto tiempo?»
**Puentes disponibles:** Cuerpo / Sueño.
**Reglas específicas:** Reglas globales únicamente — no afirmar que toda pantalla antes de dormir empeora el sueño, no establecer un límite universal de minutos *(como obligación; la referencia orientativa para empezar sí se muestra — ver sección «Referencia orientativa para empezar», agregada el 2026-10-12)*, no diagnosticar insomnio a partir de este dato, no convertir el uso de pantalla en la única causa de una mala noche de sueño, no prescribir abstinencia total de pantallas como única recomendación válida, no moralizar el uso nocturno de pantallas.
**Dominio:** Conocimiento aprobado de desarrollo personal, psicoeducación y organización de vida.

> **Actualización 2026-10-12:** se agrega la sección «Referencia orientativa para empezar» por decisión del proyecto (fuente nueva: F190). No cambia el resto del contenido aprobado.
**Estado:** v1 — conocimiento general con evidencia científica incorporada, **auditado y verificado independientemente el 2026-09-11**. Cuarta hoja del octavo lote. Área Gestión digital.

> **Nota de fuentes:** F96 es una fuente ya existente en el corpus (originalmente registrada como fundamento de RAG-MEN-34) y **se reutiliza aquí sin crear un nuevo F-ID**, tal como lo indicó el borrador original. Con la reubicación de MEN-34 a esta misma Área (ver `RAG-MEN-34-TIEMPO-TOTAL-DE-PANTALLA.md`), F96 queda registrada de forma primaria/autoritativa en el Registro de Fuentes de Gestión digital (`build_registro_fuentes_mente_gestion_digital.py`), y esta hoja (MEN-38) es su segundo uso dentro de esa misma Área.

---

## 1. Alcance

Este RAG proporciona conocimiento para interpretar:

**MEN-38 — Pantalla antes de dormir**

El parámetro registra si la persona utilizó pantallas durante la hora previa al momento de dormir, y durante cuánto tiempo.

---

## 2. Pantallas antes de dormir y sueño

La investigación sobre uso de pantallas electrónicas y sueño ha encontrado asociaciones entre el uso de pantallas cerca de la hora de dormir y determinados indicadores de sueño.

Zhong et al. estudiaron el uso de pantallas electrónicas y su relación con el sueño, encontrando asociaciones entre mayor uso de pantallas antes de dormir y medidas de sueño menos favorables. *(Fuente F96 — Zhong, Masters, Donzella, Diver & Patel, 2025.)*

Estas asociaciones no permiten afirmar que toda persona que usa pantallas antes de dormir tendrá problemas de sueño, ni que el uso de pantallas sea la única causa relevante.

---

## 3. El contexto temporal importa: MEN-38 no es lo mismo que MEN-34

MEN-34 (Tiempo total de pantalla) registra el tiempo total de pantalla durante todo el día.

MEN-38 registra específicamente el uso de pantalla en la hora previa a dormir.

Ambos parámetros pueden compartir la misma fuente científica de base (F96), porque el estudio de Zhong et al. aborda tanto el tiempo total de pantalla como el uso cercano a la hora de dormir, pero:

* MEN-34 no distingue en qué momento del día ocurrió el uso;
* MEN-38 se concentra exclusivamente en la ventana previa al sueño, que es donde la literatura sobre higiene del sueño encuentra el mayor interés práctico.

Una persona puede tener un MEN-34 bajo (poco tiempo total de pantalla) y aun así usar pantallas en la hora previa a dormir, o viceversa. Son mediciones distintas y no deben fusionarse ni usarse una para inferir la otra.

---

## 4. No existe una conclusión individual automática

El sistema no debe concluir automáticamente que:

> «Usaste pantalla antes de dormir, por lo tanto vas a dormir mal».

El efecto del uso de pantallas antes de dormir puede variar según el tipo de contenido, el brillo, la actividad realizada, la sensibilidad individual y otros hábitos de sueño de la persona.

MEN-38 registra el dato conductual; la interpretación individual requiere contexto adicional.

---

## Referencia orientativa para empezar (agregado 2026-10-12)

> Decisión del proyecto (2026-10-12): para que quien no sabe por dónde empezar tenga un punto de partida, este parámetro muestra una referencia general. Es una **orientación**, no una meta obligatoria ni un requerimiento individual. Lo anterior de esta hoja sigue vigente: no se impone una cifra como regla, y lo que cuenta es el punto de partida de cada persona y la dirección en la que avanza.

**Referencia:** usar la última hora antes de dormir como tiempo tranquilo, sin pantallas brillantes (0 minutos de pantalla en esa hora).

NHLBI recomienda dedicar la hora previa a dormir a actividades tranquilas y evitar la luz artificial brillante, como la de una TV o una computadora. Sigue valiendo §4: no se afirma que toda pantalla empeore el sueño ni se moraliza el uso nocturno.

Forma de mostrarla: «Referencia general: … Es una orientación para empezar, no una meta para ti; lo que cuenta es tu punto de partida.»

**Cuándo NO se usa esta referencia.** Si el parámetro forma parte del trabajo de la persona (por ejemplo, alguien que programa de noche o trabaja frente a una pantalla) o si tiene indicaciones de un profesional (médico, fisioterapeuta, nutricionista u otro especialista), la referencia es esa indicación o su propia rutina. El sistema acompaña a sostenerla; no le propone la referencia general ni le corrige su forma de trabajar.

*(Fuente: F190 (National Heart, Lung, and Blood Institute (NHLBI/NIH)).)*

## 5. Posible relación con Cuerpo / Sueño

MEN-38 tiene un puente disponible hacia el pilar Cuerpo, específicamente hacia el área de Sueño.

Cuando exista información disponible sobre la calidad o duración del sueño de la persona, el sistema puede considerar el uso de pantalla antes de dormir como un factor contextual posible, sin asumir causalidad directa ni exclusiva.

---

## 6. Qué NO entra

No entra:

* Afirmar que toda pantalla antes de dormir empeora el sueño.
* Establecer un límite universal de minutos. *(como obligación; la referencia orientativa para empezar sí se muestra — ver sección «Referencia orientativa para empezar», agregada el 2026-10-12)*
* Diagnosticar insomnio a partir de este dato.
* Convertir el uso de pantalla en la única causa de una mala noche de sueño.
* Prescribir abstinencia total de pantallas como única recomendación válida.
* Moralizar el uso nocturno de pantallas.

---

## 7. Principio operativo

> **MEN-38 registra el uso de pantalla en la hora previa a dormir; no lo trata como causa única ni automática de mala calidad de sueño, y se distingue de MEN-34 por su ventana temporal específica.**

---

# 8. Fuentes utilizadas

## F96 — Zhong, C., Masters, M., Donzella, S. M., Diver, W. R. & Patel, A. V. (2025) *(fuente reutilizada — ver nota superior)*

**Fuente:** *Electronic Screen Use and Sleep Duration and Timing in Adults.* JAMA Network Open, 8(3), e252493. DOI: 10.1001/jamanetworkopen.2025.2493.
**Nivel:** A | **Acceso:** abierto (Gold Open Access)
**Licencia:** **CC BY** — confirmada de forma independiente vía metadata estructurada indexada (Semantic Scholar, campo `openAccessPdf.license: "CCBY"` para este DOI específico), dado que la lectura directa del aviso de licencia en las páginas del editor (jamanetwork.com) y de PMC estuvo bloqueada por verificación anti-bot durante la auditoría original (séptimo lote). JAMA Network Open publica bajo licencias mixtas (CC BY o CC BY-NC-ND según el artículo, según su listado DOAJ) — este DOI específico está confirmado como CC BY — **uso comercial compatible según la clasificación confirmada, con esta salvedad de método documentada**. Nota de transparencia heredada de la auditoría original de F96/RAG-MEN-34: confirmación vía metadata indexada de terceros, no vía lectura directa de la página del editor.
**Uso en esta hoja:** fundamento de la asociación entre uso de pantallas antes de dormir y medidas de sueño menos favorables (§2).
**Contenido confirmado:** el mismo estudio (análisis transversal dentro de la cohorte Cancer Prevention Study-3 de la American Cancer Society, 122.058 adultos) que fundamenta RAG-MEN-34, aplicado aquí específicamente a la ventana temporal previa al sueño: uso de pantallas antes de dormir asociado con horarios de acostarse más tardíos, ~50 minutos menos de sueño por semana y peor calidad de sueño autopercibida, con efectos más pronunciados en personas de cronotipo vespertino. Ninguna discrepancia respecto a la verificación original de RAG-MEN-34.
**Limitación:** estudio observacional — no permite establecer causalidad directa entre uso de pantalla antes de dormir y calidad de sueño; la hoja respeta esta limitación explícitamente en §2 y §4. Ver la hoja de RAG-MEN-34 para el detalle completo de la auditoría original de esta fuente (proceso de verificación de licencia, bloqueos de anti-bot, y confirmación vía Semantic Scholar).

---

# 9. Licencias y uso comercial

| F-ID | Fuente | Licencia | Uso comercial |
| --- | --- | --- | --- |
| **F96** *(reutilizada)* | Zhong et al. (2025) | CC BY | **Compatible** |

**La fuente de esta hoja es apta para uso comercial**, sin restricción NC/NC-SA/NC-ND.

---

# 10. Trazabilidad

Cada bloque de conocimiento queda asociado en el Registro de Fuentes a: F-ID, parámetro, tema, afirmación, fuente, tipo, acceso, nivel de verificación, uso, licencia, fecha de verificación y revisión sugerida (2 años por defecto). El `rag_id` definitivo de los chunks se asignará durante el proceso de chunking. F96 queda registrada de forma primaria en el Registro de Fuentes de Gestión digital, con doble uso documentado (RAG-MEN-34 y RAG-MEN-38).

---

## Estado de MEN-38

**F-ID:** F96 (reutilizada — sin nuevo F-ID, conforme a instrucción explícita del borrador).
**Licencia:** CC BY confirmada vía Semantic Scholar (metadata indexada), compatible con uso comercial.
**Frontera con MEN-34:** verificada y documentada explícitamente en §3.
**Auditoría independiente de Claude:** **completa.**

---

## Nota de verificación y auditoría (2026-09-11)

- **F-ID — reutilización, no nueva colisión:** F96 ya estaba registrada en el corpus (RAG-MEN-34, lote séptimo). El borrador indicó explícitamente que debía reutilizarse sin crear un nuevo F-ID; se verificó que esta instrucción es correcta — F96 no fue liberada ni reasignada, permanece como la misma fuente con la misma auditoría de licencia ya completada.
- **Contenido:** el uso de F96 en esta hoja (uso de pantalla antes de dormir) es coherente con el contenido real del estudio de Zhong et al., que efectivamente aborda tanto el tiempo total de pantalla como la ventana previa al sueño.
- **Punto de auditoría — distinción MEN-34/MEN-38:** verificado con atención específica, dado que ambas hojas comparten fuente. §3 delimita explícitamente la diferencia (tiempo total del día vs. ventana previa a dormir) y aclara que no deben fusionarse ni usarse una para inferir la otra. Esta distinción es la misma ya documentada en sentido espejo dentro de la hoja de RAG-MEN-34 (§6, "Frontera con otros parámetros de Gestión digital").
- **Punto de auditoría — no causalidad, no diagnóstico de insomnio:** verificado. §2 declara que las asociaciones "no permiten afirmar que toda persona... tendrá problemas de sueño"; §4 excluye la conclusión automática; §6 excluye diagnosticar insomnio y establecer límites universales.

---

Ver la entrada siguiente (RAG-MEN-39) para el cierre del octavo lote.

### Fuente agregada el 2026-10-12

- **F190** — National Heart, Lung, and Blood Institute (NHLBI/NIH). *Healthy Sleep Habits*. https://www.nhlbi.nih.gov/health/sleep-deprivation/healthy-sleep-habits. Nivel A — página oficial. **Dominio público** (obra del gobierno de EE. UU.). Verificado el 2026-10-12. Distinta de F20 y F29 (otras páginas del mismo sitio). Se parafrasea.

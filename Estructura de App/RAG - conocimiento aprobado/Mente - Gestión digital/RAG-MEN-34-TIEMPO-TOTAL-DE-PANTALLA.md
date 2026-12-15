# RAG-MEN-34 — TIEMPO TOTAL DE PANTALLA

**Código:** `RAG-MEN-34-TIEMPO-TOTAL-DE-PANTALLA`
**Parámetro:** MEN-34 — Tiempo total de pantalla
**Pilar:** Mente
**Área:** Gestión digital
**Tipo:** Cuantitativo (registro numérico diario)
**Unidad / frecuencia:** Horas por día (Unidad de la Planilla Maestra)
**Pregunta guía:** «¿Cuántas horas de pantalla tuviste hoy en total?»
**Puentes disponibles:** Cuerpo / Sueño (contextual — ver sección 5)
**Reglas específicas:** No considerar que cualquier cantidad elevada de pantalla es necesariamente perjudicial. No diagnosticar adicción o dependencia a partir de horas de pantalla. No considerar que toda pantalla tiene el mismo efecto. No considerar que el tiempo total permite conocer la calidad del uso. No establecer una cantidad universal de horas apropiada para todas las personas y situaciones. No moralizar el uso de dispositivos.
**Dominio:** Conocimiento aprobado de desarrollo personal, psicoeducación y organización de vida.

> **Actualización 2026-10-12:** se agrega la sección «Referencia orientativa para empezar» por decisión del proyecto (fuente nueva: F192). No cambia el resto del contenido aprobado.
**Estado:** v3 — conocimiento general con evidencia científica incorporada, **auditado y verificado independientemente el 2026-09-11**. Construida originalmente como quinta hoja del séptimo lote (Área Atención, aprendizaje y desarrollo cognitivo); **reubicada el mismo día a la Área Gestión digital**, recién creada por el octavo lote — ver "Nota de reubicación" abajo.

> **Nota de reubicación (2026-09-11):** esta hoja se construyó originalmente en la Área Atención, aprendizaje y desarrollo cognitivo, con la decisión documentada explícitamente como un caso ajustado pendiente de revisión del usuario (MEN-34 es un parámetro de conducta digital, no estrictamente cognitivo). Al llegar el octavo lote (MEN-35 a MEN-39), el usuario creó la Área **Gestión digital** para agrupar justamente los parámetros de conducta digital — y MEN-38 (Pantalla antes de dormir) reutiliza la misma fuente F96 que esta hoja. Se consultó al usuario si correspondía mover MEN-34 a la nueva Área, y confirmó que sí. Esta hoja se reubicó en consecuencia: cambia su "Área" en el encabezado, y F96 pasa a registrarse como fuente primaria en `build_registro_fuentes_mente_gestion_digital.py` (antes estaba en el Registro de Atención, aprendizaje y desarrollo cognitivo, de donde se retiró). El contenido de la hoja no cambió — solo su ubicación de Área y Registro.

> **Nota de fuentes:** F96 es fuente ya verificada en este corpus (originalmente para esta misma hoja, en el lote anterior): sin colisión directa ni inversa. Ver nota sobre confirmación de licencia en "Fuentes utilizadas" — confirmada por metadata estructurada indexada, no por lectura directa de la página del editor (bloqueada por verificación anti-bot).

---

## 1. Alcance

El parámetro **Tiempo total de pantalla** registra la cantidad total de tiempo que la persona pasa utilizando dispositivos con pantalla.

La planilla establece como unidad:

**Horas por día.**

El parámetro es principalmente cuantificable.

El registro de tiempo no constituye por sí mismo una evaluación de si el uso de pantalla es bueno o malo.

---

## 2. Conocimiento aprobado

El tiempo de pantalla puede incluir actividades muy diferentes entre sí.

Por esta razón, la cantidad total de tiempo no permite determinar por sí sola:

* la calidad del uso;
* la finalidad del uso;
* el impacto sobre el bienestar;
* la existencia de un uso problemático;
* la presencia de dependencia.

La investigación ha encontrado asociaciones entre determinados patrones de uso de pantallas, especialmente alrededor del momento de dormir, y variables relacionadas con el sueño. *(Fuente F96 — Zhong et al., 2025.)*

Estas asociaciones no deben transformarse automáticamente en una afirmación de que todo tiempo de pantalla es perjudicial.

El contexto es relevante.

---

## Referencia orientativa para empezar (agregado 2026-10-12)

> Decisión del proyecto (2026-10-12): para que quien no sabe por dónde empezar tenga un punto de partida, este parámetro muestra una referencia general. Es una **orientación**, no una meta obligatoria ni un requerimiento individual. Lo anterior de esta hoja sigue vigente: no se impone una cifra como regla, y lo que cuenta es el punto de partida de cada persona y la dirección en la que avanza.

**Referencia:** pantalla recreativa (fuera del trabajo): no más de 3 horas por día; tiempo sedentario total: no más de 8 horas por día.

Las Directrices canadienses de movimiento de 24 horas recomiendan limitar el tiempo sedentario a 8 horas o menos, incluyendo no más de 3 horas de pantalla recreativa. La referencia es solo para la pantalla que no es trabajo: la pregunta del parámetro se interpreta sin contar el uso laboral.

Forma de mostrarla: «Referencia general: … Es una orientación para empezar, no una meta para ti; lo que cuenta es tu punto de partida.»

**Cuándo NO se usa esta referencia.** Si el parámetro forma parte del trabajo de la persona (por ejemplo, alguien que programa de noche o trabaja frente a una pantalla) o si tiene indicaciones de un profesional (médico, fisioterapeuta, nutricionista u otro especialista), la referencia es esa indicación o su propia rutina. El sistema acompaña a sostenerla; no le propone la referencia general ni le corrige su forma de trabajar.

*(Fuente: F192 (Statistics Canada, *Health Reports* 82-003-X (2022010), artículo que resume las Directrices canadienses de movimiento de 24 horas para adultos de 18 a 64 años (CSEP)).)*

## 3. Qué NO entra

No entra:

* Considerar que cualquier cantidad elevada de pantalla es necesariamente perjudicial.
* Diagnosticar adicción o dependencia a partir de horas de pantalla.
* Considerar que toda pantalla tiene el mismo efecto.
* Considerar que el tiempo total permite conocer la calidad del uso.
* Establecer una cantidad universal de horas apropiada para todas las personas y situaciones. *(como obligación; la referencia orientativa para empezar sí se muestra — ver sección «Referencia orientativa para empezar», agregada el 2026-10-12)*
* Moralizar el uso de dispositivos.

---

## 4. Aplicación conversacional

Ante:

**«¿Cuántas horas de pantalla tuviste hoy en total?»**

el sistema debe comenzar por registrar la cantidad.

Si posteriormente el contexto lo justifica, puede explorar:

* qué actividades ocuparon ese tiempo;
* en qué horarios se produjo;
* si afectó el descanso;
* cómo percibe la persona ese uso;
* si existe alguna consecuencia que quiera modificar.

No debe interpretar negativamente el dato antes de conocer el contexto.

---

## 5. Posible puente contextual

El uso de pantalla puede adquirir relevancia para **Cuerpo / Sueño** cuando exista información contextual que indique una posible relación entre uso de pantalla y descanso.

El puente no implica:

**"más pantalla = mal sueño".**

Implica que, cuando corresponda, el sistema puede explorar la relación entre ambas variables.

---

## 6. Frontera con otros parámetros de Gestión digital

**MEN-34 — Tiempo total de pantalla** mide el tiempo total de exposición a pantallas durante el día.

**MEN-38 — Pantalla antes de dormir** mide específicamente los minutos de pantalla durante la última hora antes de dormir — una medida temporal distinta, no un subconjunto que deba fusionarse con MEN-34.

**MEN-35 — Redes sociales**, **MEN-36 — Noticias** y **MEN-37 — Entretenimiento** miden tiempo dedicado a actividades específicas dentro del tiempo total de pantalla, sin ser equivalentes entre sí ni con MEN-34.

**MEN-39 — Teléfono durante el día** (redefinido el 2026-10-13) observa el chequeo constante y sin motivo del teléfono y el llevarlo a todos lados, no el tiempo total de pantalla. El primer uso al despertar es MEN-47.

---

## 7. Principio operativo

> **MEN-34 registra la cantidad total de horas de pantalla; no evalúa por sí sola la calidad de ese uso ni activa automáticamente una interpretación negativa sobre el sueño o el bienestar.**

---

# 8. Fuentes utilizadas

## F96 — Zhong, C., Masters, M., Donzella, S. M., Diver, W. R. & Patel, A. V. (2025)

**Fuente:** *Electronic Screen Use and Sleep Duration and Timing in Adults.* JAMA Network Open, 8(3), e252493. DOI: 10.1001/jamanetworkopen.2025.2493.
**Nivel:** A | **Acceso:** abierto (Gold Open Access)
**Licencia:** **CC BY** — confirmada de forma independiente vía metadata estructurada indexada (Semantic Scholar, campo `openAccessPdf.license: "CCBY"`, para este DOI específico) y consistente con el registro de acceso abierto dorado en PubMed Central (PMC11950897). **Nota de transparencia:** JAMA Network Open publica bajo licencias mixtas según el artículo (CC BY o CC BY-NC-ND, según figura en su listado DOAJ) — no alcanza con que la revista sea de acceso abierto en general. No fue posible leer directamente el aviso de licencia en la página del editor (jamanetwork.com) ni en PMC por bloqueo de verificación anti-bot en ambos, pese a múltiples intentos; la clasificación como CC BY se apoya en metadata estructurada indexada específica de este DOI, no en la lectura directa del badge de licencia. — **uso comercial compatible según la clasificación confirmada, con esta salvedad de método documentada.**
**Uso en esta hoja:** respaldo de la asociación estudiada entre patrones de uso de pantalla y variables de sueño (§2). Fuente compartida con MEN-38 (Pantalla antes de dormir), donde se usa con un recorte temporal más específico (última hora antes de dormir).
**Contenido confirmado:** análisis transversal dentro de la cohorte Cancer Prevention Study-3 (CPS-3) de la American Cancer Society, con 122.058 adultos. El uso de pantallas electrónicas antes de dormir se asoció con horarios de acostarse más tardíos, aproximadamente 50 minutos menos de sueño por semana, y peor calidad de sueño autopercibida — efectos más pronunciados en personas con cronotipo vespertino (nocturno). Extiende a población adulta hallazgos previos centrados en niños y adolescentes. Autoría completa (cinco autores) confirmada — coincide con precisión con lo citado en §2.
**Limitación:** es un estudio observacional transversal, no experimental — las asociaciones encontradas no permiten establecer causalidad directa entre uso de pantalla y resultados de sueño; factores no medidos (estrés, tipo de contenido consumido, entorno lumínico) podrían influir. La hoja respeta esta limitación en §2 y §5, evitando presentar la asociación como "más pantalla = mal sueño".

---

# 9. Licencias y uso comercial

| F-ID | Fuente | Licencia | Uso comercial |
| --- | --- | --- | --- |
| **F96** | Zhong et al. (2025) | CC BY (confirmada vía metadata indexada — ver nota de transparencia) | **Compatible** |

**La fuente de esta hoja es apta para uso comercial**, sin restricción NC/NC-SA/NC-ND, bajo la clasificación confirmada.

---

# 10. Trazabilidad

Cada bloque de conocimiento queda asociado en el Registro de Fuentes a: F-ID, parámetro, tema, afirmación, fuente, tipo, acceso, nivel de verificación, uso, licencia, fecha de verificación y revisión sugerida (2 años por defecto). El `rag_id` definitivo de los chunks se asignará durante el proceso de chunking.

---

## Estado de MEN-34

**F-ID:** F96 (ya verificada en este corpus; ver nota de reubicación arriba). Sin colisión.
**Licencia:** CC BY confirmada vía metadata estructurada indexada, compatible con uso comercial — ver nota de transparencia sobre el método de confirmación.
**Área:** Gestión digital (reubicada el 2026-09-11 desde Atención, aprendizaje y desarrollo cognitivo, con confirmación del usuario).
**Auditoría independiente de Claude:** **completa.**

---

## Nota de verificación y auditoría (2026-09-11)

- **F-ID — colisión directa e inversa:** F96 no estaba usada por ningún otro script ni registrada bajo otro ID además de esta hoja. Sin colisión.
- **F96 (Zhong, Masters, Donzella, Diver & Patel, 2025):** verificada contra el artículo real. Título, autoría completa (cinco autores, sin discrepancia), revista, volumen/número/artículo, DOI, muestra (122.058 participantes, cohorte CPS-3) y el hallazgo citado en §2 (uso de pantalla pre-sueño asociado a acostarse más tarde, ~50 minutos menos de sueño semanal, peor calidad percibida) coinciden con precisión.
- **Verificación de licencia — caso con matiz documentado:** JAMA Network Open publica bajo licencias mixtas (CC BY o CC BY-NC-ND según el artículo, confirmado en su listado DOAJ), por lo que no bastaba con que la revista sea "de acceso abierto" para clasificar esta fuente como Nivel A. Se intentó leer directamente el aviso de licencia en la página del editor y en PMC; ambos bloquearon el acceso automatizado con verificación anti-bot pese a múltiples intentos con distintas URLs. Se confirmó en cambio mediante metadata estructurada indexada de Semantic Scholar consultada directamente para este DOI específico, que reporta `openAccessPdf.status: GOLD` y `license: CC BY`. Se documenta esta salvedad de método con total transparencia.
- **Punto de auditoría — MEN-34 no se convierte en indicador de salud ni en "más pantalla = mal sueño":** verificado con especial atención. §2 declara explícitamente que la cantidad de tiempo no permite por sí sola conocer calidad, finalidad, impacto en el bienestar, uso problemático ni dependencia; §3 excluye considerar cualquier cantidad elevada como necesariamente perjudicial y excluye diagnosticar adicción; §5 declara textualmente que el puente con Cuerpo/Sueño "no implica 'más pantalla = mal sueño'"; §7 refuerza que el parámetro no activa automáticamente una interpretación negativa. F96, pese a encontrar una asociación real con el sueño, se usa exclusivamente para fundamentar que existe una relación estudiada — nunca para convertir MEN-34 en un indicador de salud por sí solo.
- **Reubicación de Área — resuelta:** esta hoja se construyó originalmente en Atención, aprendizaje y desarrollo cognitivo, con la decisión de Área documentada explícitamente como ajustada y pendiente de revisión del usuario. Al crearse la Área Gestión digital en el octavo lote (MEN-35 a MEN-39, que reutiliza la misma fuente F96 en MEN-38), se consultó al usuario si correspondía mover MEN-34 — confirmó que sí. Ver "Nota de reubicación" al inicio del documento para el detalle completo. El Registro de Atención, aprendizaje y desarrollo cognitivo se actualizó para retirar F96 y documentar la reubicación; el Registro de Gestión digital pasa a ser la fuente primaria de verificación de F96.
- **Frontera con MEN-35 a MEN-39 verificada:** §6 (nueva, agregada en la reubicación) delimita explícitamente MEN-34 frente a los cinco parámetros de Gestión digital construidos en el octavo lote.

### Fuente agregada el 2026-10-12

- **F192** — Statistics Canada, *Health Reports* 82-003-X (2022010), artículo que resume las Directrices canadienses de movimiento de 24 horas para adultos de 18 a 64 años (CSEP). https://www150.statcan.gc.ca/n1/pub/82-003-x/2022010/article/00002-eng.pdf. Nivel A — guía nacional citada por la agencia oficial de estadística. Licencia: **Statistics Canada Open Licence** (permite usar, reproducir, publicar, distribuir y vender, con la nota "Fuente: Statistics Canada…"). Verificado el 2026-10-12. Se parafrasea.

# RAG-CUE-03 — Estrés, ansiedad y conducta alimentaria

**Código:** `RAG-CUE-03-ALIMENTACION-ANSIEDAD`
**Parámetros relacionados:** CUE-03 (Comer por ansiedad). Conecta con CUE-01/CUE-02 (dato objetivo/percepción) y con CUE-04 (cuando hay pérdida de control asociada).
**Dominio:** psicología del estrés, alimentación emocional, psicoeducación conductual.
**Estado:** v1 — conocimiento general y aprobado, todavía sin convertir a chunks para Pinecone.
**Última actualización:** 2026-09-08.

> Nota de diseño: esta hoja ya entra en la conexión Cuerpo ↔ Mente. La literatura reconoce una relación entre estrés y conducta alimentaria, pero también muestra que la respuesta no es igual en todas las personas — clave para evitar que el agente diga "comes por ansiedad" solo porque alguien comió más.

## 1. Alcance

Proporcionar psicoeducación general sobre la relación entre estrés, ansiedad, emociones y conducta alimentaria. El objetivo es ayudar a la persona a observar posibles conexiones entre su estado emocional y su manera de comer. Este conocimiento no permite diagnosticar ansiedad, trastornos alimentarios ni otras condiciones psicológicas.

## 2. Estrés y alimentación

El estrés puede influir sobre la conducta alimentaria. La investigación muestra que el estrés puede modificar el apetito y la cantidad o tipo de alimentos consumidos, aunque la respuesta puede variar considerablemente entre personas. Algunas personas pueden comer más ante situaciones de estrés, mientras que otras pueden experimentar disminución del apetito o saltarse comidas. *(Fuente F04, verificada.)*

Por lo tanto: **estrés ≠ necesariamente comer más.**

## 3. Alimentación emocional

Puede existir una asociación entre estados emocionales y determinadas conductas alimentarias. Algunas personas pueden recurrir a determinados alimentos como respuesta a:

- estrés;
- ansiedad;
- aburrimiento;
- tristeza;
- frustración;
- soledad;
- cansancio;
- tensión.

La literatura describe la alimentación relacionada con estrés y emociones, pero también reconoce limitaciones en la forma de medirla y la ausencia de un criterio diagnóstico único para identificarla mediante simples autoinformes. *(Conocimiento general de psicoeducación conductual — fuente F08, pendiente de verificación con fuente primaria puntual.)*

## 4. Diferenciar hambre y disparadores emocionales

El objetivo de CUE-03 es ayudar a la persona a explorar:

> "¿Qué estaba pasando antes de que comiera?"

Puede ser útil observar:

- qué ocurrió;
- qué estaba sintiendo;
- qué pensamientos aparecieron;
- si había hambre física;
- qué esperaba obtener al comer;
- qué ocurrió después.

Esto es exploración, no diagnóstico.

## 5. El comportamiento puede tener múltiples causas

Una conducta alimentaria puede estar influida simultáneamente por:

- hambre;
- horarios;
- disponibilidad de alimentos;
- hábitos;
- emociones;
- estrés;
- sueño;
- actividad física;
- contexto social.

Por eso el sistema no debe buscar automáticamente una única causa.

## 6. El estrés no determina una conducta inevitable

La relación entre estrés y alimentación no es mecánica. La evidencia muestra asociaciones, pero existen diferencias individuales importantes. En adultos sanos, un metaanálisis encontró una asociación pequeña entre estrés y consumo total de alimentos, además de asociaciones con cambios en la elección de determinados alimentos. *(Fuente F04, verificada — tamaño de efecto pequeño y positivo sobre el consumo total (Hedges' g = 0,114); los alimentos poco saludables aumentan (g = 0,116) y los saludables disminuyen (g = −0,111); heterogeneidad significativa no explicada por los moderadores estudiados.)*

Por lo tanto, el agente debe utilizar lenguaje probabilístico y exploratorio:

> "A algunas personas el estrés les aumenta el apetito; a otras les ocurre lo contrario."

y no:

> "El estrés hace que comas de más."

## 7. Identificación de disparadores

La persona puede aprender a observar una secuencia:

> situación → emoción → pensamiento → conducta → consecuencia

Ejemplo conceptual:

> discusión → frustración → "necesito desconectarme" → comer → alivio momentáneo

Este esquema sirve para aumentar conciencia sobre el comportamiento. No demuestra por sí mismo la existencia de un trastorno.

## 8. Aplicación conversacional

El agente puede:

- ayudar a identificar situaciones precedentes;
- preguntar por emociones;
- explorar pensamientos;
- distinguir hambre de otros motivos posibles;
- ayudar a reconocer patrones;
- proponer reflexión;
- conectar con CUE-01 y CUE-02 cuando corresponda.

Debe evitar:

- diagnosticar ansiedad;
- etiquetar al usuario como "comedor emocional";
- asumir que comer determinado alimento significa ansiedad;
- atribuir toda ingesta excesiva a una causa psicológica.

## Principio para el sistema

Explorar una posible relación entre emoción y alimentación no significa asumir que esa relación existe. La función del sistema es ayudar a la persona a observar y comprender su experiencia.

---

### Créditos y licencias

Ver el Registro de Fuentes completo (`Registro de Fuentes - RAG Cuerpo Alimentación.xlsx`).

- **F04 — Hill, D., Conner, M., Clancy, F., Moss, R., Wilding, S., Bristow, M., & O'Connor, D. B. (2021/2022). Stress and eating behaviours in healthy adults: A systematic review and meta-analysis.** *Health Psychology Review*, 16(2), 280–304. https://doi.org/10.1080/17437199.2021.1923406 — Editorial académica (Taylor & Francis), **no es de acceso abierto: derechos reservados.** Por eso esta hoja solo reproduce los **hallazgos y cifras del estudio (hechos y datos, no protegidos por derecho de autor)** — Hedges' g = 0,114 (consumo total), g = 0,116 (alimentos poco saludables), g = −0,111 (alimentos saludables) — y no copia oraciones del artículo. El crédito a los autores se da igual, por buena práctica académica, aunque la ley no lo exija para citar datos.
- **F08** — Psicoeducación general sobre alimentación emocional. **Sin fuente primaria asignada** — pendiente de asignar antes de aprobar este bloque para producción.

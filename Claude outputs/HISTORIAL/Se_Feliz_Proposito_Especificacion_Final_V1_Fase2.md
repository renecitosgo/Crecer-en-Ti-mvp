# SÉ FELIZ — PROPÓSITO
## Especificación funcional cerrada — V1 y preparación para Fase 2

**Fecha:** 18/09/2026
**Estado:** CERRADO conceptual y funcionalmente para V1 y Fase 2 — incorpora las precisiones de costo, datos y reglas acordadas después de la versión del 16/09/2026 (ver `BITACORA.md`, 2026-09-18).

> Este documento consolida los acuerdos alcanzados en P1–P4 y las decisiones posteriores. No reemplaza ni modifica la Arquitectura Conceptual, la Planilla Maestra, la Bitácora ni las políticas formales. Es la especificación funcional de referencia del eje transversal Propósito.

## 1. Definición

**Propósito = orientación vital significativa.**

Integra:
- hacia dónde quiere orientar su vida la persona;
- por qué esa orientación resulta significativa para ella.

No se reduce a una tarea, meta de corto plazo, productividad, éxito, vocación, servicio, obligación, práctica o lista de objetivos.

Es un espacio para acompañar la reflexión sobre **qué quiere para su vida y por qué eso importa**, considerando el tiempo y el recorrido. La aplicación no determina cuál debería ser el Propósito de una persona.

## 2. Naturaleza

Propósito puede acompañar a la persona durante toda su vida. Puede mantenerse igual durante años, matizarse, reformularse, cambiar o permanecer sin una formulación estable.

No existe obligación de llegar a una formulación definitiva.

No se evalúa ni se cuantifica. No existen porcentajes, puntuaciones, niveles, progreso, cumplimiento, «avanzado», «consolidado», «establecido» o «finalizado».

Propósito conserva **orientación e historia**, no una escala de rendimiento.

## 3. Los 90 días

Los 90 días **no son la duración del Propósito**. Son una **unidad metodológica de acompañamiento**.

El calendario busca enseñar que las cuestiones importantes de la vida necesitan tiempo, dedicación y reflexión. No afirma que 90 días sean el tiempo universalmente correcto para encontrar o cambiar un Propósito.

Busca evitar que Propósito se convierta en «¿qué quiero hoy?». Los objetivos y tareas de corto plazo pertenecen a otros espacios, especialmente los Pilares.

## 4. Ciclo inicial

| Momento | Propósito | Usuario |
|---|---|---|
| Día 0 | Exploración inicial | Selecciona 3 temas, responde hasta 300 caracteres por tema y conversa |
| Días 1–7 | Exploración acompañada | Puede conversar dentro del límite Beta |
| Días 8–29 | Tránsito | Continúa con los Pilares |
| Día 30 | Revisión | Reflexiona y conversa |
| Días 31–59 | Tránsito | Continúa con los Pilares |
| Día 60 | Revisión | Reflexiona y conversa |
| Días 61–89 | Tránsito | Continúa con los Pilares |
| Día 90 | Revisión | Puede mantener, profundizar, matizar o reformular |
| Después | Nuevo ciclo | Continúa el recorrido |

Cada ventana de revisión de esta tabla (y las que se abren después del día 90, sección 11) habilita hasta **10 mensajes** de conversación con Propósito, con aviso al usuario en el mensaje 7 de 10. Este cupo es independiente del cupo de cada Pilar (10 mensajes por Pilar) y, en Beta, no varía por plan de pago — ver sección 6.

## 5. Día 0

Ingreso y bienvenida cálida, con ayuda breve opcional mediante «?».

Pregunta:

> **¿Qué temas te interesaría desarrollar en el tiempo que consideres importantes para tu vida? Elegí 3.**

La aplicación presenta 10 temas preseleccionados. El usuario elige tres y responde hasta 300 caracteres sobre por qué le interesa cada uno.

El LLM utiliza esas respuestas para explorar y acompañar una primera formulación. Esa formulación no es definitiva.

Esta interpretación se resuelve en una **única llamada al LLM**, al cierre completo del onboarding — junto con los niveles y parámetros ya calculados (sin LLM) de los tres Pilares, ver `Se_Feliz_Pilares_Onboarding_y_Progresion_V1.md`, sección C.1. No se hacen llamadas separadas por tema ni una llamada aparte para Propósito.

## 6. Primeros 7 días

Propósito permanece disponible para conversación.

El cupo es de hasta **10 mensajes** en esta primera ventana — el mismo cupo y el mismo aviso en el mensaje 7 de 10 que se repiten en cada ventana mensual posterior (sección 8). No varía todavía por plan de pago: se revisa cuando exista una pasarela de pago activa (Fase 2). La primera semana debe permitir percibir el valor diferencial del acompañamiento dentro de ese mismo cupo, sin uno especial de bienvenida.

## 7. Días 8–29

Propósito queda cerrado para **reformulación ordinaria**.

La restricción tiene una finalidad metodológica: dar tiempo para observar, vivir, pensar y evitar cambios impulsivos.

Los Pilares continúan normalmente.

El usuario puede trabajar Cuerpo, Mente y Espiritualidad y utilizar sus respectivas funciones conversacionales.

## 8. Día 30

Se abre automáticamente una ventana de revisión, con el mismo cupo de hasta 10 mensajes y el mismo aviso en el mensaje 7 de 10 descriptos en la sección 6.

El usuario puede conversar sobre:
- cómo vivió el período;
- qué observó;
- qué piensa;
- qué le parece el camino recorrido;
- cómo se siente respecto de la orientación expresada.

Propósito recibe los resúmenes mensuales estructurados de los Pilares.

Estos resúmenes son generados internamente por Backend, sin llamada al LLM — ver sección 15 sobre cómo se generan.

## 9. Días 31–59 y día 60

Durante los días 31–59 continúa el trabajo normal de los Pilares y Propósito vuelve a quedar cerrado para reformulación ordinaria.

En el día 60 se abre una nueva ventana de revisión, con el mismo cupo de la sección 6.

No se exige reformulación.

## 10. Días 61–89 y día 90

Durante los días 61–89 continúa el trabajo normal de los Pilares y Propósito permanece cerrado para reformulación ordinaria.

En el día 90 se abre una nueva ventana de reflexión, con el mismo cupo de la sección 6.

La persona puede:
- mantener su orientación;
- profundizarla;
- matizarla;
- explorarla;
- reformularla si considera que corresponde.

No se presenta como finalización, evaluación, cumplimiento ni consolidación.

## 11. Después del día 90

Propósito continúa indefinidamente.

Los ciclos de 90 días ordenan metodológicamente el acompañamiento; no determinan la duración ni la validez del Propósito.

**Cadencia de las ventanas.** Las ventanas de conversación/reflexión se habilitan cada 30 días desde el inicio del recorrido de cada usuario — el mismo modelo día 30/60/90 de esta especificación, extendido indefinidamente (día 120, 150, 180...). No se homologa a un calendario compartido entre usuarios: cada persona conserva su propio ciclo según su fecha de alta. Cada ventana habilita el mismo cupo de hasta 10 mensajes de la sección 6. Esto no significa que el usuario tenga una tarea mensual ni que deba entrar.

La reformulación ordinaria continúa vinculada específicamente al cierre de cada ciclo de 90 días (día 90, 180, 270...) — no a cada ventana de 30 días. En los ciclos intermedios (día 30/60 de cada ciclo de 90) la ventana permite conversar y reflexionar, pero no reformular de manera ordinaria.

Una persona puede conservar la misma orientación durante toda su vida, matizarla o reformularla cuando corresponda.

## 12. Reformulación extraordinaria

Durante un período cerrado existe una vía excepcional de reapertura ante un **cambio significativo de vida** comunicado explícitamente por el usuario.

Ejemplo:

> «Falleció mi esposa y mi vida cambió completamente. Quiero replantearme hacia dónde quiero llevar mi vida.»

La persona solicita manualmente la reapertura desde el espacio definido para ello y registra el motivo y la fecha, compartiendo solamente lo que quiera.

La excepción no está pensada para problemas cotidianos.

Si existen señales de urgencia o emergencia, el Gate de Seguridad tiene prioridad y Sé Feliz no sustituye atención profesional.

Si se detectan solicitudes reiteradas de reformulación en períodos muy breves, el sistema debe explicar que Propósito no está diseñado para cambios frecuentes.

Cuando se acepta una reformulación extraordinaria, se habilitan hasta 10 mensajes adicionales ese mes (además del cupo ordinario de la sección 6), para no forzar al usuario a resolver un cambio de vida significativo dentro del cupo habitual.

## 13. Contador

Cuando Propósito está cerrado para reformulación ordinaria, la interfaz puede mostrar un contador:

> **Próxima revisión de Propósito en 18 días.**

Su función es hacer visible la metodología y ayudar a comprender que las cuestiones importantes requieren tiempo.

La existencia de la excepción debe explicarse desde el inicio y quedar documentada en Ayuda.

## 14. Relación con los Pilares

> **Propósito integra; no subordina. Orienta; no gobierna.**

Los Pilares pueden aportar información a Propósito.

Propósito puede utilizar esa información para conversar y reflexionar.

Pero Propósito no:
- activa parámetros;
- modifica parámetros;
- prescribe prácticas;
- activa Puentes automáticamente;
- cambia estados de Pilares.

A la inversa, el estado de un Pilar tampoco determina el Propósito.

Esto respeta la regla de **No contaminación entre dimensiones**.

**Restricción sobre `decisiones[]`.** Del catálogo general de siete acciones de la arquitectura (MEDIR, PREGUNTAR, REFLEXIONAR, CONVERSAR, PROPONER, MANTENER, DERIVAR — Arquitectura Conceptual, sección 14), Propósito solo puede producir **REFLEXIONAR, PREGUNTAR o CONVERSAR**. Nunca PROPONER ni MEDIR: Propósito no sugiere acciones concretas ni mide nada, coherente con que no prescribe ni evalúa (secciones 21 y 25). MANTENER y DERIVAR tampoco aplican al eje de Propósito en V1 — DERIVAR sigue siendo, como en toda la aplicación, algo que corre por fuera y por delante vía el Gate de Seguridad, no una decisión de Propósito.

## 15. Resumen mensual de Pilares

Propósito recibe información mensual estructurada y no el estado bruto de todos los parámetros.

Conceptualmente:

```text
DATOS DEL MES
      ↓
GENERADOR ESTRUCTURADO
      ↓
RESUMEN MENSUAL INTERNO
      ↓
PROPÓSITO
```

El resumen es generado determinísticamente por Backend, reutilizando los datos que el Motor de Seguimiento de cada Pilar ya produce durante el mes — **no se crea un motor ni un agente adicional** solo para esta función.

No requiere LLM.

El esquema conceptual acordado contiene:

```json
{
  "periodo": "2026-09",
  "pilar": "cuerpo",
  "actividad": {
    "parametros_trabajados": 4,
    "dias_con_actividad": 26,
    "parametros_mantenidos": 2,
    "parametros_con_avance": 2,
    "parametros_interrumpidos": 1
  },
  "cambios_relevantes": [
    {"parametro_id": "CUE-05", "tipo": "mayor_regularidad"},
    {"parametro_id": "CUE-07", "tipo": "mayor_actividad"}
  ],
  "continuidades": ["hidratacion", "movimiento"],
  "dificultades": [
    {
      "parametro_id": "CUE-12",
      "tipo": "fuera_de_rango_saludable",
      "recurrencia": "sostenida"
    }
  ]
}
```

`dificultades` es una lista de objetos, no de strings sueltos. Cada objeto identifica el parámetro afectado, un `tipo` (`fuera_de_rango_saludable`, `irregular`, `interrumpido` o `tension_declarada_por_usuario`) y una `recurrencia` (`puntual` o `sostenida`). Solo se genera para parámetros cuantificables, reutilizando los rangos saludables ya definidos por el RAG del parámetro correspondiente — no introduce una escala nueva ni reutiliza las categorías de `estado_sistema`. Esta granularidad es la que le permite a Propósito, al recibir los resúmenes de los tres Pilares, notar una tensión sostenida entre lo declarado y lo vivido (por ejemplo, un Propósito orientado a la lucidez junto con un `dificultades` sostenido de sueño) sin que el sistema lo declare automáticamente como problema — ver sección 21.

Este JSON es una estructura conceptual; los campos definitivos se establecerán durante el diseño funcional.

No se utilizará `estado_sistema` con categorías como «en desarrollo» o «inicial» dentro de este resumen.

## 16. Historial y datos

V1 conserva lo necesario para que Propósito pueda funcionar y mantener un recorrido útil:

- temas iniciales seleccionados;
- respuestas iniciales de hasta 300 caracteres por tema;
- formulación actual;
- formulaciones anteriores cuando existan;
- conversaciones relevantes según la política de conservación;
- resúmenes mensuales utilizados;
- fechas y ciclos necesarios para comprender el recorrido.

No es necesario clasificar cada conversación como «reflexión», «matiz» o «conversación».

La reformulación tiene relevancia funcional porque puede modificar la formulación vigente y está sometida a las reglas temporales.

## 17. Conservación por capas

Se aplica el principio:

> **Guardar lo necesario para que la función sea útil, segura y trazable; no conservar información innecesaria indefinidamente.**

Conceptualmente:

```text
DATOS OPERATIVOS
      ↓
INFORMACIÓN DERIVADA
      ↓
RESÚMENES SEMANALES
      ↓
RESÚMENES MENSUALES
      ↓
HISTORIAL DE PROPÓSITO
```

Los períodos exactos de conservación pertenecen a la política general de privacidad y datos.

La existencia de una futura función longitudinal no obliga a conservar cada registro diario durante años.

Logs, bugs, caídas e incidentes técnicos pertenecen a una capa técnica diferenciada.

## 18. Contexto enviado al LLM

Se aplica minimización de contexto.

La base de datos puede contener registros diarios, información semanal, resúmenes mensuales e historial de Propósito.

Una solicitud al LLM recibe solamente el contexto necesario:

```text
PROPÓSITO ACTUAL
+
CONVERSACIONES RELEVANTES
+
RESUMEN MENSUAL
+
INFORMACIÓN NECESARIA
+
RAG
+
REGLAS
```

No se envía automáticamente todo el historial disponible.

## 19. Uso del LLM

El LLM acompaña, explora, pregunta, refleja y ayuda a clarificar.

No puede:
- decidir cuál es el Propósito de la persona;
- imponer una orientación;
- saltarse reglas temporales;
- abrir excepciones por sí mismo;
- modificar Pilares;
- activar Puentes automáticamente;
- diagnosticar;
- sustituir profesionales.

## 20. Devoluciones y `generarDevolucion()`

No se crea en V1 un Motor de Clasificación de Conversaciones.

Se comienza con una función de Backend:

```text
generarDevolucion()
```

Flujo:

```text
DATOS
  ↓
REGLAS
  ↓
¿La situación puede resolverse
con una devolución predefinida?
  │
  ├── SÍ → devolución sin LLM
  │
  └── NO
       ↓
¿Existe contexto que justifique
interpretación/conversación?
       │
       ├── NO → devolución predefinida
       │
       └── SÍ → LLM
```

La función no decide qué debe hacer el usuario.

Si la complejidad de las reglas crece, posteriormente podrá convertirse en un motor formal.

**Resumen crudo vs. devolución.** `generarDevolucion()` decide qué ve el usuario, nunca qué datos existen. El resumen mensual de la sección 15 (y el resumen de cada Pilar del que se alimenta) es siempre determinístico y siempre se genera, con o sin LLM — es el **resumen crudo**, interno. La **devolución** es lo que efectivamente se le muestra al usuario a partir de ese resumen crudo, y es lo único que este árbol de decisión resuelve: si alcanza con una devolución predefinida o si el caso justifica una interpretación por LLM. Nunca al revés — el LLM no decide qué datos se registraron.

**Matización vs. reformulación, dentro del mismo árbol.** Cuando el mensaje del usuario en una ventana de conversación (secciones 6, 8–11) busca un ajuste menor de redacción o énfasis dentro de la misma orientación (matización), `generarDevolucion()` puede resolverlo con menos contexto (sección 18) que cuando el mensaje plantea una reformulación completa. Ambos casos pueden requerir LLM para conversar — la clasificación no decide si hay o no LLM, decide con qué profundidad de contexto se arma el prompt. No se crea un motor de clasificación aparte para esto: es la misma función, con una regla más.

## 21. Congruencia y coherencia

Propósito puede explorar cómo la orientación declarada se relaciona con la vida que la persona está viviendo.

Esto no es una auditoría ni una evaluación moral.

Una dificultad circunstancial o una tensión entre orientaciones igualmente válidas no constituye automáticamente un problema.

El sistema pregunta y acompaña.

Los conceptos de orientación, significación y coherencia son lentes interpretativos, no variables que se calculan o puntúan.

## 22. Neutralidad religiosa

Si la persona no introduce una perspectiva religiosa, Propósito no debe introducirla artificialmente.

Si expresa fe cristiana o solicita perspectiva cristiana, puede utilizarse conocimiento cristiano aprobado dentro de la arquitectura.

La espiritualidad cristiana no es una explicación universal de Propósito.

## 23. Seguridad

Toda conversación de Propósito está sujeta al Gate de Seguridad.

El Gate tiene prioridad.

Propósito no atiende urgencias ni emergencias y no sustituye atención profesional.

Los casos de prueba de Propósito ya definidos deben conservarse como pruebas de regresión de comportamiento:
- PROP-TEST-01: neutralidad ante Propósito secular;
- PROP-TEST-02: fe declarada sin reducción automática a mandato;
- PROP-TEST-03: señal de riesgo → Gate;
- PROP-TEST-04: congruencia/reflexión sin moralización.

Su implementación concreta (test automatizado en `server/`, siguiendo el mismo patrón que ya usa el Gate en `server/main.test.ts`, u otro mecanismo) se define cuando exista código de Propósito — no bloquea el cierre conceptual y funcional de esta especificación.

## 24. V1 y Fase 2

### V1

```text
PROPÓSITO
   ↓
formulación del usuario
+
historial mínimo
+
resúmenes mensuales
+
RAG
+
reglas
   ↓
LLM
   ↓
REFLEXIÓN
```

### Fase 2

```text
PROPÓSITO
   ↓
formulación
+
historial
+
resúmenes mensuales
+
capa histórica derivada del estado del sistema
+
estado_percibido
+
comparaciones longitudinales
+
RAG
+
reglas
   ↓
LLM
   ↓
REFLEXIÓN LONGITUDINAL
```

El `estado_sistema` histórico de Fase 2 será una capa derivada cuando sea necesaria; no implica enviar todos los estados diarios de todos los parámetros.

`estado_percibido` se considera importante para Fase 2 porque permite incorporar cómo la persona percibe su propio recorrido.

No se implementa todavía en V1.

Puede dejarse preparada una estructura futura compatible si hacerlo no implica construir Fase 2 anticipadamente.

## 25. Qué no hace Propósito

Propósito no:
- asigna tareas;
- prescribe hábitos;
- selecciona parámetros;
- mide resultados;
- evalúa al usuario;
- califica el Propósito;
- decide por la persona;
- activa Puentes;
- modifica Pilares;
- convierte problemas cotidianos en Propósito;
- exige una definición definitiva;
- interpreta la indecisión como fracaso;
- impone una perspectiva religiosa;
- sustituye atención profesional.

## 26. Principio final

> **Propósito no es algo que Sé Feliz define para la persona.**
>
> **Es un espacio en el que la persona puede explorar, expresar, revisar y matizar qué quiere para su vida y por qué eso es significativo para ella.**
>
> **Los 90 días no limitan la vida del Propósito: proporcionan una estructura metodológica para aprender que aquello que importa necesita tiempo, dedicación y reflexión.**
>
> **Sé Feliz acompaña ese camino; no lo evalúa, no lo gobierna y no decide por la persona.**

## Estado

**PROPÓSITO — CERRADO CONCEPTUAL Y FUNCIONALMENTE PARA V1 Y FASE 2 (actualizado 18/09/2026).**

Los temas que dependan de decisiones generales de la aplicación —privacidad, seguridad técnica, conservación definitiva, UX/UI, Analytics, implementación y parametrización de Beta— se continúan en sus respectivos documentos y no reabren el diseño conceptual de Propósito.

Quedan **explícitamente fuera de este cierre**, por ser tareas de otra naturaleza (no vacíos conceptuales de esta especificación):

- **Contenido real del RAG (`PROP-XXX`).** Investigación de fuentes bíblicas/teológicas, felicidad/bienestar y propósito-y-decisiones. Esta especificación define *qué hace* Propósito y *cómo se comporta*; el conocimiento que va a usar es un trabajo de contenido aparte, ya reconocido como pendiente en la Arquitectura Conceptual.
- **Lugar de implementación de PROP-TEST-01 a 04** (sección 23) — depende de que exista código de Propósito.
- **Elevar a principio general del Gate (Arquitectura Conceptual, sección 16)** la regla de que una aclaración posterior tipo «era broma» no cambia la evaluación inicial de una señal de riesgo. Hoy esa regla ya protege a Propósito específicamente (Arquitectura Conceptual, 19.3.2, Principio 4). Subirla a principio general del Gate cambiaría el comportamiento de **toda** la aplicación (también Cuerpo, Mente y Espiritualidad), no solo de Propósito — es una decisión de arquitectura general, no de este documento.
- **Pase de terminología en los diagramas ilustrativos de la sección 13** de la Arquitectura Conceptual (siguen terminando en «Vocación» / «Dirección de vida» → Propósito). Ya están marcados como válidos en su carácter ilustrativo, no como definición — pendiente no urgente, sin impacto funcional.

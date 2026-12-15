# Plan de Lanzamiento del MVP — Crecer en Ti (90 días)

Este documento es la hoja de ruta ejecutable para llegar a un MVP validable con usuarios reales. Se apoya en tres documentos que ya existen y no repite su contenido: `Arquitectura de app Crecer en Ti.md` (qué existe y cómo funciona hoy), la skill `se-feliz-codigo-seguro` (checklist de cómo construir con seguridad), y `BITACORA.md` (el historial). Este documento responde una pregunta distinta a los tres: **¿qué falta hacer, en qué orden, y cómo sabemos si funcionó?**

Nace de una hoja de análisis que armaste con ChatGPT — el enfoque general es bueno y se mantiene casi intacto (la lógica de "no construir para escala prematura" es exactamente la misma que ya veníamos aplicando). Lo que cambié: ajusté el motor de IA a lo que realmente está construido (OpenAI, no Anthropic — ya lo decidimos), separé el Gate de Contención como su propio componente de máxima prioridad en vez de diluirlo dentro del checklist genérico del LLM, integré lo que ya confirmamos sobre Base44 (RLS, rate limiting, autenticación), y agregué una sección que el documento original no tenía: qué hacemos nosotros y qué delegamos, en criterio general y aplicado a este proyecto.

---

## 1. El objetivo, sin adornos

> ¿Podemos acompañar a una persona durante 90 días con hábitos de Cuerpo, Mente y Espíritu, con acompañamiento espiritual cristiano, usando IA de forma responsable, y con eso decidir si vale la pena construir la V1?

No es el objetivo construir la arquitectura definitiva. Es demostrar que una versión chica y bien hecha sirve, y aprender qué falta antes de invertir en escalarla.

### No construir para (todavía)

Miles de usuarios simultáneos, múltiples países, múltiples proveedores de IA, infraestructura propia, colas de procesamiento, monetización avanzada, un panel de administración completo.

### Sí construir para

Pocos usuarios reales, la experiencia completa de 90 días sin cortes, respuestas de IA consistentes y seguras, RAG confiable, los datos de cada persona protegidos y separados de los de las demás, y suficiente medición para saber qué funcionó.

---

## 2. Quién hace qué: nosotros, Base44, o un tercero

Esta es la pregunta que hiciste y que el documento original no contesta directamente. El criterio general, no solo para este proyecto: **una plataforma como Base44 resuelve infraestructura genérica y repetible (lo mismo que necesitaría cualquier app); nunca va a resolver por vos la lógica específica de tu producto, ni las decisiones de cómo se protegen los datos particulares que vos decidís guardar.** Que exista la herramienta no significa que venga configurada para tu caso — casi todo lo de la columna del medio requiere que alguien (nosotros) lo actalice explícitamente.

| Área | Lo resuelve la plataforma (Base44) | Lo tenemos que decidir/configurar nosotros | Un tercero especializado |
|---|---|---|---|
| Login, logout, recuperación de contraseña | Sí, nativo | — | — |
| Dónde vive el token de sesión | Base44 decide (hoy: `localStorage`) | Aceptar el riesgo o evaluar auth propio más adelante | — |
| HTTPS, cifrado en tránsito/reposo, certificaciones | Sí, nativo | — | — |
| Separación de datos entre usuarios (aislamiento) | Da la *capacidad* (Row Level Security) | Activarla por entidad, diseñar el modelo de datos pensando en esto desde el día uno | — |
| Rate limiting general | Sí, por defecto en endpoints públicos | Confirmar si cubre Backend Functions propias; definir límites por usuario si hace falta | — |
| Relación entre APIs (Gate de Contención → cita exacta / flujo temático, manejo de errores de OpenAI/Pinecone) | No — esto es lógica de negocio nuestra | Sí, es lo que ya está en `main.ts` | — |
| Prevención de "entrecruzamiento" de datos entre módulos (que el conocimiento bíblico de Pinecone no se confunda con datos de personas) | No directamente | Sí — es una decisión de diseño (Pinecone = solo conocimiento, nunca datos de usuario) | — |
| Contenido teológico/pastoral (la "Constitución" del acompañante espiritual) | No | Sí, la definición y el tono | Recomendable que alguien con formación pastoral/teológica lo revise antes de publicarlo |
| Analítica de comportamiento (qué hacen los usuarios) | No incluido nativamente | Elegir la herramienta y qué medir | PostHog u otra (ver sección 6) |
| Hackeos / pentesting | Base44 hace pentesting de su propia plataforma | Nuestra superficie propia (cómo armamos las reglas de acceso, qué exponemos) sigue siendo responsabilidad nuestra | Un pentest externo tiene sentido recién cerca del lanzamiento público, no en el MVP |
| Emails transaccionales (confirmación, recuperación) | Base44 probablemente ya lo cubre para su propio login | Confirmar si hace falta algo aparte | Resend, solo si Base44 no alcanza |
| Notificaciones push/recordatorios | No | Decidir si hace falta, después de ver el comportamiento real de los primeros usuarios | OneSignal, solo si el MVP muestra que se necesita |
| Cobros | No | Decidir si el MVP cobra o no | Stripe, solo si se cobra |

La regla corta: si es algo que cualquier app necesitaría igual (login, HTTPS, cifrado), probablemente ya está resuelto por la plataforma y solo hay que confirmarlo. Si es algo específico de cómo pensamos el producto (qué datos separamos, cómo se comporta el acompañante espiritual, cómo fallan las llamadas a OpenAI), es nuestro, no hay plataforma que lo piense por nosotros.

---

## 3. Arquitectura mínima del MVP (ajustada a lo real)

```
                          USUARIO
                             │
                             ▼
                     ┌───────────────┐
                     │    BASE44     │
                     │ UI · Auth ·   │
                     │ Backend · DB  │
                     └───────┬───────┘
                             │
                             ▼
                 ┌───────────────────────┐
                 │  BACKEND FUNCTION      │   ← esto es lo que hoy es
                 │  (server/main.ts)      │      server/main.ts, corriendo
                 │                        │      local; se porta acá
                 │  1. Gate de Contención │   ← siempre primero
                 │  2. Cita exacta        │
                 │  3. Flujo temático     │
                 └───────┬───────────┬───┘
                         │           │
                         ▼           ▼
                 ┌───────────┐  ┌───────────┐
                 │  OPENAI   │  │ PINECONE  │
                 │ LLM +     │  │ RAG:      │
                 │ embeddings│  │ solo      │
                 │           │  │ conocimiento,
                 │           │  │ NUNCA datos
                 │           │  │ de usuario │
                 └───────────┘  └───────────┘

                     ┌───────────────┐
                     │   ANALYTICS   │   ← a confirmar
                     │  (PostHog?)   │
                     └───────────────┘
```

Diferencia clave con el diagrama original: ahí "Anthropic/Claude" aparecía como un paso intermedio entre Base44 y Pinecone. En la realidad ya construida, la Backend Function es la que orquesta todo — llama a OpenAI y a Pinecone según el paso del flujo, no es una cadena lineal. Y Pinecone nunca guarda nada de un usuario: solo el conocimiento bíblico. Esa separación (sección 7 del documento original, "Memoria del usuario") ya es una decisión tomada y construida, no algo por confirmar.

---

## 4. Checklist por componente

Formato: ✅ ya resuelto y verificado · 🔲 pendiente · ❓ a confirmar con Base44/con vos.

### A. Gate de Contención (máxima prioridad — no se diluye en el checklist del LLM)

- ✅ Corre siempre primero, antes de cualquier otra lógica (con test que lo prueba).
- ✅ Ante falla técnica de OpenAI, se degrada hacia Contención, nunca hacia "no hay riesgo".
- ✅ El registro interno nunca guarda el contenido del mensaje, solo metadata.
- 🔲 Definir qué pasa DESPUÉS de mostrar Contención (¿la conversación sigue normal? ¿hay seguimiento?) — pendiente de decisión de producto, ya anotado en `arquitectura.md` sección 16.1.
- 🔲 Probar los patrones directos y el prompt de clasificación en mensajes reales de los primeros usuarios (hoy solo están probados en español, con casos de prueba escritos a mano).

### B. Base44 (UI, Auth, Backend, DB)

- 🔲 Confirmar que Base44 sostiene toda la experiencia (registro, login, perfil, progreso, hábitos) sin infraestructura adicional — el criterio del documento original sigue siendo el correcto: si empieza a limitar, se documenta el problema, no se migra de entrada.
- 🔲 Activar Row Level Security por entidad para cada dato de usuario (confirmado que existe, hay que configurarlo — no viene solo).
- 🔲 Portar `server/main.ts` a una Backend Function, agregando el chequeo explícito de `base44.auth.me()` (confirmado que Base44 no lo hace solo).
- ❓ Confirmar con Base44 si el rate limiting por defecto cubre Backend Functions propias o solo las entidades CRUD automáticas.

### C. OpenAI (motor conversacional)

- ✅ API funcionando, con manejo de errores en las 7 llamadas que no lo tenían.
- ✅ No inventa citas bíblicas (el motor de cita exacta busca el texto literal en Pinecone, no se lo pide al LLM).
- 🔲 Definir el tono y las reglas del acompañante espiritual (ver sección 5 — no existe ese material todavía).
- 🔲 Verificar en la práctica: no da consejos médicos indebidos, reconoce cuándo derivar, no reemplaza a un profesional o a una iglesia real. Esto se prueba con casos reales, no solo se declara.
- 🔲 Fijar la versión exacta del SDK (`npm:openai@^4` es un rango flotante, ya causó un problema de tipos).

### D. Pinecone / RAG

- ✅ Corpus bíblico completo cargado y verificado (AT + NT, sin huérfanos).
- ✅ Búsqueda semántica funcionando para el flujo temático.
- 🔲 Confirmar que solo se usa como base de conocimiento, nunca como lugar donde termina guardándose algo de un usuario — es una regla de diseño, vale la pena revisarla cada vez que se agregue un campo nuevo al índice.

### E. Analítica

- ❓ Elegir una sola herramienta (PostHog es razonable como recomendación, no hay nada específico de este proyecto que lo descarte) y no instalar dos en paralelo.
- 🔲 Definir el mínimo de eventos que hacen falta para responder las preguntas de la sección 7 más abajo — no medir por medir.

### F. Seguridad (lo obligatorio para el MVP, ni más ni menos)

- ✅ HTTPS, cifrado, certificaciones: a cargo de Base44.
- ✅ API keys fuera del código, nunca en el frontend.
- ✅ Manejo de errores sin exponer stack traces al usuario.
- 🔲 Política de privacidad, términos de uso, consentimientos — esto es contenido/legal, no código (ver `legales.txt`, la estructura societaria sigue en revisión).
- 🔲 Minimización de datos: definir explícitamente qué se guarda del usuario y qué no, antes de empezar a guardar cualquier cosa.
- ❓ Decidir qué hacer con la tensión del token en `localStorage` (aceptar el riesgo con buena prevención de XSS, o evaluar auth propio) — no urgente, no hay usuarios reales todavía.

---

## 5. El componente que falta crear (no es código)

> **Actualización (21/10/2026): resuelto.** El acompañante de Espiritualidad es **Lucas**, asistente de IA. **Albert** acompaña **Mi camino** (Propósito); Edu acompaña Cuerpo y Jorge, Mente. Los cuatro se presentan siempre como IA. La constitución común y las fichas de cada asistente se aprobaron el 20/10/2026: `Carpeta de René/.../Sobre Asistentes/Crecer_en_Ti_Asistentes_Constitucion_V1.md`. Sigue pendiente la revisión pastoral de la ficha de Lucas (René elige quiénes). El texto de abajo queda como registro de cómo se planteó.

El documento original asume que ya existe una "Constitución Pastoral" y un personaje llamado "Pastor Albert". Confirmaste que no existe — el nombre va a cambiar, y la idea es un acompañante espiritual digital que guíe las conversaciones de la dimensión Espiritualidad, no necesariamente representarse como un pastor con nombre propio.

Esto es un entregable de producto/contenido, no de ingeniería, y conviene tratarlo así en el plan:

- Definir el tono, los límites (qué no hace: no reemplaza a un pastor real, no da consejo médico, deriva cuando corresponde — esto ya está en el checklist de la sección C) y el nombre/identidad del acompañante.
- Dado que es contenido con peso teológico y pastoral real, vale la pena que alguien con esa formación lo revise antes de que hable con usuarios reales — no es algo para que se decida solo entre código y prompt.
- Una vez que exista un borrador, se traduce a instrucciones concretas para el LLM (el equivalente al prompt de sistema que ya existe en `generarRespuestaTematica`, pero más desarrollado).

---

## 6. Las preguntas a responder al terminar los 90 días

1. ¿Base44 sostuvo la aplicación sin necesidad de infraestructura propia?
2. ¿La separación de datos entre usuarios (RLS) funcionó en la práctica, no solo en la documentación?
3. ¿El acompañante espiritual sonó genuino y no como un chatbot genérico?
4. ¿Pinecone devolvió el pasaje correcto cuando hacía falta?
5. ¿El Gate de Contención se activó cuando debía, y no se activó de más (falsos positivos que rompen la confianza)?
6. ¿Se conservó el progreso del usuario de forma confiable durante los 90 días?
7. ¿Las métricas alcanzaron para saber qué usan y qué abandonan?
8. ¿Detectamos algún comportamiento riesgoso de la IA que no habíamos anticipado?
9. ¿La seguridad fue suficiente para una prueba controlada con pocos usuarios reales?
10. ¿Qué componente hay que reemplazar o mejorar antes de pensar en una V1?

## 7. Semáforo de decisión

- 🟢 **Verde** — la arquitectura funciona, hay señales de retención, el acompañante aporta valor real → construir V1.
- 🟡 **Amarillo** — el concepto funciona pero hay problemas técnicos puntuales (Base44 limita algo, el RAG necesita ajuste, faltan métricas) → corregir el MVP antes de invertir en V1, no escalar todavía.
- 🔴 **Rojo** — la tecnología funciona pero nadie encuentra valor real → no escalar infraestructura, revisar el producto, no el código.

## 8. La regla de oro antes de sumar cualquier tecnología nueva

Antes de agregar algo que no está en este plan, tres preguntas: ¿hay un problema real que esto resuelve hoy? ¿se puede resolver más simple? ¿si no lo agregamos ahora, esto impide validar el MVP? Si la respuesta a la tercera es no, no se agrega todavía. Es el mismo criterio que ya rige la Parte 2 de la skill `se-feliz-codigo-seguro` — esto es la misma idea aplicada a la elección de herramientas, no solo a decisiones de seguridad.

## 9. Próximos pasos concretos, en orden

> **Actualización 18/10/2026:** esta lista queda reemplazada por `Camino a la Beta.md` (en esta misma carpeta), que ordena todo el trabajo hasta la Beta por líneas y etapas, con dueño y casillas para tildar. Se deja abajo como registro.

1. Confirmar la cuenta de Base44 y correr el checklist de la sección B.
2. Portar `server/main.ts` a una Backend Function, con el chequeo de autenticación agregado.
3. Activar RLS en las entidades que vayan a guardar datos de usuario, desde el primer diseño de esas entidades — no después.
4. Armar un primer borrador del acompañante espiritual (sección 5) — puede avanzar en paralelo a lo técnico.
5. Elegir la herramienta de analítica y los eventos mínimos.
6. Pasar el checklist de seguridad obligatoria (sección F) y la política de privacidad/términos.
7. Reclutar un grupo chico de usuarios reales.
8. Correr los 90 días, mirando las métricas y el comportamiento del Gate de Contención de cerca.
9. Responder las 10 preguntas de la sección 6 y aplicar el semáforo de la sección 7.

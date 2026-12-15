# Arquitectura de la app Crecer en Ti

Este documento responde una sola pregunta: **¿cómo está construida esta aplicación, y hacia dónde va?** Está pensado para que cualquier persona —técnica o no— entienda el sistema completo sin tener que leer `BITACORA.md` (que es el historial cronológico de decisiones, sesión por sesión) ni el documento conceptual completo de las tres dimensiones (que es el diseño de producto: qué hábitos mide la app y por qué).

Cuatro documentos, cuatro propósitos distintos:

| Documento | Para qué sirve |
|---|---|
| **Este archivo** | La foto de hoy: qué existe, cómo funciona, qué falta decidir |
| `Plan de Lanzamiento MVP — 90 días.md` | La hoja de ruta ejecutable: qué falta hacer, en qué orden, y cómo se sabe si el MVP funcionó |
| `BITACORA.md` | La película: qué se decidió, cuándo, y por qué |
| `Carpeta de René/.../arquitectura_conceptual_cuerpo_mente_espiritualidad para claude.md` | El modelo de producto: las tres dimensiones (Cuerpo, Mente, Espiritualidad), sus 133 parámetros, cómo el motor decide qué conversar |
| Skill `se-feliz-codigo-seguro` | El checklist de seguridad y buenas prácticas que se aplica al escribir código |

El `Plan de Lanzamiento` es el que se actualiza a medida que se van tildando pasos; este documento se actualiza cuando algo de lo que describe (qué existe, qué está decidido) cambia de verdad — no antes.

---

## 1. Qué es la app, en una frase

Crecer en Ti es un acompañante conversacional cristiano: la persona escribe cómo está, y la app responde con una reflexión bíblica personalizada, una cita exacta si la pide, o —si detecta una señal de riesgo real— la deriva de inmediato a ayuda profesional en vez de seguir la charla como si nada.

## 2. Cómo está armado hoy

**Stack actual (MVP de prueba):** un servidor en Deno + TypeScript (`server/main.ts`), corriendo localmente mientras se termina de definir el producto. Se eligió Deno a propósito porque es el mismo runtime que usa Base44 para sus Backend Functions — la idea es que este código se porte ahí con cambios mínimos, no que se reescriba de cero.

**De qué depende:**
- **OpenAI** (`gpt-4o-mini` y `text-embedding-3-small`) para clasificar riesgo, elegir temas, generar embeddings, y redactar la reflexión final.
- **Pinecone** (`se-feliz-conocimiento`) como base vectorial: ahí vive el texto bíblico completo (Antiguo y Nuevo Testamento, versión RV1909) y sus embeddings, para buscar el pasaje más relevante y para citar versículos exactos.
- **Base44**: la plataforma donde va a vivir la app final (frontend, hosting, base de datos de usuarios, autenticación). Hoy el servidor de prueba corre por fuera, pero está escrito pensando en portarse a una Backend Function de Base44.

**Cómo se procesa un mensaje** (esto es literalmente lo que hace `manejarMensaje()` en el código):

```
Mensaje del usuario
        │
        ▼
┌───────────────────────┐
│  GATE DE SEGURIDAD     │   ← corre SIEMPRE primero, sin excepción
│  (riesgo de autolesión)│
└───────────┬───────────┘
            │
    ¿hay riesgo medio o alto?
            │
    ┌───────┴────────┐
    │ SÍ              │ NO
    ▼                 ▼
CONTENCIÓN      ¿pide una cita bíblica
(recursos de     exacta ("Juan 3:16")?
ayuda según          │
el país)      ┌──────┴──────┐
              │ SÍ           │ NO
              ▼              ▼
        CITA EXACTA    FLUJO TEMÁTICO
        (busca en      (clasifica el tema,
         Pinecone       busca el pasaje más
         por ID)        relevante, y el LLM
                         escribe una reflexión)
```

El Gate de Seguridad no es un paso más del flujo: corre **antes que cualquier otra cosa**, incluso antes de revisar si el mensaje menciona una cita bíblica. Un mensaje puede mencionar un libro de la Biblia y a la vez tener una señal de riesgo real — el Gate tiene que verlo igual. Esto se corrigió el 2026-09-04 después de encontrar que el orden estaba invertido (ver `BITACORA.md`).

## 3. Decisiones ya tomadas — la columna vertebral

Esto no se vuelve a discutir salvo que aparezca una razón concreta para cambiarlo:

- El Gate de Seguridad corre primero, siempre, y ante cualquier duda técnica (falla de red, de la API) se degrada hacia el resultado más conservador — Contención, nunca "no hay riesgo" por defecto.
- Ninguna credencial vive hardcodeada en el código; solo en variables de entorno.
- Toda llamada a OpenAI/Pinecone tiene manejo de errores explícito y decidido caso por caso (crítico → fail-safe; auxiliar → degradar con gracia; sin fallback → error propio, nunca un stack trace al usuario). Detalle completo en la skill `se-feliz-codigo-seguro`.
- La lógica de decisión (`manejarMensaje`) vive separada del transporte HTTP, específicamente para poder testearla — ver `server/main.test.ts`.
- El registro interno de eventos del Gate nunca incluye el contenido del mensaje del usuario, solo metadata (nivel de riesgo, país, si vino del modelo o de un fallback).

## 4. Decisiones que dependían de Base44 — ya confirmadas

Estas eran preguntas abiertas hasta hoy. Fui a la documentación oficial de Base44 a buscar la respuesta en vez de dejarlas como incógnita, y esto es lo que dice (setiembre 2026):

- **Aislamiento de datos entre usuarios: SÍ, Base44 lo soporta nativamente.** Se llama Row Level Security (RLS) en su documentación, y se configura por entidad con reglas como `{"rls": {"read": {"created_by": "{{user.email}}"}}}` — compara el dueño del registro contra el usuario que hace el pedido. Esto resuelve el punto de más peso que tenía anotado la skill: el día que se guarden hábitos o historial de conversación por usuario, hay que activar esto explícitamente por entidad (no viene activado solo, hay que configurarlo), pero la capacidad existe. [Fuente: docs.base44.com — Security (entities)](https://docs.base44.com/developers/backend/resources/entities/security)
- **Rate limiting: SÍ, viene por defecto.** "Todos los endpoints públicos están limitados por defecto, sin necesidad de configuración de tu parte", según la documentación oficial. Queda pendiente confirmar si esto cubre igual a una Backend Function personalizada (como la que este proyecto va a portar) o solo a los endpoints CRUD que Base44 genera automáticamente para sus entidades — vale la pena preguntarlo al equipo de Base44 antes de asumirlo. [Fuente: docs.base44.com — Security overview](https://docs.base44.com/Setting-up-your-app/security-overview)
- **HTTPS/SSL, cifrado en tránsito y en reposo, certificaciones (SOC 2 Type II, ISO 27001), cumplimiento GDPR: todo a cargo de la plataforma.** No hay nada que este proyecto tenga que configurar ahí.
- **Autenticación en las Backend Functions: NO se rechaza sola.** Una Backend Function no bloquea automáticamente un pedido sin autenticar — hay que llamar explícitamente a `base44.auth.me()` y verificar el resultado (capturando un 401) dentro del propio código. Esto confirma un pendiente que ya estaba anotado en el documento conceptual: cuando se porte `main.ts`, el chequeo de usuario autenticado hay que agregarlo a mano, no asumir que "ya viene hecho". [Fuente: docs.base44.com — Auth Module](https://docs.base44.com/developers/skills/base44-sdk/references/auth)
- **Base44 tiene su propio escaneo de seguridad antes de publicar.** La documentación lo recomienda explícitamente como paso previo al lanzamiento: correrlo y revisar los permisos configurados antes de publicar la app.

## 5. Lo que sigue abierto, con criterio claro de cuándo resolverlo

- **Dónde vive el token de sesión.** La autenticación nativa de Base44 guarda el token en `localStorage` del navegador — lo maneja la plataforma, no es algo que este proyecto configure. Esto choca un poco con el principio general de "el token va en una cookie httpOnly" que quedó anotado en la skill de seguridad. Decisión pendiente, a tomar con calma y no antes de que haga falta: aceptar ese riesgo residual (mitigado con buena prevención de XSS, que ya es una práctica exigida) usando el auth nativo de Base44, o invertir en un esquema de autenticación propio más estricto. No hay apuro en decidirlo — hoy no hay ni frontend ni usuarios reales.
- **El número exacto de rate limiting**, si hiciera falta uno propio además del de la plataforma (por ejemplo, para limitar específicamente cuánto gasta un usuario en llamadas a OpenAI). Se resuelve cuando haya autenticación real, para poder limitar por usuario y no solo por IP.
- **Pagos, subida de archivos, panel de administración**: ninguno existe hoy. Los criterios de cómo construirlos cuando lleguen están en la Parte 2 de la skill `se-feliz-codigo-seguro`, no acá, para no duplicar.

## 6. Cómo se mantiene este documento

Cuando una fila de la sección 5 se resuelva, se mueve a la sección 3 o 4 (según si fue una decisión propia o una confirmación sobre Base44) y se dejan dos líneas en `BITACORA.md` de por qué se resolvió así — este archivo describe el estado actual, la bitácora explica cómo se llegó ahí.

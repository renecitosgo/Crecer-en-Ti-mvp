# Camino a la Beta — Crecer en Ti

**Creado:** 18/10/2026 · **Actualizado:** 12/12/2026 · **Estado:** EN CURSO

Hoja de trabajo para llegar a la Beta: qué falta, en qué orden y quién lo hace. **A partir de ahora el trabajo se organiza en función de este documento.**

## Cómo se usa

- **Al empezar cada sesión:** leer `BITACORA.md` y este documento, y elegir la tarea de la etapa en curso.
- **Al terminar una tarea:** marcarla `[x]` con la fecha, y dejar la entrada corta en la bitácora con la referencia al documento de detalle.
- **Si aparece algo nuevo:** se agrega en su línea, con su dueño. Si no entra en ninguna línea, va a «Después de la Beta» o se discute.
- **Dueños:** **René** decide o produce · **Claude** propone, redacta o programa · **Externo** abogado, revisor pastoral, proveedor.
- **Relación con el Plan de Lanzamiento:** el `Plan de Lanzamiento MVP — 90 días.md` sigue valiendo para la estrategia (qué se valida, las 10 preguntas finales y el semáforo). Este documento reemplaza su §9 «Próximos pasos».

## Estrategia: de la Beta en Argentina a EE. UU. (decidido por René, 18/10/2026)

| Fase | Qué | Formato | A nombre de | Público |
|---|---|---|---|---|
| **1. Beta Argentina** (este documento), **gratuita** | Validar lo central: si el acompañamiento de hábitos con fe aporta valor y si la gente vuelve durante 90 días | **App web** hecha en Base44, agregada a la pantalla de inicio del teléfono. Sin tiendas | **René, como persona** | Comunidad e iglesia de René |
| **2. LLC y gratuita en EE. UU.** (René, 20/10/2026) | Constituir la LLC en Wyoming, pasarle todo lo que está a nombre de René (`legales/Traspaso a la LLC.md`) y validar el mercado con el público latino de EE. UU. | Empieza con TestFlight (iPhone) y prueba cerrada de Google Play (Android, mínimo 12 personas durante 14 días), y sigue abierta y gratuita en App Store y Google Play | LLC | Latinos en EE. UU. |
| **3. Paga en EE. UU.** | Planes pagos (la tabla de planes ya está prevista) | App Store y Google Play, con el sistema de pagos de cada tienda | LLC | Abierto |

- **⚠️ En evaluación (René, 21/10/2026): constituir la LLC ya y hacer la Beta a su nombre**, y pasar a la **versión paga en EE. UU. desde el día 90** de la Beta, para no pagar dos veces el traspaso de cuentas, dominio y marca. Consulta preparada: `legales/Consulta al abogado - LLC.md`. Hasta que René decida, la tabla de arriba sigue vigente.
- **Por qué este orden:** la Beta necesita gente real que use la app 90 días y diga la verdad; la comunidad de René lo da y le tiene confianza. La tienda pública no da visibilidad a una app nueva sin marketing, y cada actualización pasaría por revisión.
- **Qué valida y qué no la Beta Argentina:** valida el valor central y la retención. **No valida el mercado de EE. UU.**, para el que está diseñada la app («tú», recursos 988, público mayormente mexicano). Por eso existe la fase 3.
- **La LLC no se constituye ahora:** tiene costos y obligaciones anuales aunque no facture (agente registrado, informe anual de Wyoming, número fiscal EIN, declaraciones informativas al IRS por dueño extranjero con multas altas si se omiten, y probablemente declararla en Argentina). **Se constituye cuando ocurra lo primero de esto:**
  - la Beta Argentina da verde y René decide escalar;
  - se va a publicar en las tiendas (fase 2, gratuita en EE. UU.);
  - se va a cobrar algo dentro de la app;
  - se firman acuerdos con terceros (Guías, proveedores).
- **Tiempo de la LLC:** entre constitución, EIN, cuenta bancaria y número D-U-N-S para la cuenta de empresa en Apple, calcular **1 a 2 meses**. Arrancar unos 2 meses antes de la fecha que se fije para la fase 3.
- **Lo que se hace a nombre de René se rehace a nombre de la LLC.** La lista completa, que se va completando cada vez que se abre algo a nombre de René, está en **`Carpeta de René/.../legales/Traspaso a la LLC.md`**. Resumen (aunque René sea el único socio, la LLC es otra persona legal, y la protección que da depende de no mezclar lo personal con lo de la empresa):
  - **Cuentas** de Base44, OpenAI, Pinecone y del servicio de notificaciones: cambiar los datos del titular y de facturación a la LLC, o transferirlas.
  - **Acuerdos de datos (DPA):** aceptarlos o firmarlos de nuevo a nombre de la LLC (son trámites en línea).
  - **Dominio:** transferirlo a la LLC.
  - **Registro de la base en la AAIP:** actualizar el responsable; si la LLC no está establecida en Argentina, la AAIP pide un formulario aparte. Confirmar con el abogado.
  - **Cuentas de desarrollador de Apple y Google:** abrirlas directamente a nombre de la LLC en la fase 3.
- **Empezar a nombre de René no encierra:** Apple y Google permiten transferir apps o convertir cuentas a una empresa (confirmar el procedimiento en el momento). En la fase 1, además, no hace falta ninguna cuenta de desarrollador.
- **Montos y obligaciones a confirmar con un abogado y un contador** (ver línea 3).

## Dos reglas para todo el trabajo (René, 20/10/2026)

1. **Ningún mensaje, en ningún lugar de la app, tiene género.** Vale para las pantallas, los avisos, los asistentes, las fichas, los mensajes premoldeados y los textos legales.
2. **Lo que se hace para la Beta Argentina se adapta después para EE. UU.** Cada cosa que se escriba con datos de Argentina se anota en «Lo que se adapta para EE. UU.» (al final de este documento).

## Cuándo está lista la Beta

La Beta se abre cuando se cumplen las seis condiciones:

1. Una persona puede hacer el onboarding, usar los tres Pilares y Mi camino de punta a punta en Base44, sin cortes.
2. Cada persona ve solo sus datos (reglas de acceso probadas, no solo configuradas).
3. El diario está cifrado en el teléfono y la Caja de Reflexión y Entrega no saca texto del teléfono.
4. El Gate de Contención y los cuatro asistentes pasaron las pruebas de la línea 6.
5. Política de privacidad, términos y consentimiento revisados por un profesional según la ley argentina (Ley 25.326), y los PENDIENTES LEGALES críticos (4, 5 y 6) respondidos.
6. Hay grupo de personas reclutado, analítica mínima instalada y un canal para recibir comentarios.

## Orden de trabajo

| Etapa | Qué | Líneas |
|---|---|---|
| **A. Fundaciones** (ahora, en paralelo) | Definir los datos, los asistentes y arrancar lo legal, que es lo que más tarda | 1, 2, 3 |
| **B. Construcción** | Armar la app en Base44 sobre lo definido en A | 4, 5 |
| **C. Prueba interna** | Probar todo con casos difíciles antes de abrir | 6 |
| **D. Beta** | Abrir a un grupo chico y medir | 7 |

Las líneas 3 y 5 corren durante todas las etapas.

## Decisiones abiertas de René

Se responden cuando se pueda; cada una desbloquea tareas.

- [x] **Formato y país de la Beta** (18/10/2026): app web, en Argentina, a nombre de René, con su comunidad e iglesia. Ver «Estrategia».
- [x] **Tamaño del grupo Beta Argentina** (18/10/2026): 20 a 50 personas adultas, con variedad de edades y de uso del teléfono.
- [x] **El nombre de la marca: resuelto el 11/12/2026, «Crecer en Ti»** (ver línea 3). Historia: (hallazgo del 18/10/2026) «SE FELIZ» está registrada en el INPI (Argentina) por otra persona, y «SÉ FELIZ AHORA» en la USPTO (EE. UU.) por una empresa. Decidir, con la opinión de un agente de marcas, si se sigue con «Sé Feliz» (negociando, o con otra estrategia) o si se busca otro nombre. **Hasta entonces: no invertir más en el nombre** (dominios, LLC con ese nombre, material impreso).
- [x] **Pantalla de las hojas** (René, 21/10/2026): **versión clara en la Beta**; la oscura se evalúa para la versión paga.
- [x] **Portada de la app** (18/10/2026): azul cian de la imagen de referencia; **aparece una sola vez, al terminar el onboarding**. Las aperturas siguientes entran directo a la pantalla de las hojas.
- [ ] **Aprobación del logotipo y la paleta** de la identidad visual v2. **Depende del nombre definitivo** (René, 21/10/2026). **El nombre ya está: «Crecer en Ti» (11/12/2026)** y el logotipo ya está adaptado (identidad visual v3, `marca/Identidad visual v3 Crecer en Ti (11-12)/`); falta la aprobación de René.
- [x] **Notificaciones en la Beta** (18/10/2026): sí, con un servicio aparte (Progressier, OneSignal o Firebase) y la app en dominio propio. Solo avisos con fecha (se abrió la conversación con Albert, se abrió el cierre del mes) **y un recordatorio por semana** (4 por mes). En iPhone llegan solo si la app está agregada a la pantalla de inicio: se enseña en el encuentro de presentación.
- [x] **Regla del recordatorio semanal** (18/10/2026): solo a quien **no abrió la app en los últimos 7 días**; como máximo uno por semana.
- [x] **Redacción del recordatorio** (aprobado 20/10/2026, con la regla de unificación): varios mensajes cálidos que roten, sin culpa (ej.: «Crecer en Ti sigue aquí cuando quieras volver») (Claude redacta, René aprueba). Unificarlo con el aviso de Mi camino §10.2 («te estamos esperando para retomar lo que decidiste»), para que la persona no reciba dos mensajes por lo mismo. **Borrador listo (20/10/2026):** `Sobre Propósito/Crecer_en_Ti_Textos_Cortos_V1.md` §1, con una propuesta de regla: un solo aviso de inactividad por semana y, después del día 29, uno por mes durante 3 meses.

---

## Línea 1 — Datos y privacidad (Etapa A)

Juntar todas las decisiones de privacidad en un modelo de datos antes de construir.

- [ ] **Inventario de datos** (Claude propone, René decide): una tabla con cada tipo de dato (registros, notas de Pilares, Mis notas, diario, conversaciones, formulación, devoluciones, eventos del Gate, perfil), y para cada uno: dónde vive, quién lo ve, si sale a un tercero (OpenAI, Base44), cuánto se guarda y cómo se borra.
  - **Borrador listo (20/10/2026):** `Estru MIA de App Datos de René/Sobre Datos y Privacidad/Crecer_en_Ti_Inventario_de_Datos_V1.md`. Faltan las 13 decisiones de René de su §6.
- [ ] **Entidades de Base44** con sus reglas de acceso por persona (Row Level Security) desde el primer diseño (Claude).
  - **Borrador listo (21/10/2026):** `Sobre Datos y Privacidad/Crecer_en_Ti_Tablas_de_Datos_V1.md`, 21 tablas con sus reglas de acceso y plazos de borrado. Falta la revisión de René y pasarlas a archivos de Base44 con la cuenta creada.
- [ ] **Diario cifrado en el teléfono**, opción 1 (clave del diario), según Mi camino §4 «Cifrado del diario»: diseño técnico, flujo de creación de la clave y aviso de clave olvidada (Claude).
- [ ] **Filtro en el teléfono** para la Caja de Reflexión y Entrega (Espiritualidad y Mi camino) y para el diario: una sola lista de patrones compartida entre servidor y app; `evaluarCajaEntrega()` deja de recibir texto (Claude).
- [ ] **Tabla de planes** `server/planes.json` con todos los límites (excepcionales, mensajes, notas, Mis notas, llamadas con el Guía) (Claude).
- [ ] **Eliminar mi cuenta:** qué se borra, en cuánto tiempo y cómo se confirma (Claude propone, René decide).
- [ ] **Inactividad y retención:** pasar a datos las reglas de 29 días, 7 días, cuadernos del diario y 30 días de Mis notas (Claude).

## Línea 2 — Los asistentes (Etapa A)

Edu (Cuerpo), Jorge (Mente), Lucas (Espiritualidad) y Albert (Mi camino) tienen nombre y reglas de seguridad, pero falta su «constitución».

- **Aprobado (20/10/2026):** `Estru MIA de App Datos de René/Sobre Asistentes/Crecer_en_Ti_Asistentes_Constitucion_V1.md`, con la constitución común (31 reglas) y las cuatro fichas. Decidido también: nombres masculinos, caras humanas generadas con la etiqueta «Asistente de IA», y «Guía» solo para René en las llamadas. Falta elegir a los revisores pastorales de Lucas.
- [x] **Constitución común** (20/10/2026) (Claude redacta, René aprueba): siempre se presentan como IA; Gate primero; no dan consejo médico ni psicológico; derivan cuando corresponde; reencauzan los temas ajenos; hablan de «tú», en español neutro; nunca nombran los Momentos.
- [x] **Ficha de cada asistente** (20/10/2026) (Claude redacta, René aprueba): identidad, tono, qué hace y qué no, ejemplos de buenas y malas respuestas.
- [ ] **Regla de fe de Albert:** la fe aparece solo si la persona la trae dentro de Mi camino (especificación §22).
- [ ] **Revisión pastoral y teológica de Lucas** por una persona con formación (Externo; René elige quién).
- [ ] **Traducir las fichas a instrucciones del LLM** (prompts del sistema) y conectarlas en el servidor (Claude).
- [x] **Actualizar el Plan de Lanzamiento §5** (21/10/2026): Lucas acompaña Espiritualidad y Albert, Mi camino.
- [x] **Cierres neutrales de la Caja de Mi camino** (aprobados 20/10/2026): `Sobre Propósito/Crecer_en_Ti_Textos_Cortos_V1.md` §2.

## Línea 3 — Legal (arranca ya; corre en todas las etapas)

Es lo que más tarda y no depende de nosotros.

- [ ] **Consulta profesional** con los PENDIENTES LEGALES de la bitácora (René busca al profesional; Claude arma el resumen para la consulta):
  - [x] **Resumen para los profesionales listo (20/10/2026):** `legales/Consulta legal y de marca - resumen.md`, en tres partes: abogado (datos y responsabilidad), contador (LLC) y agente de marcas. René lo entrega a cada uno.
  - [ ] 1. Contador de eventos ALTO por cuenta.
  - [ ] 2. Verificación de edad / menores.
  - [ ] 4. Obligación de denuncia ante violencia (incluye el caso de la Caja, que no guarda texto ni identidad).
  - [ ] 5. ⚠️ Textos que salen hacia OpenAI y Base44.
  - [ ] 8. **Derecho de acceso:** cómo se responde si una persona pide sus datos (inventario §6.6).
  - [ ] 6. **Beta en Argentina y Ley 25.326:** la salud y las creencias religiosas son **datos sensibles**; consentimiento expreso por escrito; si hay que inscribir la base de datos ante la autoridad de control (AAIP); y la **transferencia internacional**, porque Base44 y OpenAI guardan o procesan los datos fuera de Argentina.
  - [ ] **Preguntas para el abogado y el contador sobre la LLC:** cuándo conviene constituirla; cómo se declara en Argentina; obligaciones anuales reales; y si para la Beta Argentina (chica, con consentimiento firmado) alcanza con operar a nombre de René o conviene otra protección, dado que la app toca temas de crisis.
- [ ] **Pedir a OpenAI la retención cero** de datos (PENDIENTES LEGALES 5a) (René, con borrador de Claude).
- Los **pedidos a proveedores** y los **acuerdos de datos (DPA)** se hacen al crear las cuentas: ver línea 4, «Inicio de la construcción».
- [ ] **Inscribir la base de datos** en el Registro Nacional de Bases de Datos de la AAIP, por TAD con Clave Fiscal nivel 2: gratuito y en línea. A nombre de René, antes de abrir la Beta, previa confirmación del abogado (René). En EE. UU. no hay registro equivalente. **Cuándo (21/10/2026):** con las tablas cerradas y antes de que entre la primera persona real; durante la construcción solo hay datos de prueba.
- [ ] **Política de privacidad, Términos y condiciones y consentimiento del onboarding** (mayores de 18), escritos en lenguaje claro, **para la Beta Argentina bajo ley argentina** (Claude redacta el borrador; Externo revisa). Las versiones para EE. UU. se hacen en la fase 3.
- [ ] **LLC en Wyoming (para «Crecer en Ti»):** no ahora; se dispara según «Estrategia». Cuando se dispare: constitución, EIN, cuenta bancaria, D-U-N-S y cuentas de desarrollador de Apple y Google a nombre de la LLC (René + Externo).
- [x] ~~**⚠️ Marca «Sé Feliz»: consulta con un agente de la propiedad industrial (marcas)**~~ **Cerrado por cambio de nombre (11/12/2026):** el nombre pasó a «Crecer en Ti»; lo que sigue de marca está en la línea 3. Se deja el detalle como historia. (René busca al profesional; Claude arma el resumen). **Prioridad alta: decide el nombre de todo lo demás.**
  - **Hallazgo en Argentina (INPI, consulta de René, 18/10/2026):** marca denominativa **«SE FELIZ»**, presentada el 20/10/2017, **clase 41** (educación, formación, entretenimiento, actividades culturales; suele incluir talleres, cursos y coaching), protección de toda la clase, titular una persona física (la misma que tiene el dominio `sefeliz.com` desde 2000).
  - **Hallazgo en EE. UU. (USPTO, búsqueda de Claude, no exhaustiva):** **«SE FELIZ AHORA»** (registro 5669065, 2019) y **«SÉ FELIZ AHORA»** con diseño (registro 5889246, 2019), ambas vivas, **clase 45**, «servicios de información sobre desarrollo personal (superación personal, realización personal y comunicación interpersonal)», titular una LLC.
  - **Por qué importa:** Sé Feliz ofrece acompañamiento en desarrollo personal, coaching y encuentros (cercano a la clase 41 y a la 45), además de software (clases 9 y 42). En Argentina la marca registrada es idéntica; en EE. UU., muy parecida y en un rubro cercano. Ver «Estrategia» para los mercados.
  - **Preguntas para el agente:**
    - Argentina: si la marca está concedida y vigente; si se usa (en Argentina una marca sin uso puede caducar, en general tras 5 años; confirmar); si una Beta privada y gratuita con la comunidad tiene riesgo; si conviene ofrecer comprar o licenciar la marca (y el dominio, que es del mismo titular).
    - EE. UU.: riesgo de confusión de «Sé Feliz» con «Sé Feliz Ahora» en las clases 9, 41, 42, 44 y 45; búsqueda completa.
    - Si conviene un nombre nuevo, que sea registrable en los dos países.
  - **Mientras tanto:** «Sé Feliz» sigue como nombre de trabajo interno; no registrar dominios ni constituir la LLC con ese nombre hasta tener la opinión.
- [x] **Nombre definitivo: «Crecer en Ti»** (René, 11/12/2026). Frase que lo acompaña: **«Autocuidado, desarrollo personal, propósito, cuerpo, mente y alma»**. Falta: registrar `crecerenti.com` (y `creerenti.com` si está libre), reservar @crecerenti en redes, INPI de similares y búsqueda completa en EE. UU. con el abogado de la LLC (consulta, pregunta 27). Se descartó «CreSERenTi» (suena igual, parece falta de ortografía y el juego con «ser» ya lo usan Creeser y CreSer Consciente); el «ser en Ti» queda para campañas.
- [x] **Búsqueda de nombre nuevo** (René decidió el 19/10/2026 evaluar un cambio de nombre antes de seguir invirtiendo en identidad). Orden: nombres distintivos → antecedentes en Argentina → dominios → finalistas en EE. UU. → elección. La identidad visual (tallo dorado, tres hojas, paleta, tipografía) se conserva.
  - **Candidata principal: «Crecer en ti».** Doble lectura: crecer en uno mismo / crecer en Dios («en Ti»). 12 caracteres, sin género, voz de invitación.
    - INPI: búsqueda de René por la denominación exacta, **sin registros** (19/10/2026).
    - Dominio `crecerenti.com`: **libre** (19/10/2026). `creceenti.com` (de la variante «Crece en ti») está registrado por otra persona.
    - EE. UU.: primer filtro de Claude sin marcas idénticas. Ojo: «Crecer» solo lo usan otros (un banco en Colombia, apps de crianza), por eso vale la combinación completa.
    - Falta: búsqueda de similares en el INPI («CRECER», «CRECE EN TI», «CRECIENDO») en las clases 9, 41, 42, 44 y 45; opinión del agente; búsqueda completa en la USPTO.
  - **Análisis de marketing de «Crecer en ti» (21/10/2026):** fuerte por la doble lectura (algo crece en ti / crecer en Ti), el encaje con el bambú y el eco bíblico de «crecer en». Riesgos: se confunde con «creer en ti», no dice qué es la app (necesita frase: «cuerpo, mente y fe») y «algo crece en ti» también se dice de un embarazo. Se descartaron «Crecer por ti» y «Crecer por mí» como nombre (genéricos; «por mí» también es «me da igual»); sirven para campañas.
  - **Nueva familia en evaluación (21/10/2026): «Crezco + …»**, en primera persona. Candidatas: **«Crezco en todo»** (crecer entero; eco de Efesios 4:15), **«Crezco contigo»**, «Crezco de raíz», «Crezco hoy». Evitar las que tienen género («Crezco entero»).
    - INPI (consulta de René): «CREZCO» está concedida, marca mixta, **clases 29 y 30 (alimentos)**, de una empresa, vence en 2035. No son las clases de la app (9, 41, 42, 44, 45), pero el agente tiene que evaluar el riesgo de confusión y buscar «CREZCO» en las clases propias.
  - **Se exploraron después (21/10/2026):** «Crezco en calma», «Crezco en paz», «Crezco en armonía», «En serenidad» («Crezco» solo: `crezco.com` es de una empresa inglesa de pagos; «En serenidad»: asociada a la Oración de la Serenidad de los grupos de recuperación y a funerarias).
  - **René se inclina por «Crecer en Ti» (21/10/2026).** INPI, denominación exacta «CRECER EN TI»: sin registros. `crecerenti.com`: libre (RDAP sin registro).
  - **Traducciones y parecidos (primer filtro de Claude, 21/10/2026, no exhaustivo; las bases públicas incluyen marcas vencidas):**
    - EE. UU. compara marcas también traducidas: «Crecer en Ti» ≈ «Grow in You/Thee». No apareció ninguna marca «GROW IN YOU» ni «GROWING IN YOU».
    - Lo más cercano en el mismo rubro: la app en inglés **«Grow: Christian Social App»** (Grow Faith Co.), red social cristiana. Una sola palabra común («Grow»); riesgo bajo a moderado, a evaluar por el agente.
    - Con «CRECER» en EE. UU.: «CRECER» (CRECER ltd., cuadernos educativos, presentada el 30/08/2026), «CRECER FELIZ» (revistas), «VIVIR+SANAR+CRECER» (derivaciones médicas), «PENSAR ES CRECER» (software educativo). Ninguna es la frase completa.
    - «Creer en ti»: frase muy usada, sin marca registrada encontrada en EE. UU.; «Crece en ti» es un curso en Hotmart.
    - **Falta:** búsqueda de similares en el INPI («CRECER», «CREER EN TI») en las clases 9, 41, 42, 44 y 45, búsqueda completa en la USPTO con el agente, y registrar `crecerenti.com` (y, si está libre, `creerenti.com`).
  - **Respaldo:** «Crece de raíz».
  - **Descartadas:** «Siendo Feliz» y variantes de «Sé Feliz» (cercanas a las marcas existentes); «Crece» solo (muy usado: app CRECE, Crece Coaching); «Crece en felicidad»; «Vuela bien alto» (frase de despedida a fallecidos, tono opuesto a la marca); «Savia» (marca española de bienestar); «Crecer sí» (el dominio pierde la tilde, parecido a la app argentina Cresi); «Crece Plenamente» / «Crece en plenitud» (largas).
- [x] ~~**Reservar el dominio y los nombres en redes** (René). **En pausa hasta resolver la marca**~~ **Reemplazado (11/12/2026):** los dominios y nombres en redes de «Crecer en Ti» están en la línea 3. Lo de abajo queda como historia de los dominios de «Sé Feliz». (es un gasto chico; si se quiere asegurar `sefelizapp.com`, el riesgo es perder unos US$15 si cambia el nombre).
  - `sefeliz.com` está registrado. **No usar `sefeliz.io.com`:** `.io.com` no es una terminación propia, es un subdominio de `io.com`, que pertenece a otra persona y puede quitarlo o cambiarlo cuando quiera.
  - `sefeliz.com` está registrado desde hace unos 20 años por otra persona.
  - **Disponibles al 18/10/2026 (consulta de René):** `sefelizapp.com` y `vivesefeliz.com`. **Propuesta de Claude:** registrar `sefelizapp.com` como dominio principal (es el nombre de la marca más «app», lo más directo) y `vivesefeliz.com` como secundario que redirige al principal. Registrarlos ya, por 2 años o más, con renovación automática y datos privados; a nombre de René, y pasarlos a la LLC cuando exista.
  - Otras para verificar si se quiere: `sefeliz.app`, `sefeliz.com.ar` (NIC Argentina).
  - Conviene que el dominio coincida con el resultado de la búsqueda de marca.
  - Preguntar si el dueño de `sefeliz.com` lo vende (más adelante, si el proyecto escala).
- [ ] **Reglas de las tiendas** para apps de bienestar con IA, para la fase 3 (Claude investiga, más adelante).

## Línea 4 — Construcción en Base44 (Etapa B)

- [ ] **Inicio de la construcción** — **señal dada el 21/10/2026** (decidido por René, 20/10/2026): Claude avisa cuando las fundaciones estén listas para empezar el código, la migración y las conexiones con Base44, Pinecone y OpenAI. Recién entonces René:
  - [ ] crea la cuenta de Base44 (hoy no existe, a propósito);
  - [ ] manda los **pedidos a proveedores** con los borradores de `Sobre Datos y Privacidad/Pedidos a proveedores.md`: Pinecone (¿guardan los vectores de consulta?) y Base44 (acceso de su personal, copias de seguridad, región, DPA). Guarda las respuestas con fecha en legales;
  - [ ] acepta o firma en línea los **acuerdos de datos (DPA)** de Base44, OpenAI y Pinecone, a su nombre, y guarda los PDF con fecha (no hace falta firma digital certificada).
  - Las cuentas de Pinecone y OpenAI ya existen (se usaron para cargar la Biblia y para el servidor de prueba); si René quiere, esos dos pasos se pueden adelantar.

- [ ] **Confirmar la cuenta y el plan de Base44**, y si su límite de pedidos cubre las funciones propias (René + Claude).
  - **Dato (21/10/2026, a confirmar en base44.com/pricing):** las funciones del servidor, el dominio propio (necesario para los avisos) y la conexión con GitHub empiezan en el plan **Builder** (unos US$40 por mes en pago anual, o ~US$50 mes a mes). Se puede crear la cuenta en el plan gratuito y pasar a Builder cuando se porte el servidor.
- [ ] **Claves de API: cambiarlas y borrar la copia temporal**, antes de pasar a la versión paga (René). Hoy están en el `.env` de la raíz del proyecto y, de forma temporal, en un email que René se mandó a sí mismo (10/12/2026).
  - Crear claves nuevas en Pinecone, OpenAI y Anthropic; ponerlas en el `.env` (y en los secretos de Base44 cuando se porte el servidor) y borrar las viejas en cada consola. Así la copia del email deja de servir.
  - Guardar las nuevas en un gestor de contraseñas, con verificación en dos pasos y la contraseña maestra y el código de recuperación anotados en papel.
  - Borrar el email de Recibidos y de Enviados, y vaciar la Papelera.
  - Nunca escribir las claves en la bitácora, en documentos del proyecto ni en GitHub. Pinecone muestra la clave completa una sola vez, al crearla; si se pierde, se crea otra y el índice de la Biblia no se pierde.
- [ ] **Portar `server/main.ts`** a una Backend Function, con la verificación de usuario `base44.auth.me()` (Claude).
- [ ] **Fijar la versión del SDK de OpenAI** y resolver los 2 errores de tipos que ya existen (Claude).
- [ ] **Aplicar la identidad visual** (tokens y prompt de tema para Base44) (Claude).
- [ ] **Pantallas**, en este orden (Claude construye, René revisa):
  - [ ] Portada y pantalla de las hojas, con el menú ⋮.
  - [ ] Onboarding (Onboarding V2).
  - [ ] Pilares: rueda, panel, registro, fichas, Caja de Espiritualidad.
  - [ ] Mi camino: formulación, Reloj, rueda de 4 piezas, Mi recorrido.
  - [ ] Conversaciones con los asistentes y ventanas.
- [ ] **Notificaciones** con servicio aparte, según la decisión de René (Claude).
- [ ] **App web instalable:** que se pueda agregar a la pantalla de inicio con ícono y nombre propios, y una guía corta con imágenes para hacerlo en iPhone y en Android (Claude).

## Línea 5 — Diseño y contenido (corre en todas las etapas)

- [ ] **Maqueta navegable actualizada:** hojas, Mi camino y lo nuevo de los Pilares (Claude).
- [ ] **Fichas de ayuda** con búsqueda por palabras: general (menú ⋮), una por Pilar y Mi camino (Claude redacta, René aprueba).
  - **Borrador listo (20/10/2026):** `Estru MIA de App Datos de René/Sobre la Ayuda/Crecer_en_Ti_Fichas_de_Ayuda_V1.md`, 46 fichas (15 generales, 13 comunes a los Pilares, 7 propias de cada Pilar y 11 de Mi camino). Decidido (21/10/2026): conversaciones 90 días; llamada con el Guía de 5 minutos que se extiende ante una situación de riesgo. **Queda pendiente hasta el nombre definitivo:** canal de reclamos, sugerencias, comentarios y problemas, con teléfono y correo.
- [ ] **Revisión de los 948 mensajes premoldeados** (René).
- [ ] **Fichas de parámetros:** terminar la revisión de los lotes y pasar los cambios aprobados a la Planilla del Hábito (René revisa; Claude pasa).
- [x] **Recursos de ayuda de Argentina** completos y verificados con fecha (21/10/2026), en `server/recursos-ayuda.json`: 0800-999-0091, SEDRONAR 141, 107, 911, 137, 102 y 144. **Regla (René, 21/10/2026): solo números nacionales y oficiales**, nunca locales (se quitó el CAS), porque la Beta se distribuye en Rosario, CABA, provincia de Buenos Aires, Santiago del Estero y Mendoza. Los de México y EE. UU. se completan para la fase 2.
  - **20/10/2026:** sumar al Gate la **Línea nacional de urgencias en salud mental 0800-999-0091** (24 h; fuente: Ministerio de Salud, 2025) como primer recurso, y el **107** para emergencias médicas.
- [ ] **Protocolo de crisis del Guía adaptado a Argentina** (Claude propone, René aprueba).
  - **Borrador listo (20/10/2026):** `Estru MIA de App Datos de René/Sobre el Guía/Crecer_en_Ti_Protocolo_Crisis_Guia_AR_V1.md`, 10 pasos basados en las recomendaciones del Ministerio de Salud (2025). Falta: aprobación de René, revisión de un profesional de salud mental, y la preparación de su §2 (curso de PAP, red de derivación, persona de apoyo).
- [ ] **El «tú» con público argentino:** se mantiene (la app se diseña para EE. UU.); en la Beta se pregunta si a alguien le resultó extraño (René).
- [ ] **Contenido de Propósito (RAG PROP-XXX):** escribirlo o decidir que la Beta funciona sin él (René decide).
- [x] **Revisión de género en todos los textos** (cerrada el 21/10/2026; detalle en la bitácora) existentes (premoldeados, fichas, onboarding, Interfaz, especificaciones): buscar y corregir cualquier texto con género, antes de la construcción (Claude).
  - Ya detectado (20/10/2026): en los cierres de la Caja de Espiritualidad (Interfaz §5.1), el 2 («ya no lo cargas solo») y el 9 («No estás solo en esto»). En la Interfaz §7.3 todavía figura el 988: pasar a los recursos de Argentina.
- [x] **Duración de la llamada con el Guía** (René, 21/10/2026): 5 minutos; ante una situación de riesgo se extiende por emergencia lo que haga falta.
- [x] **Onboarding:** revisado y alineado (21/10/2026): portada, pantalla de las hojas, país para los recursos, mensaje firmado por Albert como IA, máximo 1 seguimiento semanal por Pilar. Quedan definidas como pendientes dos pantallas nuevas (00b Consentimiento, con el texto legal de René, y 11b Avisos) y dos preguntas para René (`Onboarding V2` §7).

## Línea 6 — Calidad y seguridad de la IA (Etapa C)

- [ ] **Banco de frases para el Gate** (Claude arma, René revisa). **Hecho el banco y la medición (21/10/2026):** `Estru MIA de App Datos de René/Sobre el Gate de Contención/Crecer_en_Ti_Banco_de_Frases_Gate_V1.md`, 103 frases en español neutro. Los patrones de hoy detectan 28 de 69 riesgos y marcan de más 14 de 34 frases comunes; la propuesta, 67 de 69 y 1 de 34 (en el control aparte: 16 de 20 y 2 de 12). **Aprobada y aplicada en `server/main.ts` (21/10/2026)**, con `server/banco-gate.json` y su test. **Falta:** medir la capa del modelo en la etapa C.
- [ ] **Pruebas de los asistentes** con casos difíciles: consejo médico, crisis, temas ajenos, pedidos fuera de lugar, la fe en Mi camino (Claude).
- [ ] **Medir el consumo real de tokens** y compararlo con la estimación de US$0,25 por persona por mes (Claude).
- [ ] **Escaneo de seguridad de Base44** y revisión de las reglas de acceso antes de publicar (Claude).
- [ ] **Prueba interna de punta a punta** con 2 o 3 personas de confianza (René).

## Línea 7 — La Beta (Etapa D)

- [ ] **Reclutar el grupo** en la comunidad e iglesia de René, según el tamaño decidido, con **consentimiento firmado** de cada persona (René).
- [ ] **Encuentro de presentación** para explicar la Beta, ayudar a instalar la app y dejar claro qué es y qué no es (René, con material de Claude). **Borrador del guion y la tarjeta (21/10/2026):** `Estru MIA de App Datos de René/Sobre la Beta/Crecer_en_Ti_Encuentro_de_Presentacion_Beta_V1.md`.
- [ ] **Analítica mínima:** elegir una sola herramienta y los eventos justos para responder las 10 preguntas del Plan §6 (Claude propone, René decide).
- [ ] **Canal de comentarios y soporte:** dónde escriben las personas y quién responde (René). **En pausa hasta el nombre definitivo** (René, 21/10/2026): reclamos, sugerencias, comentarios, problemas, teléfono y correo de contacto.
- [ ] **El Guía en la práctica:** quién da las llamadas, la agenda (hora de Argentina) y el protocolo de crisis argentino (René).
- [ ] **Correr la Beta** con seguimiento cercano del Gate y del costo, y al final responder las 10 preguntas y aplicar el semáforo del Plan §7 (René + Claude).

---

## Después de la Beta Argentina

No se trabaja ahora; se anota para no perderlo.

- **Fase 2, LLC y gratuita en EE. UU.**, y **fase 3, paga en EE. UU.:** ver «Estrategia» y `legales/Traspaso a la LLC.md`. Incluye cuentas de desarrollador, TestFlight y prueba cerrada de Google Play, recursos de ayuda de EE. UU. y México, y legales para EE. UU.

- Planes pagos, cobros (las tiendas suelen exigir su propio sistema de pago para contenido digital) y ofrenda de los encuentros.
- Registro de la marca, redes y sitio web público.
- Conversación inmediata con el asistente como diferencial pago, y llamadas más largas con el Guía.
- Más países e idiomas.

## Lo que se adapta para EE. UU. (fase 2)

- [ ] **Recursos de ayuda del Gate:** 988, 911, Crisis Text Line y los de México.
- [ ] **Banco de frases del Gate:** sumar unas 30 frases de latinos en EE. UU. y en inglés o mezcla, correr el test y ajustar los patrones (`Sobre el Gate de Contención/`).
- [ ] **Pantalla de cuidado de la Caja** (`Crecer_en_Ti_Textos_Cortos_V1.md` §3): versión con el 988.
- [ ] **Protocolo de crisis del Guía** (`Sobre el Guía/`): versión para EE. UU. y para quien atienda desde allá.
- [ ] **Textos legales y consentimiento:** versiones para EE. UU. (ver `legales/Traspaso a la LLC.md`).
- [ ] **Horarios** de las llamadas y de los avisos: zona horaria de cada persona.
- [ ] **Encuentro de presentación y material de instalación:** en la fase 2 la app va por las tiendas.

## Registro de avances

| Fecha | Qué se completó |
|---|---|
| 12/12/2026 | «Sé Feliz» → «Crecer en Ti» en los textos que quedaban (hojas del RAG, planillas, especificaciones) y script para renombrar archivos y carpetas. Repositorio: `Crecer-en-Ti-mvp`. |
| 11/12/2026 | **Nombre definitivo: «Crecer en Ti»**, con la frase «Autocuidado, desarrollo personal, propósito, cuerpo, mente y alma». |
| 21/10/2026 | Consulta al abogado para constituir la LLC ya (Beta a su nombre, paga en EE. UU. desde el día 90). |
| 21/10/2026 | Nombre: René se inclina por «Crecer en Ti»; INPI exacto sin registros, `crecerenti.com` libre; primer filtro de traducciones y parecidos sin conflictos directos. |
| 21/10/2026 | Nombre: análisis de «Crecer en ti»; nueva familia «Crezco + …» («Crezco en todo», «Crezco contigo»); «CREZCO» registrada en el INPI solo en clases 29 y 30. |
| 21/10/2026 | **Inicio de la construcción** (René): crea la cuenta de Base44. Borrador de las tablas de datos. Tema claro para la Beta. |
| 21/10/2026 | Filtro nuevo del Gate en el servidor con su test; decisiones del inventario (nombre, 15 respuestas, analítica, Meet, inscripciones, registros técnicos con resumen mensual, administrador); pantalla de avisos del onboarding. |
| 21/10/2026 | Banco de frases del Gate y medición; Plan §5 corregido; onboarding alineado; guion del encuentro de presentación. |
| 21/10/2026 | Recursos de ayuda de Argentina verificados y cargados en el servidor. |
| 21/10/2026 | Revisión de género cerrada: 84 textos pasados a forma neutra en tarjetas, mensajes premoldeados, planillas, onboarding, Interfaz y servidor. |
| 21/10/2026 | Decidido: conversaciones 90 días; llamada con el Guía de 5 minutos, extensible ante riesgo; canales de contacto en pausa hasta el nombre. |
| 20/10/2026 | Borrador de las fichas de ayuda (línea 5). |
| 20/10/2026 | Aprobados el recordatorio y los cierres de la Caja. Dos reglas generales: ningún texto con género, y lo de Argentina se adapta para EE. UU. |
| 20/10/2026 | Borradores del recordatorio semanal y de los cierres de la Caja de Mi camino. |
| 20/10/2026 | Borrador del protocolo de crisis del Guía para Argentina (línea 5). |
| 20/10/2026 | Constitución de los asistentes aprobada (línea 2). Resumen para la consulta legal, contable y de marca (línea 3). |
| 18/10/2026 | Se creó este documento. |
| 20/10/2026 | Borrador de la constitución de los asistentes (línea 2). |
| 20/10/2026 | Línea de lanzamiento: 1. Beta Argentina gratuita, a nombre de René → 2. LLC y gratuita en EE. UU. → 3. paga en EE. UU. (René). Nuevo `legales/Traspaso a la LLC.md`. |
| 20/10/2026 | Borrador del inventario de datos (línea 1). Decidido: no se guardan marcas de riesgo ni de comportamiento. Borradores de pedidos a Pinecone y Base44. |
| 19/10/2026 | Búsqueda de nombre: «Crecer en ti» como candidata principal; INPI sin registros por denominación exacta y `crecerenti.com` libre. |
| 18/10/2026 | Hallazgo: «SE FELIZ» registrada en el INPI (clase 41) y «SÉ FELIZ AHORA» en la USPTO (clase 45). Se pausa la inversión en el nombre hasta la opinión de un agente de marcas. |
| 18/10/2026 | Decidido: recordatorio solo a quien no abrió la app en 7 días. Dominios disponibles: `sefelizapp.com` y `vivesefeliz.com`. |
| 18/10/2026 | Decidido: grupo de 20 a 50; portada cian solo al terminar el onboarding; notificaciones con fecha más un recordatorio semanal. |
| 18/10/2026 | Decidido: Beta en Argentina, app web, a nombre de René; LLC en Wyoming cuando se cumpla un disparador; Beta EE. UU. con TestFlight y prueba cerrada de Google Play. |

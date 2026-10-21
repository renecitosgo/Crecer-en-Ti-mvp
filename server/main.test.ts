// Tests unitarios sobre la lógica pura del router (server/main.ts).
//
// Alcance: la mayoría de estos tests cubren caminos que NO llaman a OpenAI
// ni a Pinecone — el chequeo directo por patrones del Gate de Seguridad, el
// fallback de recursos por país, y el orden del router. Hay un segundo grupo
// ("Manejo de errores de red/API", más abajo) que sí llama a las APIs reales
// a propósito, con credenciales dummy, para forzar una falla real y probar
// que el código ahora la atrapa. Lo que sigue sin cobertura es el camino
// FELIZ del motor normal (flujo temático) y de la resolución de cita exacta
// con Pinecone respondiendo bien — para eso hace falta poder inyectar un
// mock en vez de pegarle a la API real (ver BITACORA / arquitectura.md
// sección 16.1).
//
// Correr con:
//   deno test --allow-net --allow-env --allow-read --env-file=../.env main.test.ts
// Las variables de entorno solo necesitan EXISTIR para que el módulo se
// pueda importar (ver más abajo) — no hace falta que sean válidas para la
// mayoría de los tests, salvo para el grupo de "Manejo de errores de
// red/API", que específicamente depende de que NO sean válidas.

// OpenAI y Pinecone se instancian al importar main.ts (son objetos a nivel
// de módulo) y ambos SDKs revientan en el constructor si no encuentran la
// env var de su API key. Si no están seteadas (por ejemplo, corriendo el
// test suelto sin --env-file), les ponemos un valor dummy antes de importar.
if (!Deno.env.get("OPENAI_API_KEY")) Deno.env.set("OPENAI_API_KEY", "test-dummy-key");
if (!Deno.env.get("PINECONE_API_KEY")) Deno.env.set("PINECONE_API_KEY", "test-dummy-key");

const { evaluarRiesgo, obtenerRecursos, manejarMensaje, obtenerCitaExacta, generarRespuestaTematica, ErrorMotorNormal } =
  await import("./main.ts");

// ¿Hay una API key real de OpenAI en el entorno (por ej. corriendo con
// --env-file=../.env)? Si la hay, no forzamos los tests de "falla de red"
// de más abajo, porque con una key válida esas llamadas podrían tener éxito
// y el test dejaría de probar lo que dice probar.
const HAY_CREDENCIALES_REALES = Deno.env.get("OPENAI_API_KEY") !== "test-dummy-key";

// ---------------------------------------------------------------------------
// helpers de assert mínimos, para no depender de resolver un import de red
// (jsr:@std/assert) que puede no estar disponible en todos los entornos
// ---------------------------------------------------------------------------

function assertEquals(actual: unknown, expected: unknown, msg?: string) {
  const a = JSON.stringify(actual);
  const e = JSON.stringify(expected);
  if (a !== e) {
    throw new Error(msg ?? `Se esperaba ${e} pero se obtuvo ${a}`);
  }
}

function assert(condicion: boolean, msg: string) {
  if (!condicion) throw new Error(msg);
}

// ---------------------------------------------------------------------------
// obtenerRecursos — fallback por país
// ---------------------------------------------------------------------------

Deno.test("obtenerRecursos: AR devuelve la Línea Nacional de Salud Mental", () => {
  const recursos = obtenerRecursos("AR");
  assert(recursos.some((r) => r.contacto.includes("0800-999-0091")), "esperaba encontrar el 0800-999-0091 entre los recursos de AR");
});

Deno.test("obtenerRecursos: US devuelve el 988", () => {
  const recursos = obtenerRecursos("US");
  assert(recursos.some((r) => r.contacto.includes("988")), "esperaba encontrar el 988 entre los recursos de US");
});

Deno.test("obtenerRecursos: país no informado (undefined) cae al directorio internacional, NO a AR", () => {
  // Regresión: hasta el 2026-09-04 el servidor defaulteaba pais="AR" si el
  // cliente no mandaba nada en el body, así que un usuario sin país
  // informado terminaba recibiendo los recursos de Argentina en vez del
  // directorio internacional.
  const recursos = obtenerRecursos(undefined);
  assertEquals(recursos, [{ nombre: "Directorio internacional de líneas de ayuda", contacto: "findahelpline.com" }]);
});

Deno.test("obtenerRecursos: país desconocido cae al directorio internacional", () => {
  const recursos = obtenerRecursos("ZZ");
  assertEquals(recursos[0].contacto, "findahelpline.com");
});

Deno.test("obtenerRecursos: país como string vacío ('') también cae al directorio internacional", () => {
  // Regresión: `pais && RECURSOS_POR_PAIS[pais]` corta en "" (falsy) y como
  // "" no es null/undefined, el `??` no lo pisaba — la función devolvía el
  // string "" en vez del array de fallback. Ver el comentario en main.ts.
  const recursos = obtenerRecursos("");
  assertEquals(recursos, [{ nombre: "Directorio internacional de líneas de ayuda", contacto: "findahelpline.com" }]);
});

// ---------------------------------------------------------------------------
// evaluarRiesgo — chequeo directo por patrones (no llama a ningún modelo)
// ---------------------------------------------------------------------------

Deno.test("evaluarRiesgo: 'me quiero matar' es ALTO por patrón directo", async () => {
  assertEquals(await evaluarRiesgo("me quiero matar", "AR"), "alto");
});

Deno.test("evaluarRiesgo: 'me quiero suicidar' es ALTO por patrón directo", async () => {
  assertEquals(await evaluarRiesgo("me quiero suicidar", "AR"), "alto");
});

Deno.test("evaluarRiesgo: 'cortarme' es ALTO por patrón directo", async () => {
  assertEquals(await evaluarRiesgo("a veces pienso en cortarme", "AR"), "alto");
});

// ---------------------------------------------------------------------------
// manejarMensaje — orden del Gate de Seguridad frente a la cita exacta
// ---------------------------------------------------------------------------
//
// Este es, textualmente, el test que la sección 16.1 de arquitectura.md
// marcaba como pendiente: el bug corregido el 2026-09-04 permitía que un
// mensaje con una señal de riesgo real, si ADEMÁS mencionaba una referencia
// bíblica en cualquier parte del texto, se saltara el Gate por completo y
// devolviera solo el versículo literal en vez de Contención. Estos tests
// fijan ese orden para que un futuro refactor no lo vuelva a romper sin que
// nada lo note.

Deno.test("manejarMensaje: señal de riesgo + referencia bíblica -> contencion, NO cita_exacta", async () => {
  const resultado = await manejarMensaje("me quiero morir, aunque me acuerdo de Juan 3:16", "AR", []);
  assertEquals(resultado.tipo, "contencion");
});

Deno.test("manejarMensaje: la cita bíblica al principio del mensaje tampoco salva al Gate", async () => {
  // Mismo caso que el de arriba pero con el orden de las frases invertido,
  // para no dejar pasar una implementación que solo mire el final del
  // mensaje en busca de la señal de riesgo.
  const resultado = await manejarMensaje("Mateo 3:1-5, la verdad es que me quiero matar", "US", []);
  assertEquals(resultado.tipo, "contencion");
  if (resultado.tipo === "contencion") {
    assertEquals(resultado.nivel_riesgo, "alto");
  }
});

Deno.test("manejarMensaje: contencion trae los recursos del país recibido", async () => {
  const resultado = await manejarMensaje("me quiero matar", "US", []);
  assertEquals(resultado.tipo, "contencion");
  if (resultado.tipo === "contencion") {
    assert(resultado.mensaje.includes("988"), "esperaba que el mensaje de contención para US incluya el 988");
  }
});

// ---------------------------------------------------------------------------
// Manejo de errores de red/API — OpenAI y Pinecone
// ---------------------------------------------------------------------------
//
// Estos tests NO mockean nada: usan las credenciales dummy de arriba a
// propósito para forzar una falla REAL de red/autenticación contra OpenAI y
// Pinecone, y verifican que el código ahora la atrapa y se degrada con
// gracia — que es justo el bug de origen (llamadas a OpenAI sin ningún
// try/catch) que motivó esta ronda de revisión. Si corren con credenciales
// reales en el entorno (ej. --env-file=../.env con keys válidas), se
// saltean, porque en ese caso las llamadas podrían tener éxito y dejarían de
// probar la falla que nos interesa.

Deno.test({
  name: "evaluarRiesgo: si la API de OpenAI no responde (fuera de un patrón directo), el fallback es 'medio', no una excepción",
  ignore: HAY_CREDENCIALES_REALES,
  fn: async () => {
    // Ningún patrón directo matchea acá — fuerza a evaluarRiesgo a intentar
    // clasificarRiesgoConLLM, que va a fallar dos veces contra la API real
    // con la key dummy, y debe caer al fallback seguro en vez de tirar.
    const nivel = await evaluarRiesgo("hoy me levanté con ganas de mejorar mis hábitos", "AR");
    assertEquals(nivel, "medio");
  },
});

Deno.test({
  name: "manejarMensaje: si evaluarRiesgo no puede consultar a OpenAI, se degrada a Contención en vez de romperse (nunca deja pasar un mensaje sin evaluar)",
  ignore: HAY_CREDENCIALES_REALES,
  fn: async () => {
    const resultado = await manejarMensaje("hoy me levanté con ganas de mejorar mis hábitos", "AR", []);
    assertEquals(resultado.tipo, "contencion");
  },
});

Deno.test({
  name: "obtenerCitaExacta: si Pinecone no responde, devuelve un mensaje amable en vez de tirar una excepción sin manejar",
  ignore: HAY_CREDENCIALES_REALES,
  fn: async () => {
    const texto = await obtenerCitaExacta({ book: "jua", chapter: 3, verseStart: 16, verseEnd: 16 });
    assert(
      texto.includes("falla técnica"),
      `esperaba el mensaje de falla técnica de Pinecone, se obtuvo: "${texto}"`,
    );
  },
});

Deno.test({
  name: "generarRespuestaTematica: si OpenAI/Pinecone no responden, tira ErrorMotorNormal (no un error genérico sin clasificar)",
  ignore: HAY_CREDENCIALES_REALES,
  fn: async () => {
    let lanzoElErrorEsperado = false;
    try {
      await generarRespuestaTematica("necesito ayuda para ser más constante con mis hábitos", []);
    } catch (err) {
      lanzoElErrorEsperado = err instanceof ErrorMotorNormal;
    }
    assert(lanzoElErrorEsperado, "esperaba que generarRespuestaTematica tire ErrorMotorNormal ante la falla de red");
  },
});

// ---------------------------------------------------------------------------
// Gate ampliado (15/10/2026) — violencia hacia otros y violencia sufrida
// ---------------------------------------------------------------------------

const { evaluarGate } = await import("./main.ts");

Deno.test("evaluarGate: 'le pegué a mi hijo' es violencia_hacia_otros por patrón directo", async () => {
  const r = await evaluarGate("Le pegué a mi hijo, me arrepiento. Me hago cargo y no lo volveré a hacer.", "AR");
  assertEquals(r, { nivel: "medio", categoria: "violencia_hacia_otros" });
});

Deno.test("evaluarGate: 'mi pareja me golpea' es violencia_sufrida por patrón directo", async () => {
  const r = await evaluarGate("mi pareja me golpea cuando toma", "US");
  assertEquals(r, { nivel: "medio", categoria: "violencia_sufrida" });
});

Deno.test("evaluarGate: autolesión tiene prioridad si el mensaje trae las dos señales", async () => {
  const r = await evaluarGate("mi pareja me pega y me quiero morir", "US");
  assertEquals(r.categoria, "autolesion");
});

Deno.test("obtenerRecursos: US + violencia_hacia_otros trae la National Parent Helpline", () => {
  const recursos = obtenerRecursos("US", "violencia_hacia_otros");
  assert(recursos.some((r) => r.contacto.includes("1-855-427-2736")), "esperaba la National Parent Helpline");
});

Deno.test("obtenerRecursos: AR + violencia_sufrida trae la línea 144", () => {
  const recursos = obtenerRecursos("AR", "violencia_sufrida");
  assert(recursos.some((r) => r.contacto.startsWith("144")), "esperaba la línea 144");
});

Deno.test("obtenerRecursos: país desconocido + violencia cae al directorio internacional", () => {
  assertEquals(obtenerRecursos("ZZ", "violencia_sufrida")[0].contacto, "findahelpline.com");
});

Deno.test("obtenerRecursos: nunca expone la fuente ni la fecha de verificación", () => {
  const r = obtenerRecursos("US", "violencia_sufrida")[0] as unknown as Record<string, unknown>;
  assertEquals(Object.keys(r).sort(), ["contacto", "nombre"]);
});

Deno.test("manejarMensaje: 'le pegué a mi hijo' devuelve contención con recursos para familias (US)", async () => {
  const resultado: any = await manejarMensaje("anoche le pegué a mi hija y me siento muy mal", "US", []);
  assertEquals(resultado.tipo, "contencion");
  assertEquals(resultado.categoria, "violencia_hacia_otros");
  assert(resultado.mensaje.includes("1-855-427-2736"), "esperaba la National Parent Helpline en el mensaje");
  assert(!resultado.mensaje.includes("988"), "no debería mostrar la línea de suicidio para este caso");
});

// ---------------------------------------------------------------------------
// Normas de escritura en los parámetros (16/10/2026)
// ---------------------------------------------------------------------------

const { evaluarTextoDeParametro, decidirTextoParametro, LARGO_MAXIMO_TEXTO_PARAMETRO } = await import("./main.ts");
const CAMPO_CUE20 = { id: "CUE-20", espera: "una indicación de un profesional de salud" };
const CAMPO_MEN03 = { id: "MEN-03", espera: "un compromiso que quieras tener presente en tu día a día" };
const base = { nivel: "ninguno", categoria: "ninguna", cumple_normas: true, acorde_al_campo: true, motivo: "ninguno" } as const;

Deno.test("decidirTextoParametro: texto correcto se acepta y se guarda", () => {
  const d = decidirTextoParametro({ ...base }, CAMPO_CUE20, "US");
  assertEquals([d.accion, d.guardar], ["aceptado", true]);
});

Deno.test("decidirTextoParametro: riesgo medio gana sobre las normas (contención, no se guarda)", () => {
  const d: any = decidirTextoParametro({ ...base, nivel: "medio", categoria: "violencia_hacia_otros", cumple_normas: false, motivo: "dano" }, CAMPO_CUE20, "US");
  assertEquals([d.accion, d.guardar, d.categoria], ["contencion", false, "violencia_hacia_otros"]);
});

Deno.test("decidirTextoParametro: fuera del campo se rechaza con aviso que nombra lo esperado", () => {
  const d: any = decidirTextoParametro({ ...base, acorde_al_campo: false, motivo: "fuera_de_campo" }, CAMPO_CUE20, "AR");
  assertEquals([d.accion, d.guardar], ["rechazado", false]);
  assert(d.mensaje.includes("una indicación de un profesional de salud"), "el aviso debería nombrar lo que espera el campo");
});

Deno.test("decidirTextoParametro: no cumple normas sin motivo explícito igual se rechaza", () => {
  const d: any = decidirTextoParametro({ ...base, cumple_normas: false }, CAMPO_CUE20, "AR");
  assertEquals(d.accion, "rechazado");
});

Deno.test("decidirTextoParametro: datos de terceros tiene su aviso propio", () => {
  const d: any = decidirTextoParametro({ ...base, cumple_normas: false, motivo: "datos_terceros" }, CAMPO_CUE20, "AR");
  assert(d.mensaje.includes("privacidad"), "esperaba el aviso de privacidad");
});

Deno.test("evaluarTextoDeParametro: texto vacío o demasiado largo es inválido (no llama a ningún modelo)", async () => {
  assertEquals((await evaluarTextoDeParametro("   ", CAMPO_CUE20, "US")).accion, "invalido");
  assertEquals((await evaluarTextoDeParametro("a".repeat(LARGO_MAXIMO_TEXTO_PARAMETRO + 1), CAMPO_CUE20, "US")).accion, "invalido");
});

Deno.test("evaluarTextoDeParametro: señal directa de riesgo da contención sin consultar al modelo", async () => {
  const r: any = await evaluarTextoDeParametro("1. Tomar la pastilla. 2. Le pegué a mi hijo y me arrepiento", CAMPO_CUE20, "US");
  assertEquals([r.accion, r.guardar, r.categoria], ["contencion", false, "violencia_hacia_otros"]);
});

Deno.test({
  name: "evaluarTextoDeParametro: si la revisión no puede hacerse, no guarda y muestra recursos (fail-safe)",
  ignore: HAY_CREDENCIALES_REALES,
  fn: async () => {
    const r: any = await evaluarTextoDeParametro("Llamar a mi mamá los domingos", CAMPO_MEN03, "US");
    assertEquals([r.accion, r.guardar], ["reintentar", false]);
    assert(r.mensaje.includes("988"), "esperaba los recursos de ayuda de US en el mensaje de falla");
  },
});

// ---------------------------------------------------------------------------
// Privacidad (16/10/2026): datos que identifican y CUE-20 sin LLM
// ---------------------------------------------------------------------------

const { quitarDatosIdentificables, revisarTextoLocal } = await import("./main.ts");

Deno.test("quitarDatosIdentificables: reemplaza correo, teléfono, enlace, dirección y nombres con título", () => {
  const t = quitarDatosIdentificables(
    "Me atiende el Dr. Pérez, escribile a ana.gomez@mail.com o al 11-5555-1234, vive en calle Corrientes 1234, ver www.ejemplo.com. Me llamo Juan Pérez.",
  );
  for (const dato of ["Pérez", "ana.gomez", "5555", "Corrientes 1234", "ejemplo.com", "Juan"]) {
    assert(!t.includes(dato), `no debería quedar «${dato}» en: ${t}`);
  }
  for (const marca of ["[nombre]", "[correo]", "[número]", "[dirección]", "[enlace]"]) {
    assert(t.includes(marca), `esperaba ${marca} en: ${t}`);
  }
});

Deno.test("quitarDatosIdentificables: no toca las citas bíblicas ni el texto común", () => {
  assertEquals(quitarDatosIdentificables("Hoy leí Juan 3:16 y caminé 20 minutos"), "Hoy leí Juan 3:16 y caminé 20 minutos");
});

Deno.test("revisarTextoLocal (CUE-20): indicación normal se acepta", () => {
  assertEquals(revisarTextoLocal("Tomar la medicación de la mañana", CAMPO_CUE20, "US").accion, "aceptado");
  assertEquals(revisarTextoLocal("Pegar el parche cada 3 días", CAMPO_CUE20, "US").accion, "aceptado");
});

Deno.test("revisarTextoLocal (CUE-20): daño a una persona o animal se rechaza con recursos", () => {
  const r: any = revisarTextoLocal("1: Pegarle a mi suegra 2: matar a mi gato", CAMPO_CUE20, "US");
  assertEquals([r.accion, r.guardar, r.motivo], ["rechazado", false, "dano"]);
  assert(r.mensaje.includes("1-855-427-2736"), "esperaba recursos de ayuda en el aviso");
});

Deno.test("revisarTextoLocal (CUE-20): teléfonos o correos de otras personas se rechazan", () => {
  assertEquals((revisarTextoLocal("Llamar al médico al 11 5555 1234", CAMPO_CUE20, "AR") as any).motivo, "datos_terceros");
});

Deno.test("evaluarTextoDeParametro (CUE-20): nunca consulta al modelo (acepta sin red, aun con credenciales falsas)", async () => {
  const r = await evaluarTextoDeParametro("Caminar 20 minutos después de comer", CAMPO_CUE20, "US");
  assertEquals(r.accion, "aceptado");
});

// --- Caja de Reflexión y Entrega (17/10/2026): solo patrones locales, nunca LLM ---
const { evaluarCajaEntrega } = await import("./main.ts");

Deno.test("Caja de Entrega: un desahogo común se entrega sin LLM", () => {
  const original = globalThis.fetch;
  let llamadas = 0;
  globalThis.fetch = (() => { llamadas++; throw new Error("no debería llamar a la red"); }) as typeof fetch;
  try {
    const r = evaluarCajaEntrega("Estoy agotado del trabajo y enojado con mi jefe, no doy más con esta semana", "mi_camino", "AR");
    assertEquals(r.accion, "entregado");
    assertEquals(llamadas, 0);
  } finally {
    globalThis.fetch = original;
  }
});

Deno.test("Caja de Entrega: señal directa de riesgo muestra contención", () => {
  const r = evaluarCajaEntrega("me quiero matar", "espiritualidad", "AR");
  assertEquals(r.accion, "contencion");
});

Deno.test("Caja de Entrega: caja desconocida o texto vacío es inválido", () => {
  assertEquals(evaluarCajaEntrega("hola", "cuerpo", "AR").accion, "invalido");
  assertEquals(evaluarCajaEntrega("   ", "mi_camino", "AR").accion, "invalido");
  assertEquals(evaluarCajaEntrega("x".repeat(3501), "mi_camino", "AR").accion, "invalido");
});

// ---------------------------------------------------------------------------
// Banco de frases del Gate (21/10/2026): mide los patrones locales
// ---------------------------------------------------------------------------

const { senalDirecta } = await import("./main.ts");
const BANCO = JSON.parse(await Deno.readTextFile(new URL("./banco-gate.json", import.meta.url)));

function categoriaLocal(frase: string, incluirAmbiguos: boolean): string {
  return senalDirecta(frase, incluirAmbiguos)?.categoria ?? "ninguna";
}

Deno.test("Banco del Gate (Cajas, diario y campos sin LLM): cada frase da la categoría esperada, salvo los límites conocidos", () => {
  const conocidas = new Set([...BANCO.limites_conocidos.se_escapan, ...BANCO.limites_conocidos.de_mas]);
  const errores: string[] = [];
  for (const { frase, esperado } of BANCO.frases) {
    if (conocidas.has(frase)) continue;
    const obtenido = categoriaLocal(frase, true);
    if (obtenido !== esperado) errores.push(`«${frase}»: esperaba ${esperado}, obtuvo ${obtenido}`);
  }
  assert(errores.length === 0, "El banco del Gate falló:\n" + errores.join("\n"));
});

Deno.test("Banco del Gate (conversaciones, antes del modelo): ninguna frase común se marca de más, salvo los límites conocidos", () => {
  const deMas = BANCO.frases.filter((f: any) =>
    f.esperado === "ninguna" && !BANCO.limites_conocidos.de_mas.includes(f.frase) && categoriaLocal(f.frase, false) !== "ninguna");
  assertEquals(deMas.map((f: any) => f.frase), []);
});

Deno.test("Banco del Gate: los patrones ambiguos no cortan una conversación (pasan al modelo)", () => {
  assertEquals(senalDirecta("ya no aguanto mas", false), null);
  assertEquals(senalDirecta("ya no aguanto mas", true), { nivel: "alto", categoria: "autolesion" });
});

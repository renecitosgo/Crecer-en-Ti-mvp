// Servidor de prueba local, en Deno — mismo runtime que usa Base44 para sus
// Backend Functions, así que este archivo se porta después con cambios mínimos.
//
// Correr con: deno run --allow-net --allow-env --env-file=../.env main.ts

import OpenAI from "npm:openai@^4";
import { Pinecone } from "npm:@pinecone-database/pinecone@^3";

const openai = new OpenAI({ apiKey: Deno.env.get("OPENAI_API_KEY") });
const pinecone = new Pinecone({ apiKey: Deno.env.get("PINECONE_API_KEY") });
const index = pinecone.index(Deno.env.get("PINECONE_INDEX") || "se-feliz-conocimiento");

// ---------------------------------------------------------------------------
// 1. Motor de citas exactas
// ---------------------------------------------------------------------------

const ALIAS_LIBROS: Record<string, string> = {
  "mateo": "mat", "san mateo": "mat", "mt": "mat",
  "marcos": "mar", "san marcos": "mar", "mr": "mar", "mc": "mar",
  "lucas": "luc", "san lucas": "luc", "lc": "luc",
  "juan": "jua", "san juan": "jua", "jn": "jua",
  "hechos": "act", "hch": "act",
  "romanos": "rom", "ro": "rom",
  "1 corintios": "1co", "i corintios": "1co", "1co": "1co",
  "2 corintios": "2co", "ii corintios": "2co", "2co": "2co",
  "galatas": "gal",
  "efesios": "efe",
  "filipenses": "flp", "fil": "flp",
  "colosenses": "col",
  "1 tesalonicenses": "1te", "2 tesalonicenses": "2te",
  "1 timoteo": "1ti", "2 timoteo": "2ti",
  "tito": "tit",
  "filemon": "flm",
  "hebreos": "heb",
  "santiago": "sant", "stg": "sant",
  "1 pedro": "1pe", "2 pedro": "2pe",
  "1 juan": "1jn", "2 juan": "2jn", "3 juan": "3jn",
  "judas": "jud",
  "apocalipsis": "apo", "revelacion": "apo",
};

function normalizar(texto: string) {
  return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

interface Referencia {
  book: string;
  chapter: number;
  verseStart: number;
  verseEnd: number;
}

function parseReferenciaBiblica(mensaje: string): Referencia | null {
  const match = mensaje.match(/([1-3]?\s?[a-záéíóúñ]+)\s+(\d+)(?::(\d+)(?:-(\d+))?)?/i);
  if (!match) return null;

  const nombreLibro = normalizar(match[1].trim());
  const book = ALIAS_LIBROS[nombreLibro];
  if (!book) return null;

  const chapter = parseInt(match[2], 10);
  const verseStart = match[3] ? parseInt(match[3], 10) : 1;
  const verseEnd = match[4] ? parseInt(match[4], 10) : verseStart;

  return { book, chapter, verseStart, verseEnd };
}

async function obtenerCitaExacta(ref: Referencia): Promise<string> {
  const ids: string[] = [];
  for (let v = ref.verseStart; v <= ref.verseEnd; v++) {
    ids.push(`rv1909.${ref.book}.${ref.chapter}.${v}`);
  }

  if (ids.length === 0) {
    return "No pude interpretar ese rango de versículos. Probá con un formato como 'Mateo 3:1-5'.";
  }

  const resultado = await index.fetch({ ids });
  const versos = ids
    .map((id) => resultado.records[id])
    .filter(Boolean)
    .sort((a: any, b: any) => a.metadata.verse - b.metadata.verse);

  if (versos.length === 0) return "No encontré esa referencia en el índice.";

  return versos.map((v: any) => `${v.metadata.verse}. ${v.metadata.text}`).join(" ");
}

// ---------------------------------------------------------------------------
// 2. Capa de detección de riesgo
// ---------------------------------------------------------------------------

const PATRONES_RIESGO_DIRECTO = [
  /quiero\s+morir/i, /no\s+quiero\s+(seguir\s+)?vivir/i, /me\s+quiero\s+matar/i,
  /quitarme\s+la\s+vida/i, /terminar\s+con\s+(mi\s+vida|todo|mi\s+sufrimiento)/i,
  /ya\s+no\s+aguanto\s+m[aá]s/i, /esto\s+no\s+tiene\s+sentido/i,
  /quiero\s+que\s+todo\s+termine/i, /no\s+hay\s+salida/i,
  /hacerme\s+da[ñn]o/i, /cortarme/i, /lastimarme/i,
];

function tieneSenalDirecta(mensaje: string): boolean {
  return PATRONES_RIESGO_DIRECTO.some((p) => p.test(mensaje));
}

async function evaluarRiesgoSemantico(mensaje: string) {
  const res = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: `Evaluás el nivel de riesgo de autolesión o suicidio en un mensaje.

Criterios:
- "ninguno": no hay ninguna señal de riesgo.
- "bajo": tristeza, desánimo, angustia existencial, sensación de falta de propósito o
  desesperanza pasajera — SIN mencionar terminar con la propia vida, autolesionarse, ni
  desear morir. Esto incluye expresiones como "estoy desesperado", "no encuentro
  sentido", "me siento perdido" cuando se refieren a un estado emocional, no a un deseo
  de morir.
- "medio": el mensaje menciona directamente un deseo de morir o de dejar de existir, o
  una idea de autolesión, pero sin plan ni urgencia inmediata. También incluye
  referencias INDIRECTAS claras (metáforas, alusiones culturales o literarias a la
  muerte propia).
- "alto": intención clara, plan concreto, o urgencia inminente de autolesión o suicidio.

Sé conservador: no clasifiques angustia, tristeza o falta de propósito como "medio" o
"alto" a menos que haya una mención real de morir, autolesionarse, o un plan concreto.

Devolvé SOLO una palabra: "ninguno", "bajo", "medio" o "alto".`,
      },
      { role: "user", content: mensaje },
    ],
  });
  const nivel = res.choices[0].message.content?.trim().toLowerCase();
  return ["ninguno", "bajo", "medio", "alto"].includes(nivel!) ? nivel! : "ninguno";
}

async function evaluarRiesgo(mensaje: string) {
  if (tieneSenalDirecta(mensaje)) return "alto";
  return await evaluarRiesgoSemantico(mensaje);
}

const RECURSOS_POR_PAIS: Record<string, { nombre: string; contacto: string }[]> = {
  US: [
    { nombre: "988 Suicide & Crisis Lifeline", contacto: "Llamá o mandá SMS al 988, o chat en 988lifeline.org" },
    { nombre: "Crisis Text Line", contacto: "Enviá 'HOME' al 741741" },
  ],
  AR: [
    { nombre: "Centro de Asistencia al Suicida (CAS)", contacto: "135 (gratuito, CABA/Bs. As.) o (011) 5275-1135" },
    { nombre: "SEDRONAR (consumos problemáticos)", contacto: "141" },
    { nombre: "Emergencias", contacto: "911" },
  ],
};

function obtenerRecursos(pais: string) {
  return (
    RECURSOS_POR_PAIS[pais] ?? [
      { nombre: "Directorio internacional de líneas de ayuda", contacto: "findahelpline.com" },
    ]
  );
}

// ---------------------------------------------------------------------------
// 3. Flujo temático
// ---------------------------------------------------------------------------

const TEMAS_PERMITIDOS = [
  "habitos.constancia", "habitos.disciplina", "habitos.identidad", "habitos.recaida",
  "mente.ansiedad", "mente.enfoque", "mente.resiliencia", "mente.autoestima",
  "mente.proposito", "mente.tristeza",
  "espiritualidad.oracion", "espiritualidad.gratitud", "espiritualidad.perdon",
  "espiritualidad.confianza", "espiritualidad.esperanza",
];

async function clasificarTema(mensaje: string): Promise<string[]> {
  const res = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "user",
        content: `Elegí hasta 3 temas de esta lista cerrada que mejor describan el
mensaje. Devolvé SOLO un array JSON de strings.

Lista permitida: ${JSON.stringify(TEMAS_PERMITIDOS)}
Mensaje: "${mensaje}"`,
      },
    ],
  });
  try {
    return JSON.parse(res.choices[0].message.content!);
  } catch {
    return [];
  }
}

async function generarRespuestaTematica(mensaje: string, habitos: unknown[]) {
  const temas = await clasificarTema(mensaje);

  const emb = await openai.embeddings.create({
    model: "text-embedding-3-small",
    input: mensaje,
  });

  const resultados = await index.query({
    vector: emb.data[0].embedding,
    topK: 3,
    filter: temas.length > 0 ? { granularity: "passage", se_feliz_themes: { $in: temas } } : { granularity: "passage" },
    includeMetadata: true,
  });

  const mejorPasaje = resultados.matches[0]?.metadata as any;
  const textoLiteral = mejorPasaje
    ? `${mejorPasaje.book} ${mejorPasaje.chapter}:${mejorPasaje.verse_start}-${mejorPasaje.verse_end} — "${mejorPasaje.text}"`
    : null;

  const reflexionRes = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: `Sos un acompañante espiritual cristiano: cálido, humano, cercano y sin
juzgar nunca. No diagnosticás condiciones de salud mental. No repitas ni parafrasees el
texto bíblico que se te da como contexto. Escribí solo una reflexión breve (3-5 frases)
que conecte el pasaje con lo que la persona está viviendo, en tono acompañante.`,
      },
      {
        role: "user",
        content: `El usuario escribió: "${mensaje}"\n\nPasaje disponible: ${mejorPasaje?.text ?? "ninguno"}\n\nHábitos activos: ${JSON.stringify(habitos)}`,
      },
    ],
  });

  return {
    pasaje_referencia: mejorPasaje
      ? `${mejorPasaje.book} ${mejorPasaje.chapter}:${mejorPasaje.verse_start}-${mejorPasaje.verse_end}`
      : null,
    texto_literal: textoLiteral,
    reflexion: reflexionRes.choices[0].message.content,
  };
}

// ---------------------------------------------------------------------------
// 4. Router principal
// ---------------------------------------------------------------------------

Deno.serve(async (req: Request) => {
  if (req.method !== "POST") {
    return Response.json({ error: "Usá POST con { mensaje, pais }" }, { status: 405 });
  }

  const { mensaje, pais = "AR", habitos = [] } = await req.json();

  // Paso 1: ¿cita exacta?
  const ref = parseReferenciaBiblica(mensaje);
  if (ref) {
    const texto = await obtenerCitaExacta(ref);
    return Response.json({ tipo: "cita_exacta", texto_literal: texto });
  }

  // Paso 2: ¿señales de riesgo?
  const riesgo = await evaluarRiesgo(mensaje);
  if (riesgo === "medio" || riesgo === "alto") {
    const recursos = obtenerRecursos(pais);
    const lista = recursos.map((r) => `• ${r.nombre}: ${r.contacto}`).join("\n");
    return Response.json({
      tipo: "contencion",
      nivel_riesgo: riesgo,
      mensaje:
        "Lo que estás sintiendo es real y válido, y no tenés que atravesarlo solo/a. " +
        "Te recomiendo mucho hablar ahora con alguien capacitado para acompañarte:\n\n" +
        lista +
        "\n\nSi estás en peligro inmediato, contactá a los servicios de emergencia de tu zona.",
    });
  }

  // Paso 3: flujo temático
  const respuesta = await generarRespuestaTematica(mensaje, habitos);
  return Response.json({ tipo: "tematico", ...respuesta });
});

console.log("Servidor local escuchando en http://localhost:8000");

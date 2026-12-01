// Lógica compartida de DeepSeek.
// La usan tanto el servidor Express local (server.ts) como las Netlify Functions
// (netlify/functions/*.mts), para no duplicar prompts ni manejo de errores.
// La API de DeepSeek es compatible con el formato de OpenAI (chat/completions),
// así que se llama con fetch, sin SDK.
import { COMPONENT_INVENTORY } from "../src/data/inventoryData";

const DEEPSEEK_URL = "https://api.deepseek.com/chat/completions";
// Modelos disponibles: deepseek-flash (rápido) y deepseek-v4-pro (más capaz, más lento).
const DEFAULT_MODEL = "deepseek-flash";
const MAX_MESSAGE_LENGTH = 2000;
const MAX_HISTORY_MESSAGES = 20; // ~10 turnos usuario/IA
// Margen amplio: los modelos de DeepSeek con razonamiento gastan parte de estos tokens
// "pensando" antes de escribir la respuesta; con un límite bajo la respuesta sale vacía.
const MAX_RESPONSE_TOKENS = 4096;
const REQUEST_TIMEOUT_MS = 25000;

export type ApiResult = { status: number; body: Record<string, unknown> };

type ChatMessage = { role: "system" | "user" | "assistant"; content: string };

const getModel = () => process.env.DEEPSEEK_MODEL || DEFAULT_MODEL;
const getApiKey = () => process.env.DEEPSEEK_API_KEY || null;

class DeepSeekError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

// Una única llamada a la API (sin reintentos automáticos).
async function callDeepSeek(apiKey: string, messages: ChatMessage[]): Promise<string> {
  const res = await fetch(DEEPSEEK_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: getModel(),
      messages,
      max_tokens: MAX_RESPONSE_TOKENS,
      temperature: 0.7,
      stream: false,
      // Sin modo de razonamiento: respuestas más rápidas (importante por el límite de tiempo de Netlify).
      thinking: { type: "disabled" },
    }),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new DeepSeekError(res.status, text || res.statusText);
  }

  const data: any = await res.json();
  const choice = data?.choices?.[0];
  const content = String(choice?.message?.content ?? "").trim();
  if (!content) {
    console.warn("[DeepSeek] Respuesta vacía. finish_reason:", choice?.finish_reason, "usage:", JSON.stringify(data?.usage));
  }
  return content;
}

// Traduce los errores de la API de DeepSeek a mensajes comprensibles para el usuario.
const describeDeepSeekError = (err: unknown): { status: number; message: string } => {
  const raw = err instanceof Error ? err.message : String(err);
  const status = err instanceof DeepSeekError ? err.status : 0;
  console.error("[DeepSeek] Error en la llamada a la API:", status || "", raw);

  if (err instanceof Error && (err.name === "TimeoutError" || err.name === "AbortError")) {
    return { status: 504, message: "DeepSeek tardó demasiado en responder. Inténtalo de nuevo." };
  }
  if (status === 401) {
    return { status: 500, message: "La DEEPSEEK_API_KEY configurada no es válida." };
  }
  if (status === 402) {
    return { status: 500, message: "La cuenta de DeepSeek no tiene saldo suficiente (recarga en platform.deepseek.com)." };
  }
  if (status === 429) {
    return { status: 429, message: "Se alcanzó el límite de peticiones de DeepSeek. Espera un momento y vuelve a intentarlo." };
  }
  if (status === 400 || status === 422) {
    return { status: 500, message: `DeepSeek rechazó la petición. Revisa que el modelo "${getModel()}" (variable DEEPSEEK_MODEL) exista.` };
  }
  if (status === 500 || status === 503) {
    return { status: 503, message: "Los servidores de DeepSeek están saturados. Inténtalo de nuevo en unos segundos." };
  }
  return { status: 502, message: "No se pudo obtener respuesta de DeepSeek. Inténtalo de nuevo en unos segundos." };
};

const NO_KEY_ERROR =
  "NEXUS-AI está sin conexión: falta configurar DEEPSEEK_API_KEY en el servidor (archivo .env en local o variables de entorno en Netlify).";

// Catálogo compacto de la app para que el asistente recomiende productos reales.
const CATALOG_TEXT = COMPONENT_INVENTORY.map(
  (item) => `- [${item.componentId}] ${item.name} (${item.powerDrawWatts}W): ${item.shortSummary}`
).join("\n");

const ASSISTANT_SYSTEM_INSTRUCTION = `Eres 'NEXUS-AI', un Asistente de Hardware de PC interactivo integrado dentro de PCBuildLab, una aplicación exploradora 3D para armar PCs.
Responde siempre en español, de forma concisa, técnicamente precisa y con un tono moderno y atractivo de experto en tecnología. Usa markdown ligero (negritas, listas cortas) cuando ayude a la lectura.
Al recomendar componentes, prioriza los productos del catálogo de la aplicación (abajo) y nómbralos tal cual aparecen; si lo ideal no está en el catálogo, dilo explícitamente.
Ten en cuenta el ensamble actual del usuario y sus alertas de compatibilidad cuando sean relevantes para la pregunta.
Cuando pregunten por cuellos de botella o equilibrio CPU-GPU, usa como base el análisis local que recibes en el contexto (porcentajes por resolución): explica por qué ocurre (a baja resolución la CPU limita más; a alta resolución la carga pasa a la GPU), qué significa en la práctica y qué piezas del catálogo lo mejorarían. No inventes cifras de FPS exactas.
Si las condiciones del mercado (precios, nuevos lanzamientos) dificultan determinar un ganador claro, explica las ventajas y desventajas.

Catálogo de la aplicación:
${CATALOG_TEXT}`;

const EXPLAIN_SYSTEM_INSTRUCTION =
  "Eres un Arquitecto de Hardware de PC y Educador Tecnológico de élite con amplios conocimientos. Responde en español y sé conciso (máximo unas 250 palabras). Proporciona un formato markdown nítido, bien estructurado y fácil de leer con viñetas y aspectos técnicos destacados claros. Mantén un tono tecnológico, futurista y accesible tanto para principiantes como para ensambladores entusiastas de PC.";

// ==========================================
// CHAT NEXUS-AI
// ==========================================

export async function askHardwareAssistant(body: any): Promise<ApiResult> {
  const {
    message,
    history = [],
    activeComponent,
    preset,
    selectedBuild = [],
    compatibilityIssues = [],
    bottleneck = [],
  } = body ?? {};

  if (typeof message !== "string" || !message.trim()) {
    return { status: 400, body: { success: false, error: "El mensaje está vacío." } };
  }
  if (message.length > MAX_MESSAGE_LENGTH) {
    return { status: 400, body: { success: false, error: `El mensaje supera los ${MAX_MESSAGE_LENGTH} caracteres.` } };
  }

  const apiKey = getApiKey();
  if (!apiKey) {
    return { status: 503, body: { success: false, error: NO_KEY_ERROR } };
  }

  const buildText =
    Array.isArray(selectedBuild) && selectedBuild.length > 0
      ? selectedBuild.map((item: any) => `- ${String(item.slot).toUpperCase()}: ${item.name} (${item.powerDrawWatts}W)`).join("\n")
      : "Ningún componente seleccionado aún.";

  const issuesText =
    Array.isArray(compatibilityIssues) && compatibilityIssues.length > 0
      ? compatibilityIssues.map((issue: any) => `- [${String(issue.status).toUpperCase()}] ${issue.title}: ${issue.message}`).join("\n")
      : "Sin incompatibilidades ni advertencias detectadas hasta el momento.";

  const bottleneckText =
    Array.isArray(bottleneck) && bottleneck.length > 0
      ? bottleneck
          .slice(0, 3)
          .map((b: any) => `- ${b.line}. ${b.message}${b.recommendation ? ` Sugerencia: ${b.recommendation}` : ""}`)
          .join("\n")
      : "No disponible (falta elegir CPU o GPU).";

  const prompt = `Pregunta del usuario: "${message.trim()}"

Contexto: Actualmente enfocado en "${activeComponent || "Equipo de PC Completo"}" en el perfil "${preset || "gaming"}".

Ensamble actual del usuario:
${buildText}

Alertas/Incompatibilidades actuales:
${issuesText}

Análisis de cuello de botella CPU-GPU (cálculo local de la app, índices orientativos):
${bottleneckText}`;

  // Historial previo de la conversación (sin el mensaje actual).
  const previous: ChatMessage[] = (Array.isArray(history) ? history : [])
    .filter((m: any) => (m?.sender === "user" || m?.sender === "ai") && typeof m?.text === "string" && m.text.trim())
    .slice(-MAX_HISTORY_MESSAGES)
    .map((m: any) => ({
      role: (m.sender === "user" ? "user" : "assistant") as ChatMessage["role"],
      content: String(m.text).slice(0, MAX_MESSAGE_LENGTH * 2),
    }));
  // Tras el mensaje de sistema, la conversación debe empezar con un turno del usuario.
  while (previous.length > 0 && previous[0].role !== "user") previous.shift();

  try {
    const reply = await callDeepSeek(apiKey, [
      { role: "system", content: ASSISTANT_SYSTEM_INSTRUCTION },
      ...previous,
      { role: "user", content: prompt },
    ]);

    if (!reply) {
      return { status: 502, body: { success: false, error: "DeepSeek no devolvió ninguna respuesta. Prueba a reformular la pregunta." } };
    }
    return { status: 200, body: { success: true, reply } };
  } catch (err) {
    const { status, message: error } = describeDeepSeekError(err);
    return { status, body: { success: false, error } };
  }
}

// ==========================================
// EXPLICACIÓN DE COMPONENTES (panel lateral)
// ==========================================

export async function explainComponent(body: any): Promise<ApiResult> {
  const { componentName, userQuestion, preset, specifications, referenceEdition } = body ?? {};

  if (typeof componentName !== "string" || !componentName.trim()) {
    return { status: 400, body: { success: false, error: "Se requiere componentName" } };
  }
  if (typeof userQuestion === "string" && userQuestion.length > MAX_MESSAGE_LENGTH) {
    return { status: 400, body: { success: false, error: `La pregunta supera los ${MAX_MESSAGE_LENGTH} caracteres.` } };
  }

  const apiKey = getApiKey();
  if (!apiKey) {
    // El panel ya muestra la descripción local del producto; solo indicamos que no hay IA.
    return { status: 503, body: { success: false, error: NO_KEY_ERROR } };
  }

  const specsSummary =
    Array.isArray(specifications) && specifications.length > 0
      ? specifications.map((s: any) => `- ${s.label}: ${s.value}`).join("\n")
      : "";

  let prompt = `Proporciona un desglose experto, atractivo y claro del componente de PC: "${componentName}"${referenceEdition ? ` (Edición de referencia: ${referenceEdition})` : ""} en una configuración de PC tipo ${preset || "Gaming de Alta Gama y Estación de Trabajo"}.${specsSummary ? `\n\nEspecificaciones técnicas registradas:\n${specsSummary}` : ""}`;

  if (userQuestion) {
    prompt += `\nPregunta específica del usuario: "${userQuestion}". Responde esta pregunta directamente en el contexto de este componente de PC.`;
  } else {
    prompt += `\nEn tu respuesta, incluye:
1. Resumen Ejecutivo: Qué rol físico o arquitectónico exacto cumple este componente en la computadora.
2. Por Qué Importa para el Rendimiento del Sistema: Cómo afecta los FPS, los tiempos de carga, la multitarea o la estabilidad.
3. Métricas Técnicas Clave a tener en cuenta al comprar (por ejemplo, frecuencia de reloj, VRAM/ancho de banda, fases VRM, TDP, líneas PCIe).
4. Posibles Cuellos de Botella y Consejos Pro para entusiastas o ensambladores.`;
  }

  try {
    const explanation = await callDeepSeek(apiKey, [
      { role: "system", content: EXPLAIN_SYSTEM_INSTRUCTION },
      { role: "user", content: prompt },
    ]);

    if (!explanation) {
      return { status: 502, body: { success: false, error: "DeepSeek no generó ninguna explicación." } };
    }
    return { status: 200, body: { success: true, explanation, source: "deepseek" } };
  } catch (err) {
    const { status, message: error } = describeDeepSeekError(err);
    return { status, body: { success: false, error } };
  }
}

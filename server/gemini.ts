// Lógica compartida de Gemini.
// La usan tanto el servidor Express local (server.ts) como las Netlify Functions
// (netlify/functions/*.mts), para no duplicar prompts ni manejo de errores.
import { GoogleGenAI, type Content } from "@google/genai";
import { COMPONENT_INVENTORY } from "../src/data/inventoryData";

const DEFAULT_MODEL = "gemini-3.6-flash";
const MAX_MESSAGE_LENGTH = 2000;
const MAX_HISTORY_MESSAGES = 20; // ~10 turnos usuario/IA

export type ApiResult = { status: number; body: Record<string, unknown> };

const getModel = () => process.env.GEMINI_MODEL || DEFAULT_MODEL;

const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  return apiKey ? new GoogleGenAI({ apiKey }) : null;
};

// Traduce los errores de la API de Gemini a mensajes comprensibles para el usuario.
const describeGeminiError = (err: unknown): { status: number; message: string } => {
  const raw = err instanceof Error ? err.message : String(err);
  const status = typeof (err as any)?.status === "number" ? (err as any).status : 0;
  console.error("[Gemini] Error en la llamada a la API:", raw);

  if (status === 429 || /RESOURCE_EXHAUSTED|quota/i.test(raw)) {
    return { status: 429, message: "Se alcanzó el límite de uso de la API de Gemini. Espera un momento y vuelve a intentarlo." };
  }
  if (status === 400 && /API key/i.test(raw)) {
    return { status: 500, message: "La GEMINI_API_KEY configurada no es válida." };
  }
  if (status === 403) {
    return { status: 500, message: "La API key no tiene permiso para usar Gemini (revisa la clave en Google AI Studio)." };
  }
  if (status === 404) {
    return { status: 500, message: `El modelo "${getModel()}" no existe o no está disponible. Revisa la variable GEMINI_MODEL.` };
  }
  return { status: 502, message: "No se pudo obtener respuesta de Gemini. Inténtalo de nuevo en unos segundos." };
};

const NO_KEY_ERROR =
  "NEXUS-AI está sin conexión: falta configurar GEMINI_API_KEY en el servidor (archivo .env en local o variables de entorno en Netlify).";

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
  "Eres un Arquitecto de Hardware de PC y Educador Tecnológico de élite con amplios conocimientos. Responde en español. Proporciona un formato markdown nítido, bien estructurado y fácil de leer con viñetas y aspectos técnicos destacados claros. Mantén un tono tecnológico, futurista y accesible tanto para principiantes como para ensambladores entusiastas de PC.";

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

  const ai = getGeminiClient();
  if (!ai) {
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
  const previous: Content[] = (Array.isArray(history) ? history : [])
    .filter((m: any) => (m?.sender === "user" || m?.sender === "ai") && typeof m?.text === "string" && m.text.trim())
    .slice(-MAX_HISTORY_MESSAGES)
    .map((m: any) => ({
      role: m.sender === "user" ? "user" : "model",
      parts: [{ text: String(m.text).slice(0, MAX_MESSAGE_LENGTH * 2) }],
    }));
  // Gemini espera que la conversación empiece con un turno del usuario.
  while (previous.length > 0 && previous[0].role !== "user") previous.shift();

  try {
    const response = await ai.models.generateContent({
      model: getModel(),
      contents: [...previous, { role: "user", parts: [{ text: prompt }] }],
      config: { systemInstruction: ASSISTANT_SYSTEM_INSTRUCTION },
    });

    const reply = response.text?.trim();
    if (!reply) {
      return { status: 502, body: { success: false, error: "Gemini no devolvió ninguna respuesta. Prueba a reformular la pregunta." } };
    }
    return { status: 200, body: { success: true, reply } };
  } catch (err) {
    const { status, message: error } = describeGeminiError(err);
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

  const ai = getGeminiClient();
  if (!ai) {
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
    const response = await ai.models.generateContent({
      model: getModel(),
      contents: prompt,
      config: { systemInstruction: EXPLAIN_SYSTEM_INSTRUCTION },
    });

    const explanation = response.text?.trim();
    if (!explanation) {
      return { status: 502, body: { success: false, error: "Gemini no generó ninguna explicación." } };
    }
    return { status: 200, body: { success: true, explanation, source: "gemini" } };
  } catch (err) {
    const { status, message: error } = describeGeminiError(err);
    return { status, body: { success: false, error } };
  }
}

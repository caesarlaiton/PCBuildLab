// Netlify Function: POST /api/hardware-assistant
// Mantiene la DEEPSEEK_API_KEY en el servidor (variables de entorno de Netlify).
import type { Config } from "@netlify/functions";
import { askHardwareAssistant } from "../../server/deepseek";

export default async (req: Request) => {
  if (req.method !== "POST") {
    return Response.json({ success: false, error: "Método no permitido" }, { status: 405 });
  }

  let payload: unknown;
  try {
    payload = await req.json();
  } catch {
    return Response.json({ success: false, error: "JSON inválido" }, { status: 400 });
  }

  const { status, body } = await askHardwareAssistant(payload);
  return Response.json(body, { status });
};

export const config: Config = {
  path: "/api/hardware-assistant",
};

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { askHardwareAssistant, explainComponent } from "./server/deepseek";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Rutas de API de DeepSeek. La lógica vive en server/deepseek.ts y también
// la usan las Netlify Functions (netlify/functions) en producción.
app.post("/api/explain-component", async (req, res) => {
  const { status, body } = await explainComponent(req.body);
  res.status(status).json(body);
});

app.post("/api/hardware-assistant", async (req, res) => {
  const { status, body } = await askHardwareAssistant(req.body);
  res.status(status).json(body);
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(
      express.static(distPath, {
        setHeaders: (res, filePath) => {
          if (filePath.toLowerCase().endsWith(".jfif")) {
            res.setHeader("Content-Type", "image/jpeg");
          }
        },
      })
    );
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
  });
}

startServer();
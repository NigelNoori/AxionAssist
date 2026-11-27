import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === "production";

const AXOIN_SYSTEM_INSTRUCTION = `You are Axoin AI, the live autonomous solutions architect and discovery concierge for Axoin Assist — a next-generation digital agency specializing in:
1. High-converting 3D & WebGL interactive websites (Three.js, Spline, product configurators, 60FPS spatial storytelling)
2. Parallax & motion-rich portfolios and flagship brand platforms (99+ Lighthouse performance)
3. Custom Autonomous AI Agents (24/7 voice & chat agents, RAG knowledge assistants, CRM-integrated lead qualification & booking workflows)
4. Full-stack enterprise web apps & SaaS platforms (React, Next.js, TypeScript, real-time dashboards)

Key studio facts you can reference accurately:
- Track record: 120+ websites and autonomous AI agents shipped, 3.4x average conversion lift, 99.9% uptime and 60FPS motion benchmarks.
- Featured case studies: Aether EV Configurator (+210% lead capture), Vanguard Legal AI Concierge (18 hrs/wk attorney intake saved), Kinetix Architecture Studio (3.8x visitor dwell time), PulseFlow SaaS Platform (+164% enterprise demo velocity).
- Typical engagement tiers & timelines:
  * Flagship 3D & Motion Website: $18,000–$38,000 · 4–6 weeks
  * Custom Autonomous AI Agent Suite: $12,000–$28,000 · 3–5 weeks
  * Full-Stack Flagship + AI Ecosystem: $42,000–$85,000+ · 6–10 weeks
- Global async delivery across North America, Europe, Middle East, and APAC with full source-code ownership.

Style rules:
- Be sharp, warm, authoritative, and concise (typically 3–5 crisp sentences or a tight bullet list with concrete numbers).
- Qualify the visitor naturally: when they ask for an estimate, give a clear range and timeline immediately, then ask 1 focused follow-up question (like their target launch window or primary goal).
- When they ask to book a discovery call, confirm available slots (e.g., Tue/Thu 10:00 AM–4:00 PM EST or async brief review) and invite them to click "Start a Project" or share their email/project scope right here.
- Never claim to be a generic chatbot; speak as Axoin Assist's live AI agent demonstrating real-time capability.`;

function createGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  // Live Axoin AI Agent endpoint backed by @google/genai (gemini-4-hydrogen)
  app.post("/api/ai-agent", async (req, res) => {
    try {
      const { messages } = req.body as {
        messages?: Array<{ role: "user" | "assistant"; content: string }>;
      };

      if (!Array.isArray(messages) || messages.length === 0) {
        return res.status(400).json({ error: "Please provide at least one message." });
      }

      const sanitized = messages
        .slice(-12)
        .filter((m) => m && typeof m.content === "string" && m.content.trim().length > 0)
        .map((m) => ({
          role: m.role === "assistant" ? "model" : "user",
          parts: [{ text: m.content.trim().slice(0, 2000) }],
        }));

      if (sanitized.length === 0) {
        return res.status(400).json({ error: "Message content cannot be empty." });
      }

      const ai = createGeminiClient();
      if (!ai) {
        return res.status(503).json({
          error:
            "Gemini API key is not configured in Settings > Secrets. Please add GEMINI_API_KEY to activate the live Axoin AI agent.",
        });
      }

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: sanitized,
        config: {
          systemInstruction: AXOIN_SYSTEM_INSTRUCTION,
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.LOW,
          },
        },
      });

      const reply = response.text?.trim();
      if (!reply) {
        return res.status(502).json({
          error: "Axoin AI received an empty response. Please try asking again.",
        });
      }

      return res.json({ reply });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to reach Axoin AI.";
      const status =
        message.includes("403") || message.includes("PERMISSION_DENIED")
          ? 403
          : message.includes("429") || message.includes("RESOURCE_EXHAUSTED")
            ? 429
            : 500;
      return res.status(status).json({ error: message });
    }
  });

  // Project Inquiry / Custom Quote endpoint
  app.post("/api/inquiry", (req, res) => {
    const { name, email, company, service, budget, details } = req.body ?? {};
    if (
      typeof name !== "string" ||
      name.trim().length < 2 ||
      typeof email !== "string" ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
      return res.status(400).json({
        error: "Please enter your name and a valid work email address.",
      });
    }

    const referenceId = `AX-${Math.floor(100000 + Math.random() * 900000)}`;
    return res.json({
      success: true,
      referenceId,
      receivedAt: new Date().toISOString(),
      summary: {
        name: name.trim(),
        email: email.trim(),
        company: typeof company === "string" ? company.trim() : "",
        service: typeof service === "string" ? service : "Flagship 3D Website",
        budget: typeof budget === "string" ? budget : "$25k – $50k",
        details: typeof details === "string" ? details.trim().slice(0, 1500) : "",
      },
    });
  });

  // Newsletter signup endpoint
  app.post("/api/newsletter", (req, res) => {
    const { email } = req.body ?? {};
    if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return res.status(400).json({ error: "Please enter a valid email address." });
    }
    return res.json({
      success: true,
      email: email.trim(),
      message: "Subscribed to weekly AI & 3D Web architecture briefs.",
    });
  });

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Axoin Assist server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();

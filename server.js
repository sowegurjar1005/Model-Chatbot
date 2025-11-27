import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import Groq from "groq-sdk";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { exec } from "child_process";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const HISTORY_FILE = path.join(__dirname, "chat_history.json");

// Available models from Groq (keep this list in sync with what your account supports)
// Remove models you don't have access to. You can override the default
// fallback model by setting the `DEFAULT_MODEL` env var.
const AVAILABLE_MODELS = [
  "llama-3.3-70b-versatile",
  "llama-3.1-8b-instant",
];

const DEFAULT_MODEL = process.env.DEFAULT_MODEL || AVAILABLE_MODELS[0];

// Load chat history
function loadHistory() {
  try {
    if (fs.existsSync(HISTORY_FILE)) {
      return JSON.parse(fs.readFileSync(HISTORY_FILE, "utf-8"));
    }
  } catch (err) {
    console.log("Error loading history:", err.message);
  }
  return [];
}

// Save chat history
function saveHistory(history) {
  try {
    fs.writeFileSync(HISTORY_FILE, JSON.stringify(history, null, 2));
  } catch (err) {
    console.log("Error saving history:", err.message);
  }
}

// Get chat history
app.get("/api/history", (req, res) => {
  res.json(loadHistory());
});

// Get available models
app.get("/api/models", (req, res) => {
  res.json(AVAILABLE_MODELS);
});

// Chat endpoint - supports streaming to multiple models
app.post("/api/chat", async (req, res) => {
  try {
    const {
      systemPrompt,
      userPrompt,
      model1,
      model2,
      temperature,
      maxTokens,
      topP,
    } = req.body;

    if (!userPrompt) {
      return res.status(400).json({ error: "userPrompt is required" });
    }

    const messages = [
      {
        role: "system",
        content: systemPrompt || "You are a helpful assistant.",
      },
      { role: "user", content: userPrompt },
    ];

    const settings = {
      temperature: parseFloat(temperature) || 0.7,
      max_tokens: parseInt(maxTokens) || 1024,
      top_p: parseFloat(topP) || 1.0,
    };

    // Validate requested models; reject if the client asks for a model we don't list
    if (model1 && !AVAILABLE_MODELS.includes(model1)) {
      return res.status(400).json({
        error: `Requested model1 '${model1}' is not available. Use GET /api/models to see supported models.`,
        available: AVAILABLE_MODELS,
      });
    }
    if (model2 && !AVAILABLE_MODELS.includes(model2)) {
      return res.status(400).json({
        error: `Requested model2 '${model2}' is not available. Use GET /api/models to see supported models.`,
        available: AVAILABLE_MODELS,
      });
    }

    const selectedModel1 = model1 || DEFAULT_MODEL;
    const selectedModel2 = model2 || DEFAULT_MODEL;

    // Generate responses from both models in parallel with safe retry
    async function safeCreate(model) {
      try {
        return await groq.chat.completions.create({ model, messages, ...settings });
      } catch (e) {
        const code = e?.error?.error?.code || e?.code || null;
        // If model not found, retry once with DEFAULT_MODEL
        if (code === "model_not_found" || (e.status === 404 && String(e).includes("model_not_found"))) {
          console.warn(`Model '${model}' not available, retrying with DEFAULT_MODEL='${DEFAULT_MODEL}'`);
          if (model === DEFAULT_MODEL) throw e;
          return await groq.chat.completions.create({ model: DEFAULT_MODEL, messages, ...settings });
        }
        throw e;
      }
    }

    const [response1, response2] = await Promise.all([
      safeCreate(selectedModel1),
      safeCreate(selectedModel2),
    ]);

    // Extract responses
    const reply1 = response1?.choices?.[0]?.message?.content || "No response";
    const reply2 = response2?.choices?.[0]?.message?.content || "No response";

    // Save to history
    const history = loadHistory();
    const chatEntry = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      systemPrompt,
      userPrompt,
      model1,
      model2,
      reply1,
      reply2,
      settings,
    };
    history.push(chatEntry);
    saveHistory(history);

    res.json({ reply1, reply2, model1, model2 });
  } catch (err) {
    console.error("Chat error:", err);
    res.status(500).json({ error: err.message || "Unknown error" });
  }
});

// Delete chat history
app.delete("/api/history", (req, res) => {
  try {
    fs.unlinkSync(HISTORY_FILE);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete specific chat entry
app.delete("/api/history/:id", (req, res) => {
  try {
    const history = loadHistory();
    const filteredHistory = history.filter(
      (entry) => entry.id !== parseInt(req.params.id)
    );
    saveHistory(filteredHistory);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3000;
// Bind to HOST if provided (useful in some container/orchestration environments)
const HOST = process.env.HOST || "0.0.0.0";

app.listen(PORT, HOST, () => {
  console.log(`Server running on ${HOST}:${PORT}`);
  // Print a convenient local URL when running locally
  const localUrl = `http://localhost:${PORT}`;
  console.log(`Local URL: ${localUrl}`);

  // Auto-open the default browser only in non-production environments and when NO_OPEN is not set
  try {
    if (process.env.NODE_ENV !== "production" && process.env.NO_OPEN !== "1") {
      const url = localUrl;
      const platform = process.platform;
      const cmd = platform === "win32"
        ? `start "" "${url}"`
        : platform === "darwin"
        ? `open "${url}"`
        : `xdg-open "${url}"`;

      exec(cmd, (err) => {
        if (err) console.error("Failed to open browser:", err.message || err);
      });
    }
  } catch (err) {
    console.error("Error while trying to open browser:", err.message || err);
  }
});

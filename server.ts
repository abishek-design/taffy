import 'dotenv/config';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { PRODUCTS } from './src/data/products.ts';
import {
  buildAssistantSystemInstruction,
  sanitizeAssistantMessages,
  type AssistantCustomerContext,
} from './src/utils/assistantPrompt.ts';

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '256kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/assistant/chat', async (req, res) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        code: 'MISSING_API_KEY',
        error:
          'Gemini API key is not configured yet. Please add GEMINI_API_KEY in Settings > Secrets to start chatting with the Taffykids AI Assistant.',
      });
      return;
    }

    const body = req.body as {
      messages?: unknown;
      customer?: AssistantCustomerContext;
    };
    const messages = sanitizeAssistantMessages(body?.messages);
    const latest = messages[messages.length - 1];

    if (!latest || latest.role !== 'user') {
      res.status(400).json({
        error: 'Please enter a message before sending.',
      });
      return;
    }

    const history = messages.slice(0, -1).map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.text }],
    }));

    const isTransient = (err: unknown) => {
      const status = (err as { status?: unknown })?.status;
      const msg = err instanceof Error ? err.message : String(err);
      return (
        status === 502 ||
        status === 503 ||
        status === 504 ||
        /UNAVAILABLE|high demand|503/i.test(msg)
      );
    };

    try {
      const chat = ai.chats.create({
        model: 'gemini-3.5-flash-lite',
        history,
        config: {
          systemInstruction: buildAssistantSystemInstruction(
            PRODUCTS,
            body?.customer
          ),
          thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL },
        },
      });

      let response;
      const delays = [600, 1400];
      for (let attempt = 0; attempt <= delays.length; attempt++) {
        try {
          response = await chat.sendMessage({ message: latest.text });
          break;
        } catch (err) {
          if (attempt < delays.length && isTransient(err)) {
            await new Promise((resolve) => setTimeout(resolve, delays[attempt]));
            continue;
          }
          throw err;
        }
      }

      const reply = response?.text?.trim();

      if (!reply) {
        res.status(502).json({
          error: 'The assistant returned an empty response. Please try again.',
        });
        return;
      }

      res.json({ reply });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      const status =
        typeof (err as { status?: unknown })?.status === 'number'
          ? (err as { status: number }).status
          : 500;

      if (status === 400 || status === 403 || /API_KEY|PERMISSION_DENIED/i.test(msg)) {
        res.status(status === 403 ? 403 : 400).json({
          error:
            'Your Gemini API key appears invalid or lacks permission. Please verify GEMINI_API_KEY in Settings > Secrets.',
        });
        return;
      }

      if (status === 429 || /RESOURCE_EXHAUSTED/i.test(msg)) {
        res.status(429).json({
          error: 'Assistant is temporarily busy (rate limit reached). Please try again in a moment.',
        });
        return;
      }

      if (isTransient(err)) {
        res.status(503).json({
          error: 'The AI model is experiencing high demand right now. Please click Retry in a few seconds.',
        });
        return;
      }

      console.error('Assistant chat error:', msg);
      res.status(500).json({
        error: 'Unable to reach the Taffykids AI Assistant right now. Please try again shortly.',
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Taffykids server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  parseGoogleTranslatePayload,
  translateTextsWithCache,
  validateTranslateRequest,
  type AllowedTargetLang,
} from './src/utils/translateServerLogic.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const translationCache = new Map<string, string>();

async function fetchGoogleTranslation(
  text: string,
  targetLanguage: AllowedTargetLang
): Promise<string> {
  const url = new URL('https://translate.googleapis.com/translate_a/single');
  url.searchParams.set('client', 'gtx');
  url.searchParams.set('sl', 'en');
  url.searchParams.set('tl', targetLanguage);
  url.searchParams.set('dt', 't');
  url.searchParams.set('q', text);

  const response = await fetch(url.toString(), {
    method: 'GET',
    headers: {
      'User-Agent': 'KruzWebTranslator/1.0',
      Accept: 'application/json',
    },
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    throw new Error(`Upstream translation failed with status ${response.status}`);
  }

  const data: unknown = await response.json();
  return parseGoogleTranslatePayload(data);
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '256kb' }));

  app.post('/api/translate', async (req, res) => {
    const validated = validateTranslateRequest(req.body);
    if (!validated.ok) {
      res.status(400).json({ error: validated.error });
      return;
    }

    if (validated.texts.length === 0) {
      res.json({ translations: {} });
      return;
    }

    try {
      const translations = await translateTextsWithCache(
        validated.texts,
        validated.targetLanguage,
        fetchGoogleTranslation,
        translationCache
      );
      res.json({ translations });
    } catch {
      res.status(502).json({ error: 'Translation service temporarily unavailable.' });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const distIndex = path.resolve(distDir, 'index.html');
    app.use(express.static(distDir, { index: false }));
    app.use((_req, res) => {
      if (fs.existsSync(distIndex)) {
        res.sendFile(distIndex);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Kruz server listening on http://0.0.0.0:${PORT}`);
  });
}

void startServer();

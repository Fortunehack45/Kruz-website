export const ALLOWED_TARGET_LANGUAGES = new Set(['fr', 'es', 'de', 'pt', 'it'] as const);
export type AllowedTargetLang = 'fr' | 'es' | 'de' | 'pt' | 'it';

export const MAX_TEXTS_PER_REQUEST = 100;
export const MAX_TEXT_LENGTH = 2500;
export const MAX_CACHE_ENTRIES = 5000;

export interface ValidatedTranslateRequest {
  ok: true;
  targetLanguage: AllowedTargetLang;
  texts: string[];
}

export interface InvalidTranslateRequest {
  ok: false;
  error: string;
}

export function validateTranslateRequest(
  body: unknown
): ValidatedTranslateRequest | InvalidTranslateRequest {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'Invalid request body.' };
  }

  const record = body as Record<string, unknown>;
  const targetLanguage = record.targetLanguage;
  if (
    typeof targetLanguage !== 'string' ||
    !ALLOWED_TARGET_LANGUAGES.has(targetLanguage as AllowedTargetLang)
  ) {
    return { ok: false, error: 'Unsupported target language.' };
  }

  if (!Array.isArray(record.texts)) {
    return { ok: false, error: 'texts must be an array of strings.' };
  }

  const uniqueTexts: string[] = [];
  const seen = new Set<string>();

  for (const item of record.texts) {
    if (typeof item !== 'string') continue;
    const normalized = item.trim();
    if (!normalized) continue;
    if (normalized.length > MAX_TEXT_LENGTH) {
      return { ok: false, error: 'Text entry exceeds maximum length.' };
    }
    if (!seen.has(normalized)) {
      seen.add(normalized);
      uniqueTexts.push(normalized);
      if (uniqueTexts.length >= MAX_TEXTS_PER_REQUEST) break;
    }
  }

  return {
    ok: true,
    targetLanguage: targetLanguage as AllowedTargetLang,
    texts: uniqueTexts,
  };
}

export function parseGoogleTranslatePayload(payload: unknown): string {
  if (!Array.isArray(payload) || !Array.isArray(payload[0])) {
    return '';
  }
  let combined = '';
  for (const segment of payload[0]) {
    if (Array.isArray(segment) && typeof segment[0] === 'string') {
      combined += segment[0];
    }
  }
  return combined.trim();
}

export function chunkTextsForBatch(
  texts: string[],
  maxBatchItems = 12,
  maxBatchChars = 1600
): string[][] {
  const chunks: string[][] = [];
  let current: string[] = [];
  let currentChars = 0;

  for (const text of texts) {
    // Isolate multi-line strings so newline-delimited batches remain strictly 1-to-1
    if (text.includes('\n')) {
      if (current.length > 0) {
        chunks.push(current);
        current = [];
        currentChars = 0;
      }
      chunks.push([text]);
      continue;
    }

    const addedChars = text.length + (current.length > 0 ? 1 : 0);
    if (
      current.length >= maxBatchItems ||
      (current.length > 0 && currentChars + addedChars > maxBatchChars)
    ) {
      chunks.push(current);
      current = [text];
      currentChars = text.length;
    } else {
      current.push(text);
      currentChars += addedChars;
    }
  }

  if (current.length > 0) {
    chunks.push(current);
  }

  return chunks;
}

export type UpstreamTranslateFn = (
  text: string,
  targetLanguage: AllowedTargetLang
) => Promise<string>;

function setBoundedCache(cache: Map<string, string>, key: string, value: string) {
  if (cache.size >= MAX_CACHE_ENTRIES) {
    const firstKey = cache.keys().next().value;
    if (firstKey !== undefined) {
      cache.delete(firstKey);
    }
  }
  cache.set(key, value);
}

export async function translateTextsWithCache(
  texts: string[],
  targetLanguage: AllowedTargetLang,
  translateUpstream: UpstreamTranslateFn,
  cache: Map<string, string>,
  concurrency = 6
): Promise<Record<string, string>> {
  const result: Record<string, string> = {};
  const missing: string[] = [];

  for (const text of texts) {
    const key = `${targetLanguage}::${text}`;
    const hit = cache.get(key);
    if (hit !== undefined) {
      result[text] = hit;
    } else {
      missing.push(text);
    }
  }

  if (missing.length === 0) {
    return result;
  }

  const chunks = chunkTextsForBatch(missing);
  let nextIdx = 0;

  const processChunk = async (chunk: string[]) => {
    if (chunk.length === 1) {
      const single = chunk[0];
      try {
        const translated = await translateUpstream(single, targetLanguage);
        const finalVal = translated || single;
        setBoundedCache(cache, `${targetLanguage}::${single}`, finalVal);
        result[single] = finalVal;
      } catch {
        result[single] = single;
      }
      return;
    }

    try {
      const joined = chunk.join('\n');
      const translatedBlock = await translateUpstream(joined, targetLanguage);
      const lines = translatedBlock.split('\n');
      if (lines.length === chunk.length && lines.every((l) => l.trim().length > 0)) {
        chunk.forEach((orig, i) => {
          const val = lines[i].trim();
          setBoundedCache(cache, `${targetLanguage}::${orig}`, val);
          result[orig] = val;
        });
        return;
      }
    } catch {
      // Fall back to per-item translation below
    }

    await Promise.all(
      chunk.map(async (item) => {
        try {
          const translated = await translateUpstream(item, targetLanguage);
          const finalVal = translated || item;
          setBoundedCache(cache, `${targetLanguage}::${item}`, finalVal);
          result[item] = finalVal;
        } catch {
          result[item] = item;
        }
      })
    );
  };

  const workerCount = Math.min(concurrency, chunks.length);
  const workers = Array.from({ length: workerCount }, async () => {
    while (nextIdx < chunks.length) {
      const idx = nextIdx++;
      await processChunk(chunks[idx]);
    }
  });

  await Promise.all(workers);
  return result;
}

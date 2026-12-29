import test from 'node:test';
import assert from 'node:assert/strict';
import {
  chunkTextsForBatch,
  parseGoogleTranslatePayload,
  translateTextsWithCache,
  validateTranslateRequest,
} from './translateServerLogic.ts';

test('validateTranslateRequest enforces language allowlist, deduplication, and length caps', () => {
  assert.equal(validateTranslateRequest(null).ok, false);
  assert.equal(
    validateTranslateRequest({ targetLanguage: 'xx', texts: ['Hello'] }).ok,
    false
  );
  assert.equal(
    validateTranslateRequest({ targetLanguage: 'fr', texts: 'not-array' }).ok,
    false
  );

  const valid = validateTranslateRequest({
    targetLanguage: 'fr',
    texts: ['  Hello  ', 'Hello', '', 'World'],
  });
  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.equal(valid.targetLanguage, 'fr');
    assert.deepEqual(valid.texts, ['Hello', 'World']);
  }

  const tooLong = validateTranslateRequest({
    targetLanguage: 'es',
    texts: ['a'.repeat(3000)],
  });
  assert.equal(tooLong.ok, false);
});

test('parseGoogleTranslatePayload extracts concatenated segments safely', () => {
  const payload = [
    [
      ['Bonjour. ', 'Hello. '],
      ['Bienvenue sur Kruz.', 'Welcome to Kruz.'],
    ],
    null,
    'en',
  ];
  assert.equal(parseGoogleTranslatePayload(payload), 'Bonjour. Bienvenue sur Kruz.');
  assert.equal(parseGoogleTranslatePayload({}), '');
});

test('chunkTextsForBatch isolates multi-line strings and respects max batch size', () => {
  const chunks = chunkTextsForBatch(['One', 'Two', 'Line A\nLine B', 'Three', 'Four'], 2, 100);
  assert.deepEqual(chunks, [['One', 'Two'], ['Line A\nLine B'], ['Three', 'Four']]);
});

test('translateTextsWithCache uses cache hits, batches misses, and falls back per-item on line mismatch', async () => {
  const cache = new Map<string, string>([['fr::Cached', 'En cache']]);
  let upstreamCalls = 0;

  const res = await translateTextsWithCache(
    ['Cached', 'Hello', 'World'],
    'fr',
    async (text) => {
      upstreamCalls++;
      return text
        .split('\n')
        .map((line) => `[fr] ${line}`)
        .join('\n');
    },
    cache
  );

  assert.equal(upstreamCalls, 1);
  assert.equal(res.Cached, 'En cache');
  assert.equal(res.Hello, '[fr] Hello');
  assert.equal(res.World, '[fr] World');

  // Verify line-mismatch fallback triggers individual calls cleanly
  const cache2 = new Map<string, string>();
  const res2 = await translateTextsWithCache(
    ['Alpha', 'Beta'],
    'es',
    async (text) => {
      if (text.includes('\n')) {
        return 'collapsed-single-line';
      }
      return `[es] ${text}`;
    },
    cache2
  );
  assert.equal(res2.Alpha, '[es] Alpha');
  assert.equal(res2.Beta, '[es] Beta');
});

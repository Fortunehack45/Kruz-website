import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createNativeBrowserTranslator,
  getLanguageCode,
  probeNativeTranslatorAvailability,
  requestServerBatchTranslation,
  shouldSkipTranslation,
  translateString,
  type BrowserTranslatorGlobal,
} from './browserTranslator';

test('getLanguageCode resolves supported languages to BCP-47 codes', () => {
  assert.equal(getLanguageCode('English'), 'en');
  assert.equal(getLanguageCode('Français'), 'fr');
  assert.equal(getLanguageCode('Español'), 'es');
  assert.equal(getLanguageCode('Deutsch'), 'de');
  assert.equal(getLanguageCode('Português'), 'pt');
  assert.equal(getLanguageCode('Italiano'), 'it');
});

test('createNativeBrowserTranslator uses W3C window.Translator API when available', async () => {
  let calledWith: { sourceLanguage: string; targetLanguage: string } | null = null;
  const mockGlobal: BrowserTranslatorGlobal = {
    Translator: {
      availability: async () => 'available',
      create: async (opts) => {
        calledWith = {
          sourceLanguage: opts.sourceLanguage,
          targetLanguage: opts.targetLanguage,
        };
        return {
          translate: async (text: string) => `[native-fr] ${text}`,
        };
      },
    },
  };

  const translator = await createNativeBrowserTranslator('fr', mockGlobal);
  assert.ok(translator);
  assert.deepEqual(calledWith, { sourceLanguage: 'en', targetLanguage: 'fr' });

  const cache = new Map<string, string>();
  const out = await translateString('Download Kruz', 'fr', translator, cache);
  assert.equal(out, '[native-fr] Download Kruz');

  // Second call should hit cache without calling native translator again
  let calls = 0;
  const spyTranslator = {
    translate: async (t: string) => {
      calls++;
      return t;
    },
  };
  const cachedOut = await translateString('Download Kruz', 'fr', spyTranslator, cache);
  assert.equal(cachedOut, '[native-fr] Download Kruz');
  assert.equal(calls, 0);
});

test('createNativeBrowserTranslator returns null when browser reports unavailable and falls back cleanly', async () => {
  const mockGlobal: BrowserTranslatorGlobal = {
    Translator: {
      availability: async () => 'unavailable',
      create: async () => {
        throw new Error('should not be called');
      },
    },
  };

  const translator = await createNativeBrowserTranslator('es', mockGlobal);
  assert.equal(translator, null);

  const cache = new Map<string, string>();
  assert.equal(
    await translateString('Download Kruz', 'es', null, cache),
    'Descargar Kruz'
  );
  assert.equal(
    await translateString('Kruz on the mind.', 'de', null, cache),
    'Kruz im Kopf.'
  );
  assert.equal(
    await translateString('Built for real communities.', 'pt', null, cache),
    'Feito para comunidades reais.'
  );
  assert.equal(
    await translateString('View our blog', 'it', null, cache),
    'Vai al blog'
  );
});

test('createNativeBrowserTranslator supports legacy self.translation namespace', async () => {
  const mockGlobal: BrowserTranslatorGlobal = {
    translation: {
      canTranslate: async () => 'readily',
      createTranslator: async () => ({
        translate: async (t: string) => `[legacy-de] ${t}`,
      }),
    },
  };

  const translator = await createNativeBrowserTranslator('de', mockGlobal);
  assert.ok(translator);
  const res = await translateString('Home', 'de', translator, new Map());
  assert.equal(res, '[legacy-de] Home');
});

test('probeNativeTranslatorAvailability detects downloadable and createNativeBrowserTranslator times out safely', async () => {
  const stalledGlobal: BrowserTranslatorGlobal = {
    Translator: {
      availability: async () => 'downloadable',
      create: () => new Promise(() => {}),
    },
  };

  assert.equal(
    await probeNativeTranslatorAvailability('fr', stalledGlobal),
    'downloadable'
  );

  const result = await createNativeBrowserTranslator('fr', stalledGlobal, undefined, 40);
  assert.equal(result, null);
});

test('shouldSkipTranslation skips brands, handles, emails, URLs, and numeric counters', () => {
  assert.equal(shouldSkipTranslation('kruz.'), true);
  assert.equal(shouldSkipTranslation('k/unilag-pulse'), true);
  assert.equal(shouldSkipTranslation('9:41'), true);
  assert.equal(shouldSkipTranslation('2 GB'), true);
  assert.equal(shouldSkipTranslation('fortunedomination@gmail.com'), true);
  assert.equal(shouldSkipTranslation('app.kruzsocial.xyz'), true);
  assert.equal(shouldSkipTranslation('Built for real communities.'), false);
});

test('requestServerBatchTranslation posts texts to /api/translate and merges translations', async () => {
  let receivedBody: unknown = null;
  const mockFetch = (async (_url: string | URL | Request, init?: RequestInit) => {
    receivedBody = JSON.parse(String(init?.body ?? '{}'));
    return new Response(
      JSON.stringify({
        translations: {
          'Privacy Policy': 'Politique de confidentialité',
          'Your privacy matters to us.': 'Votre vie privée compte pour nous.',
        },
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  }) as typeof fetch;

  const out = await requestServerBatchTranslation(
    ['Privacy Policy', 'Your privacy matters to us.'],
    'fr',
    mockFetch
  );
  assert.deepEqual(receivedBody, {
    targetLanguage: 'fr',
    texts: ['Privacy Policy', 'Your privacy matters to us.'],
  });
  assert.equal(out['Privacy Policy'], 'Politique de confidentialité');
  assert.equal(out['Your privacy matters to us.'], 'Votre vie privée compte pour nous.');
});

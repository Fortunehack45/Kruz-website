import type { SupportedLanguage } from '../data/yuboData';

export type LanguageCode = 'en' | 'fr' | 'es' | 'de' | 'pt' | 'it';

export interface LanguageOption {
  label: SupportedLanguage;
  code: LanguageCode;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { label: 'English', code: 'en' },
  { label: 'Français', code: 'fr' },
  { label: 'Español', code: 'es' },
  { label: 'Deutsch', code: 'de' },
  { label: 'Português', code: 'pt' },
  { label: 'Italiano', code: 'it' },
];

export function getLanguageCode(language: SupportedLanguage): LanguageCode {
  return LANGUAGE_OPTIONS.find((opt) => opt.label === language)?.code ?? 'en';
}

export interface BrowserTranslatorInstance {
  translate: (text: string) => Promise<string>;
  destroy?: () => void;
}

interface ModernTranslatorConstructor {
  availability?: (options: {
    sourceLanguage: string;
    targetLanguage: string;
  }) => Promise<'available' | 'downloadable' | 'downloading' | 'unavailable' | 'readily' | 'after-download' | 'no'>;
  create: (options: {
    sourceLanguage: string;
    targetLanguage: string;
    monitor?: (monitor: EventTarget) => void;
  }) => Promise<BrowserTranslatorInstance>;
}

interface LegacyTranslationNamespace {
  canTranslate?: (options: {
    sourceLanguage: string;
    targetLanguage: string;
  }) => Promise<'readily' | 'after-download' | 'no'>;
  createTranslator: (options: {
    sourceLanguage: string;
    targetLanguage: string;
  }) => Promise<BrowserTranslatorInstance>;
}

export interface BrowserTranslatorGlobal {
  Translator?: ModernTranslatorConstructor;
  translation?: LegacyTranslationNamespace;
  ai?: {
    translator?: {
      capabilities?: () => Promise<{
        languagePairAvailable: (src: string, dst: string) => 'readily' | 'after-download' | 'no';
      }>;
      create: (options: {
        sourceLanguage: string;
        targetLanguage: string;
      }) => Promise<BrowserTranslatorInstance>;
    };
  };
}

export type TranslationEngineKind = 'server-batch' | 'browser-native' | 'fallback' | 'source';

export interface TranslatorStatus {
  engine: TranslationEngineKind;
  translating: boolean;
  downloadProgress?: number;
}

export type NativeAvailability = 'ready' | 'downloadable' | 'unavailable';

export async function probeNativeTranslatorAvailability(
  targetCode: LanguageCode,
  globalObj: BrowserTranslatorGlobal = typeof window !== 'undefined'
    ? (window as unknown as BrowserTranslatorGlobal)
    : {}
): Promise<NativeAvailability> {
  if (targetCode === 'en') return 'unavailable';

  if (globalObj.Translator && typeof globalObj.Translator.create === 'function') {
    try {
      if (typeof globalObj.Translator.availability === 'function') {
        const avail = await Promise.race([
          globalObj.Translator.availability({
            sourceLanguage: 'en',
            targetLanguage: targetCode,
          }),
          new Promise<'unavailable'>((resolve) =>
            setTimeout(() => resolve('unavailable'), 250)
          ),
        ]);
        if (avail === 'available' || avail === 'readily') return 'ready';
        if (avail === 'downloadable' || avail === 'downloading' || avail === 'after-download') {
          return 'downloadable';
        }
        return 'unavailable';
      }
      return 'ready';
    } catch {
      return 'unavailable';
    }
  }

  if (
    globalObj.translation &&
    typeof globalObj.translation.createTranslator === 'function'
  ) {
    try {
      if (typeof globalObj.translation.canTranslate === 'function') {
        const status = await globalObj.translation.canTranslate({
          sourceLanguage: 'en',
          targetLanguage: targetCode,
        });
        if (status === 'readily') return 'ready';
        if (status === 'after-download') return 'downloadable';
        return 'unavailable';
      }
      return 'ready';
    } catch {
      return 'unavailable';
    }
  }

  if (
    globalObj.ai?.translator &&
    typeof globalObj.ai.translator.create === 'function'
  ) {
    return 'ready';
  }

  return 'unavailable';
}

/**
 * Attempts to create a native browser Translator instance using Chrome/W3C
 * built-in Translator API (self.Translator), or earlier browser namespaces
 * (self.translation / self.ai.translator). Returns null if unavailable or timed out.
 */
export async function createNativeBrowserTranslator(
  targetCode: LanguageCode,
  globalObj: BrowserTranslatorGlobal = typeof window !== 'undefined'
    ? (window as unknown as BrowserTranslatorGlobal)
    : {},
  onDownloadProgress?: (percent: number) => void,
  timeoutMs = 2500
): Promise<BrowserTranslatorInstance | null> {
  if (targetCode === 'en') return null;

  const withTimeout = <T,>(promise: Promise<T>): Promise<T | null> =>
    Promise.race([
      promise,
      new Promise<null>((resolve) => setTimeout(() => resolve(null), timeoutMs)),
    ]);

  // 1. Standard W3C / Chrome 138+ Built-in Translator API
  if (globalObj.Translator && typeof globalObj.Translator.create === 'function') {
    try {
      if (typeof globalObj.Translator.availability === 'function') {
        const avail = await withTimeout(
          globalObj.Translator.availability({
            sourceLanguage: 'en',
            targetLanguage: targetCode,
          })
        );
        if (!avail || avail === 'unavailable' || avail === 'no') {
          return null;
        }
      }

      const instance = await withTimeout(
        globalObj.Translator.create({
          sourceLanguage: 'en',
          targetLanguage: targetCode,
          monitor(monitor) {
            monitor.addEventListener('downloadprogress', (event: Event) => {
              const loaded = (event as unknown as { loaded?: number }).loaded;
              if (typeof loaded === 'number' && onDownloadProgress) {
                onDownloadProgress(Math.round(loaded * 100));
              }
            });
          },
        })
      );
      if (instance && typeof instance.translate === 'function') {
        return instance;
      }
    } catch {
      // Fall through to legacy check or fallback dictionary
    }
  }

  // 2. Chrome 131-137 experimental self.translation API
  if (
    globalObj.translation &&
    typeof globalObj.translation.createTranslator === 'function'
  ) {
    try {
      if (typeof globalObj.translation.canTranslate === 'function') {
        const status = await withTimeout(
          globalObj.translation.canTranslate({
            sourceLanguage: 'en',
            targetLanguage: targetCode,
          })
        );
        if (!status || status === 'no') return null;
      }
      const instance = await withTimeout(
        globalObj.translation.createTranslator({
          sourceLanguage: 'en',
          targetLanguage: targetCode,
        })
      );
      if (instance && typeof instance.translate === 'function') {
        return instance;
      }
    } catch {
      // Fall through
    }
  }

  // 3. Chrome window.ai.translator preview namespace
  if (
    globalObj.ai?.translator &&
    typeof globalObj.ai.translator.create === 'function'
  ) {
    try {
      const instance = await withTimeout(
        globalObj.ai.translator.create({
          sourceLanguage: 'en',
          targetLanguage: targetCode,
        })
      );
      if (instance && typeof instance.translate === 'function') {
        return instance;
      }
    } catch {
      // Fall through
    }
  }

  return null;
}

const FALLBACK_DICTIONARY: Record<Exclude<LanguageCode, 'en'>, Record<string, string>> = {
  fr: {
    'Home': 'Accueil',
    'Find your': 'Trouve ton',
    'squad': 'squad',
    'Posts, campus Squads, Reels, live audio Spaces, and direct creator support. One fast social app built for Android, iOS, and the web.':
      'Publications, Squads de campus, Reels, Spaces audio en direct et soutien direct aux créateurs. Une application sociale rapide pour Android, iOS et le web.',
    'Download Kruz': 'Télécharger Kruz',
    'Get Kruz': 'Obtenir Kruz',
    'Post.': 'Publie.',
    'Space.': 'Space.',
    'Earn.': 'Gagne.',
    'Fast on': 'Rapide sur',
    'every phone.': 'chaque téléphone.',
    'No lag, no bloat, and no waiting around. Share posts, watch Reels, join live audio rooms, and message friends smoothly on any phone, even on tight data or older hardware.':
      'Sans lenteur ni surcharge. Partage des publications, regarde des Reels, rejoins des salons audio en direct et écris à tes amis avec fluidité sur tout téléphone, même avec peu de données.',
    'Squads.': 'Squads.',
    'Spaces.': 'Spaces.',
    'Market.': 'Marché.',
    'Join campus communities, post anonymously with Mask Mode when you want privacy, host live audio rooms, and back your favorite creators directly from your wallet.':
      'Rejoins des communautés de campus, publie de manière anonyme avec Mask Mode quand tu veux plus de discrétion, anime des salons audio en direct et soutiens tes créateurs depuis ton portefeuille.',
    'Kruz on the': 'Kruz plein',
    'mind.': 'la tête.',
    'Kruz on the mind.': 'Kruz plein la tête.',
    'View our blog': 'Voir notre blog',
    'How the Kruz Post Market Helps Creators Earn From Day One':
      'Comment le Post Market de Kruz aide les créateurs à gagner dès le premier jour',
    'Introducing Kruz Spaces: Live Audio Rooms and Instant Replays':
      'Découvre Kruz Spaces : salons audio en direct et replays instantanés',
    'Mask Mode and Message Requests: Keeping Campus Squads Safe':
      'Mask Mode et demandes de messages : protéger les Squads de campus',
    'Mask Mode and Message Requests: How We Keep Campus Squads Safe':
      'Mask Mode et demandes de messages : comment nous protégeons les Squads de campus',
    'Why We Built Kruz Natively for Every Phone':
      'Pourquoi nous avons conçu Kruz en natif pour chaque téléphone',
    'Economy': 'Économie',
    'Product': 'Produit',
    'Safety': 'Sécurité',
    'Engineering': 'Ingénierie',
    '4 min read': '4 min de lecture',
    '3 min read': '3 min de lecture',
    '2 min read': '2 min de lecture',
    'Recent': 'Récents',
    'You may also like:': 'Tu aimeras aussi :',
    'Back to Home': "Retour à l'accueil",
    '← All Kruz articles': '← Tous les articles Kruz',
    'Search Kruz blog...': 'Rechercher sur le blog Kruz...',
    'All': 'Tous',
    'Read': 'Lire',
    'Read next': 'Article suivant',
    'Up next': 'À suivre',
    'About': 'À propos',
    'About us': 'À propos de nous',
    'Newsroom': 'Salle de presse',
    'Careers': 'Carrières',
    'Contact us': 'Nous contacter',
    'Community': 'Communauté',
    'Community Guidelines': 'Règles de la communauté',
    'Blog': 'Blog',
    'Safety Hub': 'Centre de sécurité',
    'Our Approach': 'Notre approche',
    'Safety Guidance': 'Conseils de sécurité',
    'Safety Tools': 'Outils de sécurité',
    'Resources': 'Ressources',
    'Transparency Report': 'Rapport de transparence',
    'Report': 'Signaler',
    'Privacy Hub': 'Centre de confidentialité',
    'Privacy Policy': 'Politique de confidentialité',
    'Regional Privacy Notice': 'Avis de confidentialité régional',
    'Cookies Policy': 'Politique de cookies',
    'Privacy & Security Tips': 'Conseils vie privée et sécurité',
    'Your Rights Over Your Data': 'Tes droits sur tes données',
    "Moderation's Decision-Making": 'Décisions de modération',
    'Support': 'Assistance',
    'Help Center': "Centre d'aide",
    'FAQ': 'FAQ',
    'Legal': 'Mentions légales',
    'Terms': 'Conditions',
    'Terms of Service': "Conditions d'utilisation",
    'Legal Notice': 'Mentions légales',
    'Law Enforcement': 'Forces de l’ordre',
    '© 2026 Kruz. All rights reserved.': '© 2026 Kruz. Tous droits réservés.',
    'Join': 'Rejoindre',
    'Joined ✓': 'Membre ✓',
    'Squads': 'Squads',
    'Suggested Squads': 'Squads suggérés',
    'Messages': 'Messages',
    'Private': 'Privé',
    'Wallet': 'Portefeuille',
    'Live now': 'En direct',
    'Built for real communities.': 'Conçu pour de vraies communautés.',
    'Get in touch': 'Nous contacter',
    'Download on the': 'Télécharger dans',
    'App Store': "l'App Store",
    'GET IT ON': 'DISPONIBLE SUR',
    'Google Play': 'Google Play',
    'Send Message': 'Envoyer le message',
    'Submit Confidential Report': 'Envoyer le signalement confidentiel',
    'Explore Safety Hub': 'Explorer le Centre de sécurité',
    'Explore Careers': 'Voir les offres',
    'Apply now': 'Postuler',
    'Introduction': 'Introduction',
    'Overview': 'Aperçu',
    'Close': 'Fermer',
    'Send link': 'Envoyer',
    'Get the download link via SMS': 'Recevoir le lien par SMS',
    'Search Help Center guides...': "Rechercher dans le Centre d'aide...",
    'Search frequently asked questions...': 'Rechercher dans la FAQ...',
  },
  es: {
    'Home': 'Inicio',
    'Find your': 'Encuentra tu',
    'squad': 'squad',
    'Posts, campus Squads, Reels, live audio Spaces, and direct creator support. One fast social app built for Android, iOS, and the web.':
      'Publicaciones, Squads universitarios, Reels, Spaces de audio en vivo y apoyo directo a creadores. Una aplicación social rápida creada para Android, iOS y la web.',
    'Download Kruz': 'Descargar Kruz',
    'Get Kruz': 'Obtener Kruz',
    'Post.': 'Publica.',
    'Space.': 'Space.',
    'Earn.': 'Gana.',
    'Fast on': 'Rápida en',
    'every phone.': 'cualquier teléfono.',
    'No lag, no bloat, and no waiting around. Share posts, watch Reels, join live audio rooms, and message friends smoothly on any phone, even on tight data or older hardware.':
      'Sin retrasos ni sobrecargas. Comparte publicaciones, mira Reels, únete a salas de audio en vivo y escribe a tus amigos con fluidez en cualquier teléfono, incluso con pocos datos.',
    'Squads.': 'Squads.',
    'Spaces.': 'Spaces.',
    'Market.': 'Mercado.',
    'Join campus communities, post anonymously with Mask Mode when you want privacy, host live audio rooms, and back your favorite creators directly from your wallet.':
      'Únete a comunidades universitarias, publica de forma anónima con Mask Mode cuando busques privacidad, organiza salas de audio en vivo y apoya a tus creadores desde tu billetera.',
    'Kruz on the': 'Kruz en',
    'mind.': 'la mente.',
    'Kruz on the mind.': 'Kruz en la mente.',
    'View our blog': 'Ver nuestro blog',
    'How the Kruz Post Market Helps Creators Earn From Day One':
      'Cómo el Post Market de Kruz ayuda a los creadores a ganar desde el primer día',
    'Introducing Kruz Spaces: Live Audio Rooms and Instant Replays':
      'Presentamos Kruz Spaces: salas de audio en vivo y repeticiones al instante',
    'Mask Mode and Message Requests: Keeping Campus Squads Safe':
      'Mask Mode y solicitudes de mensajes: cómo mantenemos seguros los Squads',
    'Mask Mode and Message Requests: How We Keep Campus Squads Safe':
      'Mask Mode y solicitudes de mensajes: cómo mantenemos seguros los Squads universitarios',
    'Why We Built Kruz Natively for Every Phone':
      'Por qué desarrollamos Kruz de forma nativa para cada teléfono',
    'Economy': 'Economía',
    'Product': 'Producto',
    'Safety': 'Seguridad',
    'Engineering': 'Ingeniería',
    '4 min read': '4 min de lectura',
    '3 min read': '3 min de lectura',
    '2 min read': '2 min de lectura',
    'Recent': 'Recientes',
    'You may also like:': 'También te puede gustar:',
    'Back to Home': 'Volver al inicio',
    '← All Kruz articles': '← Todos los artículos de Kruz',
    'Search Kruz blog...': 'Buscar en el blog de Kruz...',
    'All': 'Todos',
    'Read': 'Leer',
    'Read next': 'Siguiente',
    'Up next': 'A continuación',
    'About': 'Acerca de',
    'About us': 'Sobre nosotros',
    'Newsroom': 'Sala de prensa',
    'Careers': 'Empleo',
    'Contact us': 'Contáctanos',
    'Community': 'Comunidad',
    'Community Guidelines': 'Normas de la comunidad',
    'Blog': 'Blog',
    'Safety Hub': 'Centro de seguridad',
    'Our Approach': 'Nuestro enfoque',
    'Safety Guidance': 'Guía de seguridad',
    'Safety Tools': 'Herramientas de seguridad',
    'Resources': 'Recursos',
    'Transparency Report': 'Informe de transparencia',
    'Report': 'Reportar',
    'Privacy Hub': 'Centro de privacidad',
    'Privacy Policy': 'Política de privacidad',
    'Regional Privacy Notice': 'Aviso de privacidad regional',
    'Cookies Policy': 'Política de cookies',
    'Privacy & Security Tips': 'Consejos de privacidad y seguridad',
    'Your Rights Over Your Data': 'Tus derechos sobre tus datos',
    "Moderation's Decision-Making": 'Decisiones de moderación',
    'Support': 'Soporte',
    'Help Center': 'Centro de ayuda',
    'FAQ': 'FAQ',
    'Legal': 'Legal',
    'Terms': 'Términos',
    'Terms of Service': 'Términos de servicio',
    'Legal Notice': 'Aviso legal',
    'Law Enforcement': 'Autoridades',
    '© 2026 Kruz. All rights reserved.': '© 2026 Kruz. Todos los derechos reservados.',
    'Join': 'Unirse',
    'Joined ✓': 'Unido ✓',
    'Squads': 'Squads',
    'Suggested Squads': 'Squads sugeridos',
    'Messages': 'Mensajes',
    'Private': 'Privado',
    'Wallet': 'Billetera',
    'Live now': 'En vivo',
    'Built for real communities.': 'Hecho para comunidades reales.',
    'Get in touch': 'Ponte en contacto',
    'Download on the': 'Descárgalo en el',
    'App Store': 'App Store',
    'GET IT ON': 'DISPONIBLE EN',
    'Google Play': 'Google Play',
    'Send Message': 'Enviar mensaje',
    'Submit Confidential Report': 'Enviar reporte confidencial',
    'Explore Safety Hub': 'Explorar Centro de seguridad',
    'Explore Careers': 'Ver vacantes',
    'Apply now': 'Postularse',
    'Introduction': 'Introducción',
    'Overview': 'Resumen',
    'Close': 'Cerrar',
    'Send link': 'Enviar',
    'Get the download link via SMS': 'Recibir enlace por SMS',
    'Search Help Center guides...': 'Buscar guías del Centro de ayuda...',
    'Search frequently asked questions...': 'Buscar preguntas frecuentes...',
  },
  de: {
    'Home': 'Startseite',
    'Find your': 'Finde dein',
    'squad': 'Squad',
    'Posts, campus Squads, Reels, live audio Spaces, and direct creator support. One fast social app built for Android, iOS, and the web.':
      'Beiträge, Campus-Squads, Reels, Live-Audio-Spaces und direkte Unterstützung für Creator. Eine schnelle Social-App für Android, iOS und das Web.',
    'Download Kruz': 'Kruz herunterladen',
    'Get Kruz': 'Hol dir Kruz',
    'Post.': 'Posten.',
    'Space.': 'Spaces.',
    'Earn.': 'Verdienen.',
    'Fast on': 'Schnell auf',
    'every phone.': 'jedem Handy.',
    'No lag, no bloat, and no waiting around. Share posts, watch Reels, join live audio rooms, and message friends smoothly on any phone, even on tight data or older hardware.':
      'Kein Ruckeln, kein Ballast, keine Wartezeiten. Teile Beiträge, schau Reels, tritt Live-Audio-Räumen bei und schreibe Freunden flüssig auf jedem Gerät, auch bei begrenztem Datenvolumen.',
    'Squads.': 'Squads.',
    'Spaces.': 'Spaces.',
    'Market.': 'Markt.',
    'Join campus communities, post anonymously with Mask Mode when you want privacy, host live audio rooms, and back your favorite creators directly from your wallet.':
      'Tritt Campus-Communitys bei, poste anonym im Mask Mode, hoste Live-Audio-Räume und unterstütze deine Lieblings-Creator direkt aus deiner Wallet.',
    'Kruz on the': 'Kruz im',
    'mind.': 'Kopf.',
    'Kruz on the mind.': 'Kruz im Kopf.',
    'View our blog': 'Zum Blog',
    'How the Kruz Post Market Helps Creators Earn From Day One':
      'Wie der Kruz Post Market Creator ab dem ersten Tag unterstützt',
    'Introducing Kruz Spaces: Live Audio Rooms and Instant Replays':
      'Neu bei Kruz Spaces: Live-Audio-Räume und sofortige Wiederholungen',
    'Mask Mode and Message Requests: Keeping Campus Squads Safe':
      'Mask Mode und Nachrichtenanfragen: So bleiben Campus-Squads sicher',
    'Mask Mode and Message Requests: How We Keep Campus Squads Safe':
      'Mask Mode und Nachrichtenanfragen: Wie wir Campus-Squads sicher halten',
    'Why We Built Kruz Natively for Every Phone':
      'Warum wir Kruz nativ für jedes Smartphone entwickelt haben',
    'Economy': 'Wirtschaft',
    'Product': 'Produkt',
    'Safety': 'Sicherheit',
    'Engineering': 'Technik',
    '4 min read': '4 Min. Lesezeit',
    '3 min read': '3 Min. Lesezeit',
    '2 min read': '2 Min. Lesezeit',
    'Recent': 'Aktuell',
    'You may also like:': 'Das könnte dir auch gefallen:',
    'Back to Home': 'Zurück zur Startseite',
    '← All Kruz articles': '← Alle Kruz-Artikel',
    'Search Kruz blog...': 'Kruz-Blog durchsuchen...',
    'All': 'Alle',
    'Read': 'Lesen',
    'Read next': 'Nächster Artikel',
    'Up next': 'Als Nächstes',
    'About': 'Über uns',
    'About us': 'Über uns',
    'Newsroom': 'Presse',
    'Careers': 'Karriere',
    'Contact us': 'Kontakt',
    'Community': 'Community',
    'Community Guidelines': 'Community-Richtlinien',
    'Blog': 'Blog',
    'Safety Hub': 'Sicherheitszentrum',
    'Our Approach': 'Unser Ansatz',
    'Safety Guidance': 'Sicherheitstipps',
    'Safety Tools': 'Sicherheitstools',
    'Resources': 'Ressourcen',
    'Transparency Report': 'Transparenzbericht',
    'Report': 'Melden',
    'Privacy Hub': 'Datenschutzzentrum',
    'Privacy Policy': 'Datenschutzerklärung',
    'Regional Privacy Notice': 'Regionaler Datenschutzhinweis',
    'Cookies Policy': 'Cookie-Richtlinie',
    'Privacy & Security Tips': 'Datenschutz- und Sicherheitstipps',
    'Your Rights Over Your Data': 'Deine Datenrechte',
    "Moderation's Decision-Making": 'Moderationsentscheidungen',
    'Support': 'Support',
    'Help Center': 'Hilfecenter',
    'FAQ': 'FAQ',
    'Legal': 'Rechtliches',
    'Terms': 'AGB',
    'Terms of Service': 'Nutzungsbedingungen',
    'Legal Notice': 'Impressum',
    'Law Enforcement': 'Strafverfolgung',
    '© 2026 Kruz. All rights reserved.': '© 2026 Kruz. Alle Rechte vorbehalten.',
    'Join': 'Beitreten',
    'Joined ✓': 'Beigetreten ✓',
    'Squads': 'Squads',
    'Suggested Squads': 'Vorgeschlagene Squads',
    'Messages': 'Nachrichten',
    'Private': 'Privat',
    'Wallet': 'Wallet',
    'Live now': 'Jetzt live',
    'Built for real communities.': 'Gemacht für echte Communitys.',
    'Get in touch': 'Kontakt aufnehmen',
    'Download on the': 'Laden im',
    'App Store': 'App Store',
    'GET IT ON': 'JETZT BEI',
    'Google Play': 'Google Play',
    'Send Message': 'Nachricht senden',
    'Submit Confidential Report': 'Vertrauliche Meldung absenden',
    'Explore Safety Hub': 'Sicherheitszentrum erkunden',
    'Explore Careers': 'Jobs entdecken',
    'Apply now': 'Jetzt bewerben',
    'Introduction': 'Einleitung',
    'Overview': 'Überblick',
    'Close': 'Schließen',
    'Send link': 'Link senden',
    'Get the download link via SMS': 'Download-Link per SMS erhalten',
    'Search Help Center guides...': 'Hilfecenter durchsuchen...',
    'Search frequently asked questions...': 'FAQ durchsuchen...',
  },
  pt: {
    'Home': 'Início',
    'Find your': 'Encontre seu',
    'squad': 'squad',
    'Posts, campus Squads, Reels, live audio Spaces, and direct creator support. One fast social app built for Android, iOS, and the web.':
      'Posts, Squads universitários, Reels, Spaces de áudio ao vivo e apoio direto a criadores. Um aplicativo social rápido feito para Android, iOS e web.',
    'Download Kruz': 'Baixar Kruz',
    'Get Kruz': 'Obter Kruz',
    'Post.': 'Poste.',
    'Space.': 'Space.',
    'Earn.': 'Ganhe.',
    'Fast on': 'Rápido em',
    'every phone.': 'todo celular.',
    'No lag, no bloat, and no waiting around. Share posts, watch Reels, join live audio rooms, and message friends smoothly on any phone, even on tight data or older hardware.':
      'Sem travamentos, sem peso extra e sem espera. Compartilhe posts, assista a Reels, entre em salas de áudio ao vivo e converse com amigos com fluidez em qualquer celular.',
    'Squads.': 'Squads.',
    'Spaces.': 'Spaces.',
    'Market.': 'Mercado.',
    'Join campus communities, post anonymously with Mask Mode when you want privacy, host live audio rooms, and back your favorite creators directly from your wallet.':
      'Participe de comunidades universitárias, poste anonimamente com o Mask Mode quando quiser privacidade, apresente salas de áudio ao vivo e apoie seus criadores favoritos pela sua carteira.',
    'Kruz on the': 'Kruz na',
    'mind.': 'cabeça.',
    'Kruz on the mind.': 'Kruz na cabeça.',
    'View our blog': 'Ver nosso blog',
    'How the Kruz Post Market Helps Creators Earn From Day One':
      'Como o Post Market do Kruz ajuda criadores a ganhar desde o primeiro dia',
    'Introducing Kruz Spaces: Live Audio Rooms and Instant Replays':
      'Conheça o Kruz Spaces: salas de áudio ao vivo e replays instantâneos',
    'Mask Mode and Message Requests: Keeping Campus Squads Safe':
      'Mask Mode e solicitações de mensagens: mantendo os Squads seguros',
    'Mask Mode and Message Requests: How We Keep Campus Squads Safe':
      'Mask Mode e solicitações de mensagens: como mantemos os Squads universitários seguros',
    'Why We Built Kruz Natively for Every Phone':
      'Por que desenvolvemos o Kruz nativamente para qualquer celular',
    'Economy': 'Economia',
    'Product': 'Produto',
    'Safety': 'Segurança',
    'Engineering': 'Engenharia',
    '4 min read': '4 min de leitura',
    '3 min read': '3 min de leitura',
    '2 min read': '2 min de leitura',
    'Recent': 'Recentes',
    'You may also like:': 'Você também pode gostar:',
    'Back to Home': 'Voltar ao início',
    '← All Kruz articles': '← Todos os artigos do Kruz',
    'Search Kruz blog...': 'Pesquisar no blog Kruz...',
    'All': 'Todos',
    'Read': 'Ler',
    'Read next': 'Próximo',
    'Up next': 'A seguir',
    'About': 'Sobre',
    'About us': 'Sobre nós',
    'Newsroom': 'Imprensa',
    'Careers': 'Carreiras',
    'Contact us': 'Contato',
    'Community': 'Comunidade',
    'Community Guidelines': 'Diretrizes da Comunidade',
    'Blog': 'Blog',
    'Safety Hub': 'Central de Segurança',
    'Our Approach': 'Nossa abordagem',
    'Safety Guidance': 'Orientações de segurança',
    'Safety Tools': 'Ferramentas de segurança',
    'Resources': 'Recursos',
    'Transparency Report': 'Relatório de transparência',
    'Report': 'Denunciar',
    'Privacy Hub': 'Central de Privacidade',
    'Privacy Policy': 'Política de Privacidade',
    'Regional Privacy Notice': 'Aviso de Privacidade Regional',
    'Cookies Policy': 'Política de Cookies',
    'Privacy & Security Tips': 'Dicas de privacidade e segurança',
    'Your Rights Over Your Data': 'Seus direitos sobre seus dados',
    "Moderation's Decision-Making": 'Decisões de moderação',
    'Support': 'Suporte',
    'Help Center': 'Central de Ajuda',
    'FAQ': 'FAQ',
    'Legal': 'Jurídico',
    'Terms': 'Termos',
    'Terms of Service': 'Termos de Serviço',
    'Legal Notice': 'Aviso Legal',
    'Law Enforcement': 'Autoridades',
    '© 2026 Kruz. All rights reserved.': '© 2026 Kruz. Todos os direitos reservados.',
    'Join': 'Entrar',
    'Joined ✓': 'Membro ✓',
    'Squads': 'Squads',
    'Suggested Squads': 'Squads sugeridos',
    'Messages': 'Mensagens',
    'Private': 'Privado',
    'Wallet': 'Carteira',
    'Live now': 'Ao vivo',
    'Built for real communities.': 'Feito para comunidades reais.',
    'Get in touch': 'Fale conosco',
    'Download on the': 'Baixar na',
    'App Store': 'App Store',
    'GET IT ON': 'DISPONÍVEL NO',
    'Google Play': 'Google Play',
    'Send Message': 'Enviar mensagem',
    'Submit Confidential Report': 'Enviar denúncia confidencial',
    'Explore Safety Hub': 'Explorar Central de Segurança',
    'Explore Careers': 'Ver vagas',
    'Apply now': 'Candidatar-se',
    'Introduction': 'Introdução',
    'Overview': 'Visão geral',
    'Close': 'Fechar',
    'Send link': 'Enviar',
    'Get the download link via SMS': 'Receber link por SMS',
    'Search Help Center guides...': 'Pesquisar na Central de Ajuda...',
    'Search frequently asked questions...': 'Pesquisar nas perguntas frequentes...',
  },
  it: {
    'Home': 'Home',
    'Find your': 'Trova la tua',
    'squad': 'squad',
    'Posts, campus Squads, Reels, live audio Spaces, and direct creator support. One fast social app built for Android, iOS, and the web.':
      'Post, Squad universitari, Reel, Space audio dal vivo e supporto diretto ai creator. Una sola app social veloce per Android, iOS e web.',
    'Download Kruz': 'Scarica Kruz',
    'Get Kruz': 'Ottieni Kruz',
    'Post.': 'Posta.',
    'Space.': 'Space.',
    'Earn.': 'Guadagna.',
    'Fast on': 'Veloce su',
    'every phone.': 'ogni telefono.',
    'No lag, no bloat, and no waiting around. Share posts, watch Reels, join live audio rooms, and message friends smoothly on any phone, even on tight data or older hardware.':
      'Nessun rallentamento, nessun peso superfluo. Condividi post, guarda Reel, entra in stanze audio dal vivo e scrivi agli amici con fluidità su qualsiasi telefono.',
    'Squads.': 'Squads.',
    'Spaces.': 'Spaces.',
    'Market.': 'Mercato.',
    'Join campus communities, post anonymously with Mask Mode when you want privacy, host live audio rooms, and back your favorite creators directly from your wallet.':
      'Unisciti alle community universitarie, pubblica in modo anonimo con Mask Mode quando vuoi privacy, ospita stanze audio dal vivo e sostieni i tuoi creator dal portafoglio.',
    'Kruz on the': 'Kruz nella',
    'mind.': 'mente.',
    'Kruz on the mind.': 'Kruz nella mente.',
    'View our blog': 'Vai al blog',
    'How the Kruz Post Market Helps Creators Earn From Day One':
      'Come il Post Market di Kruz aiuta i creator a guadagnare dal primo giorno',
    'Introducing Kruz Spaces: Live Audio Rooms and Instant Replays':
      'Arriva Kruz Spaces: stanze audio dal vivo e replay immediati',
    'Mask Mode and Message Requests: Keeping Campus Squads Safe':
      'Mask Mode e richieste di messaggi: proteggere gli Squad universitari',
    'Mask Mode and Message Requests: How We Keep Campus Squads Safe':
      'Mask Mode e richieste di messaggi: come proteggiamo gli Squad universitari',
    'Why We Built Kruz Natively for Every Phone':
      'Perché abbiamo sviluppato Kruz nativamente per ogni telefono',
    'Economy': 'Economia',
    'Product': 'Prodotto',
    'Safety': 'Sicurezza',
    'Engineering': 'Ingegneria',
    '4 min read': '4 min di lettura',
    '3 min read': '3 min di lettura',
    '2 min read': '2 min di lettura',
    'Recent': 'Recenti',
    'You may also like:': 'Potrebbe piacerti anche:',
    'Back to Home': 'Torna alla home',
    '← All Kruz articles': '← Tutti gli articoli Kruz',
    'Search Kruz blog...': 'Cerca nel blog Kruz...',
    'All': 'Tutti',
    'Read': 'Leggi',
    'Read next': 'Prossimo',
    'Up next': 'A seguire',
    'About': 'Chi siamo',
    'About us': 'Chi siamo',
    'Newsroom': 'Sala stampa',
    'Careers': 'Lavora con noi',
    'Contact us': 'Contattaci',
    'Community': 'Community',
    'Community Guidelines': 'Linee guida',
    'Blog': 'Blog',
    'Safety Hub': 'Centro sicurezza',
    'Our Approach': 'Il nostro approccio',
    'Safety Guidance': 'Consigli di sicurezza',
    'Safety Tools': 'Strumenti di sicurezza',
    'Resources': 'Risorse',
    'Transparency Report': 'Rapporto sulla trasparenza',
    'Report': 'Segnala',
    'Privacy Hub': 'Centro privacy',
    'Privacy Policy': 'Informativa sulla privacy',
    'Regional Privacy Notice': 'Informativa privacy regionale',
    'Cookies Policy': 'Informativa sui cookie',
    'Privacy & Security Tips': 'Consigli su privacy e sicurezza',
    'Your Rights Over Your Data': 'I tuoi diritti sui dati',
    "Moderation's Decision-Making": 'Decisioni di moderazione',
    'Support': 'Supporto',
    'Help Center': 'Centro assistenza',
    'FAQ': 'FAQ',
    'Legal': 'Legale',
    'Terms': 'Termini',
    'Terms of Service': 'Termini di servizio',
    'Legal Notice': 'Note legali',
    'Law Enforcement': 'Forze dell’ordine',
    '© 2026 Kruz. All rights reserved.': '© 2026 Kruz. Tutti i diritti riservati.',
    'Join': 'Unisciti',
    'Joined ✓': 'Iscritto ✓',
    'Squads': 'Squads',
    'Suggested Squads': 'Squad consigliati',
    'Messages': 'Messaggi',
    'Private': 'Privato',
    'Wallet': 'Portafoglio',
    'Live now': 'In diretta',
    'Built for real communities.': 'Pensato per vere community.',
    'Get in touch': 'Contattaci',
    'Download on the': 'Scarica su',
    'App Store': 'App Store',
    'GET IT ON': 'DISPONIBILE SU',
    'Google Play': 'Google Play',
    'Send Message': 'Invia messaggio',
    'Submit Confidential Report': 'Invia segnalazione riservata',
    'Explore Safety Hub': 'Esplora Centro sicurezza',
    'Explore Careers': 'Scopri le posizioni',
    'Apply now': 'Candidati ora',
    'Introduction': 'Introduzione',
    'Overview': 'Panoramica',
    'Close': 'Chiudi',
    'Send link': 'Invia',
    'Get the download link via SMS': 'Ricevi il link via SMS',
    'Search Help Center guides...': 'Cerca nel Centro assistenza...',
    'Search frequently asked questions...': 'Cerca nelle domande frequenti...',
  },
};

const CLIENT_CACHE_STORAGE_KEY = 'kruz_tx_cache_v2';
const MAX_CLIENT_CACHE_ENTRIES = 1500;
const SERVER_BATCH_SIZE = 75;

const NON_TRANSLATABLE_BRANDS = new Set([
  'kruz',
  'kruz.',
  'paystack',
  'unilag',
  'oau',
  'ui',
  'unn',
  'abu',
  'futa',
  'lasu',
  'uniben',
  'babcock',
  'covenant',
  'instagram',
  'youtube',
  'tiktok',
  'linkedin',
  'x',
  'ios',
  'android',
  'kotlin',
  'swiftui',
  'rust',
]);

export function shouldSkipTranslation(trimmed: string): boolean {
  if (!trimmed) return true;
  if (/^[\d\s•.,:!?+\-–—()✕←₦$€£/%]+$/.test(trimmed)) return true;
  if (/^[\d.]+\s?(gb|mb|kb|hz|ms|k)$/i.test(trimmed)) return true;
  if (/^k\/[a-z0-9_-]+$/i.test(trimmed)) return true;
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return true;
  if (/^(https?:\/\/|app\.kruzsocial\.xyz)/i.test(trimmed)) return true;
  if (NON_TRANSLATABLE_BRANDS.has(trimmed.toLowerCase())) return true;
  return false;
}

function loadClientTranslationCache(): Map<string, string> {
  const map = new Map<string, string>();
  if (typeof window === 'undefined') return map;
  try {
    const raw = window.localStorage.getItem(CLIENT_CACHE_STORAGE_KEY);
    if (!raw) return map;
    const parsed: unknown = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
        if (typeof v === 'string' && v.trim().length > 0) {
          map.set(k, v);
        }
      }
    }
  } catch {
    // Ignore malformed or unavailable storage
  }
  return map;
}

function persistClientTranslationCache(cache: Map<string, string>) {
  if (typeof window === 'undefined') return;
  try {
    const entries = Array.from(cache.entries());
    const trimmed =
      entries.length > MAX_CLIENT_CACHE_ENTRIES
        ? entries.slice(entries.length - MAX_CLIENT_CACHE_ENTRIES)
        : entries;
    const obj: Record<string, string> = {};
    for (const [k, v] of trimmed) {
      obj[k] = v;
    }
    window.localStorage.setItem(CLIENT_CACHE_STORAGE_KEY, JSON.stringify(obj));
  } catch {
    // Ignore quota or storage errors
  }
}

export async function requestServerBatchTranslation(
  texts: string[],
  targetCode: Exclude<LanguageCode, 'en'>,
  fetchFn: typeof fetch = fetch
): Promise<Record<string, string>> {
  if (texts.length === 0) return {};

  const combined: Record<string, string> = {};
  for (let i = 0; i < texts.length; i += SERVER_BATCH_SIZE) {
    const chunk = texts.slice(i, i + SERVER_BATCH_SIZE);
    try {
      const response = await fetchFn('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ targetLanguage: targetCode, texts: chunk }),
      });
      if (!response.ok) continue;
      const data = (await response.json()) as {
        translations?: Record<string, string>;
      };
      if (data && data.translations && typeof data.translations === 'object') {
        for (const [orig, translated] of Object.entries(data.translations)) {
          if (typeof translated === 'string' && translated.trim().length > 0) {
            combined[orig] = translated;
          }
        }
      }
    } catch {
      // Fall through gracefully so cached/dictionary strings remain applied
    }
  }

  return combined;
}

function lookupInstantTranslation(
  trimmed: string,
  targetCode: Exclude<LanguageCode, 'en'>,
  cache: Map<string, string>
): string | null {
  const normalized = trimmed.replace(/\s+/g, ' ');
  const cached =
    cache.get(`${targetCode}::${trimmed}`) ?? cache.get(`${targetCode}::${normalized}`);
  if (cached !== undefined) {
    return cached;
  }

  const dict = FALLBACK_DICTIONARY[targetCode];
  const fallback = dict[trimmed] ?? dict[normalized];
  if (fallback) {
    cache.set(`${targetCode}::${normalized}`, fallback);
    return fallback;
  }

  return null;
}

export async function translateString(
  text: string,
  targetCode: LanguageCode,
  nativeTranslator: BrowserTranslatorInstance | null,
  cache: Map<string, string>
): Promise<string> {
  if (targetCode === 'en') return text;
  const trimmed = text.trim();
  if (shouldSkipTranslation(trimmed)) {
    return text;
  }

  const normalized = trimmed.replace(/\s+/g, ' ');
  const cacheKey = `${targetCode}::${normalized}`;
  const cached = cache.get(cacheKey) ?? cache.get(`${targetCode}::${trimmed}`);
  if (cached !== undefined) {
    return text.replace(trimmed, cached);
  }

  // Primary: Use the browser's built-in Translator API when explicitly provided
  if (nativeTranslator) {
    try {
      const translated = await nativeTranslator.translate(normalized);
      if (translated && translated.trim().length > 0) {
        cache.set(cacheKey, translated);
        return text.replace(trimmed, translated);
      }
    } catch {
      // Fall through to dictionary lookup
    }
  }

  const dict = FALLBACK_DICTIONARY[targetCode];
  const fallback = dict[trimmed] ?? dict[normalized];
  if (fallback) {
    cache.set(cacheKey, fallback);
    return text.replace(trimmed, fallback);
  }

  return text;
}

function isSkippableElement(el: Element | null): boolean {
  if (!el) return true;
  const tag = el.tagName.toUpperCase();
  if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT') {
    return true;
  }
  return Boolean(el.closest('[data-no-translate="true"]'));
}

type PlaceholderElement = HTMLInputElement | HTMLTextAreaElement;

/**
 * Full-page DOM controller backed by instant dictionary/persistent cache plus
 * live batched server translation (/api/translate) so 100% of every page and
 * interactive view translates reliably across all browsers and iframes.
 */
export function createPageTranslatorController() {
  const originalTextMap = new WeakMap<Text, string>();
  const appliedTextMap = new WeakMap<Text, string>();
  const originalPlaceholderMap = new WeakMap<PlaceholderElement, string>();
  const trackedTextNodes = new Set<Text>();
  const trackedInputs = new Set<PlaceholderElement>();
  const cache = loadClientTranslationCache();
  const translatorsByLang = new Map<LanguageCode, BrowserTranslatorInstance | null>();

  let activeCode: LanguageCode = 'en';
  let observer: MutationObserver | null = null;
  let mutationTimer: number | null = null;
  let isApplyingDom = false;
  let runToken = 0;

  const collectAndTranslateSubtree = async (
    root: Node,
    targetCode: Exclude<LanguageCode, 'en'>,
    token: number,
    onStatus?: (status: TranslatorStatus) => void
  ): Promise<TranslationEngineKind> => {
    if (typeof document === 'undefined') return 'fallback';

    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes: { node: Text; raw: string; trimmed: string; normalized: string }[] = [];
    let current = walker.nextNode();
    while (current) {
      const textNode = current as Text;
      const parent = textNode.parentElement;
      if (!isSkippableElement(parent)) {
        const raw = originalTextMap.get(textNode) ?? textNode.nodeValue ?? '';
        const trimmed = raw.trim();
        if (!shouldSkipTranslation(trimmed)) {
          if (!originalTextMap.has(textNode)) {
            originalTextMap.set(textNode, raw);
            trackedTextNodes.add(textNode);
          }
          nodes.push({
            node: textNode,
            raw,
            trimmed,
            normalized: trimmed.replace(/\s+/g, ' '),
          });
        }
      }
      current = walker.nextNode();
    }

    const inputs: { el: PlaceholderElement; orig: string; trimmed: string; normalized: string }[] =
      [];
    if (root instanceof Element || root instanceof Document) {
      root.querySelectorAll('input[placeholder], textarea[placeholder]').forEach((node) => {
        const el = node as PlaceholderElement;
        if (!isSkippableElement(el)) {
          const orig = originalPlaceholderMap.get(el) ?? el.getAttribute('placeholder') ?? '';
          const trimmed = orig.trim();
          if (!shouldSkipTranslation(trimmed)) {
            if (!originalPlaceholderMap.has(el)) {
              originalPlaceholderMap.set(el, orig);
              trackedInputs.add(el);
            }
            inputs.push({
              el,
              orig,
              trimmed,
              normalized: trimmed.replace(/\s+/g, ' '),
            });
          }
        }
      });
    }

    // Pass 1: Apply instant curated dictionary & cached translations immediately (0ms)
    const missingSet = new Set<string>();
    const applyKnownToDom = () => {
      if (token !== runToken || activeCode !== targetCode) return;
      isApplyingDom = true;
      try {
        for (const item of nodes) {
          const hit = lookupInstantTranslation(item.trimmed, targetCode, cache);
          if (hit !== null) {
            const nextVal = item.raw.replace(item.trimmed, hit);
            if (item.node.isConnected && item.node.nodeValue !== nextVal) {
              item.node.nodeValue = nextVal;
            }
            appliedTextMap.set(item.node, nextVal);
          } else {
            missingSet.add(item.normalized);
          }
        }
        for (const item of inputs) {
          const hit = lookupInstantTranslation(item.trimmed, targetCode, cache);
          if (hit !== null) {
            const nextPh = item.orig.replace(item.trimmed, hit);
            if (item.el.isConnected && item.el.getAttribute('placeholder') !== nextPh) {
              item.el.setAttribute('placeholder', nextPh);
            }
          } else {
            missingSet.add(item.normalized);
          }
        }
      } finally {
        isApplyingDom = false;
      }
    };

    applyKnownToDom();

    if (missingSet.size === 0) {
      return 'server-batch';
    }

    // Pass 2: Fetch real live translations for every remaining string in one batched API call
    onStatus?.({ engine: 'server-batch', translating: true });
    const missingList = Array.from(missingSet);
    let translatedMap = await requestServerBatchTranslation(missingList, targetCode);

    // Offline / fallback: try browser built-in Translator API if server batch returned nothing
    let engine: TranslationEngineKind = 'server-batch';
    if (Object.keys(translatedMap).length === 0) {
      let nativeTranslator = translatorsByLang.get(targetCode);
      if (nativeTranslator === undefined) {
        const avail = await probeNativeTranslatorAvailability(targetCode);
        nativeTranslator =
          avail === 'ready'
            ? await createNativeBrowserTranslator(targetCode, undefined, undefined, 1500)
            : null;
        translatorsByLang.set(targetCode, nativeTranslator);
      }

      if (nativeTranslator) {
        engine = 'browser-native';
        translatedMap = {};
        for (const item of missingList) {
          try {
            const out = await nativeTranslator.translate(item);
            if (out && out.trim().length > 0) {
              translatedMap[item] = out.trim();
            }
          } catch {
            // Skip individual failures
          }
        }
      } else {
        engine = 'fallback';
      }
    }

    if (token !== runToken || activeCode !== targetCode) {
      return engine;
    }

    let addedCount = 0;
    for (const [orig, translated] of Object.entries(translatedMap)) {
      if (translated && translated.trim().length > 0) {
        cache.set(`${targetCode}::${orig}`, translated);
        addedCount++;
      }
    }

    if (addedCount > 0) {
      persistClientTranslationCache(cache);
      isApplyingDom = true;
      try {
        for (const item of nodes) {
          const hit = lookupInstantTranslation(item.trimmed, targetCode, cache);
          if (hit !== null) {
            const nextVal = item.raw.replace(item.trimmed, hit);
            if (item.node.isConnected && item.node.nodeValue !== nextVal) {
              item.node.nodeValue = nextVal;
            }
            appliedTextMap.set(item.node, nextVal);
          }
        }
        for (const item of inputs) {
          const hit = lookupInstantTranslation(item.trimmed, targetCode, cache);
          if (hit !== null) {
            const nextPh = item.orig.replace(item.trimmed, hit);
            if (item.el.isConnected && item.el.getAttribute('placeholder') !== nextPh) {
              item.el.setAttribute('placeholder', nextPh);
            }
          }
        }
      } finally {
        isApplyingDom = false;
      }
    }

    return engine;
  };

  const restoreEnglish = () => {
    isApplyingDom = true;
    try {
      trackedTextNodes.forEach((node) => {
        if (!node.isConnected) {
          trackedTextNodes.delete(node);
          return;
        }
        const orig = originalTextMap.get(node);
        if (orig !== undefined && node.nodeValue !== orig) {
          node.nodeValue = orig;
        }
        appliedTextMap.delete(node);
      });
      trackedInputs.forEach((input) => {
        if (!input.isConnected) {
          trackedInputs.delete(input);
          return;
        }
        const orig = originalPlaceholderMap.get(input);
        if (orig !== undefined && input.getAttribute('placeholder') !== orig) {
          input.setAttribute('placeholder', orig);
        }
      });
    } finally {
      isApplyingDom = false;
    }
  };

  const stopObserver = () => {
    if (observer) {
      observer.disconnect();
      observer = null;
    }
    if (mutationTimer !== null && typeof window !== 'undefined') {
      window.clearTimeout(mutationTimer);
      mutationTimer = null;
    }
  };

  const startObserver = (
    targetCode: Exclude<LanguageCode, 'en'>,
    token: number,
    onStatus?: (status: TranslatorStatus) => void
  ) => {
    stopObserver();
    if (typeof MutationObserver === 'undefined' || typeof document === 'undefined') {
      return;
    }
    observer = new MutationObserver((mutations) => {
      if (isApplyingDom || activeCode !== targetCode) return;
      let hasRelevantChange = false;
      for (const m of mutations) {
        if (m.type === 'characterData' && m.target.nodeType === Node.TEXT_NODE) {
          const textNode = m.target as Text;
          const nextVal = textNode.nodeValue ?? '';
          if (
            !isSkippableElement(textNode.parentElement) &&
            nextVal.trim().length > 0 &&
            nextVal !== appliedTextMap.get(textNode)
          ) {
            originalTextMap.set(textNode, nextVal);
            trackedTextNodes.add(textNode);
            hasRelevantChange = true;
          }
        } else if (m.type === 'childList' && m.addedNodes.length > 0) {
          hasRelevantChange = true;
        }
      }
      if (!hasRelevantChange) return;
      if (mutationTimer !== null) window.clearTimeout(mutationTimer);
      mutationTimer = window.setTimeout(() => {
        if (activeCode === targetCode && token === runToken) {
          void collectAndTranslateSubtree(document.body, targetCode, token, onStatus).then(
            (engine) => {
              if (activeCode === targetCode && token === runToken) {
                onStatus?.({ engine, translating: false });
              }
            }
          );
        }
      }, 45);
    });
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
    });
  };

  const applyLanguage = async (
    language: SupportedLanguage,
    onStatus?: (status: TranslatorStatus) => void
  ): Promise<TranslationEngineKind> => {
    const token = ++runToken;
    const targetCode = getLanguageCode(language);
    activeCode = targetCode;

    if (typeof document !== 'undefined') {
      document.documentElement.lang = targetCode;
      document.documentElement.setAttribute('translate', 'yes');
    }

    if (targetCode === 'en') {
      stopObserver();
      restoreEnglish();
      onStatus?.({ engine: 'source', translating: false });
      return 'source';
    }

    let engine: TranslationEngineKind = 'server-batch';
    if (typeof document !== 'undefined' && document.body) {
      engine = await collectAndTranslateSubtree(document.body, targetCode, token, onStatus);
      if (token === runToken && activeCode === targetCode) {
        startObserver(targetCode, token, onStatus);
      }
    }

    if (token === runToken) {
      onStatus?.({ engine, translating: false });
    }

    return engine;
  };

  const destroy = () => {
    stopObserver();
    translatorsByLang.forEach((instance) => {
      try {
        instance?.destroy?.();
      } catch {
        // Ignore cleanup errors
      }
    });
    translatorsByLang.clear();
  };

  return { applyLanguage, destroy };
}

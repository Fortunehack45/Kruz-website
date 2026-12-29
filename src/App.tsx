import React, { useEffect, useRef, useState } from 'react';
import { StickyTopBar } from './components/StickyTopBar';
import { HeroSection } from './components/HeroSection';
import { FeaturePhoneSection } from './components/FeaturePhoneSection';
import { DarkStorySection } from './components/DarkStorySection';
import { BlogCommunitySection } from './components/BlogCommunitySection';
import { BlogIndexView, BlogPostView } from './components/BlogView';
import { HubDocumentPage } from './components/HubDocumentPage';
import {
  AboutUsPage,
  CareersPage,
  ContactPage,
  DownloadPage,
  NewsroomPage,
  SupportHubPage,
} from './components/BrandSupportPages';
import { YuboFooter } from './components/YuboFooter';
import { NavDrawer } from './components/YuboModals';
import { BLOG_ARTICLES, SUPPORTED_LANGUAGES } from './data/yuboData';
import type { SupportedLanguage } from './data/yuboData';
import { getArticleById } from './data/yuboLogic';
import { resolvePageRouteMeta } from './data/yuboPagesData';
import type { HubId } from './data/yuboPagesData';
import { createPageTranslatorController } from './utils/browserTranslator';
import { resolveActiveSection } from './utils/scrollChoreography';
import type { SectionKey } from './utils/scrollChoreography';

const LANGUAGE_STORAGE_KEY = 'kruz_selected_language';

type ActiveRoute =
  | { view: 'home' }
  | { view: 'blog-index' }
  | { view: 'blog-post'; articleId: string }
  | { view: 'page'; pageId: string; hubId?: HubId }
  | { view: 'download'; platform?: 'ios' | 'android' };

function readInitialLanguage(): SupportedLanguage {
  if (typeof window === 'undefined') return 'English';
  try {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved && SUPPORTED_LANGUAGES.includes(saved as SupportedLanguage)) {
      return saved as SupportedLanguage;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'English';
}

export default function App() {
  const [route, setRoute] = useState<ActiveRoute>({ view: 'home' });
  const [navOpen, setNavOpen] = useState(false);
  const [language, setLanguage] = useState<SupportedLanguage>(readInitialLanguage);
  const [isTranslating, setIsTranslating] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionKey>('hero');

  const translatorRef = useRef<ReturnType<typeof createPageTranslatorController> | null>(
    null
  );

  useEffect(() => {
    const controller = createPageTranslatorController();
    translatorRef.current = controller;
    return () => {
      controller.destroy();
      translatorRef.current = null;
    };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Ignore storage access errors
    }

    const controller = translatorRef.current;
    if (!controller) return;

    void controller.applyLanguage(language, (status) => {
      setIsTranslating(status.translating);
    });
  }, [language, route]);

  useEffect(() => {
    if (route.view !== 'home') {
      setActiveSection('hero');
      return;
    }

    const sectionIds: { key: SectionKey; id: string }[] = [
      { key: 'hero', id: 'hero' },
      { key: 'features', id: 'second-section-yubo' },
      { key: 'boring', id: 'boring' },
      { key: 'community', id: 'community' },
      { key: 'blog', id: 'blog' },
      { key: 'footer', id: 'footer' },
    ];

    let rafId = 0;
    const syncActiveSection = () => {
      rafId = 0;
      const bounds = sectionIds
        .map(({ key, id }) => {
          const el = document.getElementById(id);
          if (!el) return null;
          const top = el.getBoundingClientRect().top + window.scrollY;
          return { key, top };
        })
        .filter((b): b is { key: SectionKey; top: number } => b !== null);

      setActiveSection(resolveActiveSection(window.scrollY, bounds, 64));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(syncActiveSection);
      }
    };

    syncActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [route.view]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleOpenDownload = (platform?: 'ios' | 'android') => {
    setRoute({ view: 'download', platform });
    scrollToTop();
  };

  const handleGoHome = () => {
    setRoute({ view: 'home' });
    scrollToTop();
  };

  const handleOpenBlogIndex = () => {
    setRoute({ view: 'blog-index' });
    scrollToTop();
  };

  const handleOpenArticle = (articleId: string) => {
    setRoute({ view: 'blog-post', articleId });
    scrollToTop();
  };

  const handleOpenPage = (pageId: string, hubId?: HubId) => {
    setRoute({ view: 'page', pageId, hubId });
    scrollToTop();
  };

  const currentArticle =
    route.view === 'blog-post'
      ? getArticleById(BLOG_ARTICLES, route.articleId) ?? BLOG_ARTICLES[0]
      : null;

  const resolvedPage =
    route.view === 'page'
      ? resolvePageRouteMeta(route.pageId, route.hubId)
      : null;

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#0C0C0E]">
      <StickyTopBar
        activeSection={activeSection}
        isSubView={route.view !== 'home'}
        onOpenNav={() => setNavOpen(true)}
        onOpenDownload={handleOpenDownload}
        onGoHome={handleGoHome}
      />

      <main>
        {route.view === 'home' && (
          <>
            <HeroSection onOpenDownload={handleOpenDownload} />
            <FeaturePhoneSection onOpenDownload={handleOpenDownload} />
            <DarkStorySection onOpenDownload={handleOpenDownload} />
            <BlogCommunitySection
              onOpenArticle={handleOpenArticle}
              onOpenBlogIndex={handleOpenBlogIndex}
            />
          </>
        )}

        {route.view === 'blog-index' && (
          <BlogIndexView
            onSelectArticle={handleOpenArticle}
            onGoHome={handleGoHome}
          />
        )}

        {route.view === 'blog-post' && currentArticle && (
          <BlogPostView
            article={currentArticle}
            onSelectArticle={handleOpenArticle}
            onOpenBlogIndex={handleOpenBlogIndex}
            onGoHome={handleGoHome}
          />
        )}

        {route.view === 'download' && (
          <DownloadPage
            initialPlatform={route.platform}
            onGoHome={handleGoHome}
          />
        )}

        {route.view === 'page' && resolvedPage && (
          <>
            {resolvedPage.kind === 'document' && (
              <HubDocumentPage
                pageId={resolvedPage.pageId}
                hubId={resolvedPage.hubId}
                onSelectPage={handleOpenPage}
              />
            )}

            {resolvedPage.kind === 'about-us' && (
              <AboutUsPage
                onSelectPage={handleOpenPage}
                onOpenDownload={() => handleOpenDownload()}
              />
            )}

            {resolvedPage.kind === 'newsroom' && (
              <NewsroomPage
                onOpenArticle={handleOpenArticle}
                onSelectPage={(id) => handleOpenPage(id)}
              />
            )}

            {resolvedPage.kind === 'careers' && <CareersPage />}

            {resolvedPage.kind === 'contact-us' && <ContactPage />}

            {resolvedPage.kind === 'support-hub' && (
              <SupportHubPage
                activeTab={resolvedPage.pageId === 'faq' ? 'faq' : 'help-center'}
                onSelectPage={handleOpenPage}
              />
            )}
          </>
        )}
      </main>

      <YuboFooter
        language={language}
        isTranslating={isTranslating}
        onChangeLanguage={setLanguage}
        onSelectBlog={handleOpenBlogIndex}
        onSelectPage={handleOpenPage}
        onGoHome={handleGoHome}
      />

      <NavDrawer
        isOpen={navOpen}
        activePageId={route.view === 'page' ? route.pageId : undefined}
        onClose={() => setNavOpen(false)}
        onSelectBlog={handleOpenBlogIndex}
        onSelectPage={handleOpenPage}
        onOpenDownload={() => handleOpenDownload()}
      />
    </div>
  );
}

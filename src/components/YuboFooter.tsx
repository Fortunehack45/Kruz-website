import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { SIDEBAR_NAV_GROUPS, SUPPORTED_LANGUAGES } from '../data/yuboData';
import type { NavGroupItem, SupportedLanguage } from '../data/yuboData';
import type { HubId } from '../data/yuboPagesData';
import { YuboWordmark } from './YuboGraphics';

interface YuboFooterProps {
  language: SupportedLanguage;
  isTranslating?: boolean;
  onChangeLanguage: (lang: SupportedLanguage) => void;
  onSelectBlog: () => void;
  onSelectPage: (pageId: string, hubId?: HubId) => void;
  onGoHome: () => void;
}

const FOOTER_COLUMNS = SIDEBAR_NAV_GROUPS.filter((g) => g.id !== 'legal');
const HUB_GROUP_IDS = new Set<string>(['legal', 'safety-hub', 'privacy-hub', 'support']);

export function YuboFooter({
  language,
  isTranslating = false,
  onChangeLanguage,
  onSelectBlog,
  onSelectPage,
  onGoHome,
}: YuboFooterProps) {
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!langMenuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    window.addEventListener('mousedown', handleOutside);
    return () => window.removeEventListener('mousedown', handleOutside);
  }, [langMenuOpen]);

  const handleNavClick = (colId: string, item: NavGroupItem) => {
    if (item.action === 'blog') {
      onSelectBlog();
    } else if (item.targetId) {
      const hubHint = HUB_GROUP_IDS.has(colId) ? (colId as HubId) : undefined;
      onSelectPage(item.targetId, hubHint);
    }
  };

  return (
    <footer
      id="footer"
      className="w-full bg-[#0C0C0E] text-white pt-16 sm:pt-20 pb-10 px-6 sm:px-10 border-t border-white/10"
    >
      <div className="max-w-[1140px] mx-auto">
        {/* Top Kruz Wordmark + Mascot */}
        <div className="mb-10 sm:mb-12">
          <button
            type="button"
            onClick={onGoHome}
            className="cursor-pointer transition-transform duration-300 hover:scale-105"
            aria-label="Back to Kruz home"
          >
            <YuboWordmark variant="footer" className="h-10 sm:h-11 w-auto" />
          </button>
        </div>

        {/* 5-Column Directory */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-8 gap-y-10">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.id}>
              <h2 className="font-yubo-condensed text-white text-[18px] tracking-wide mb-4">
                {col.title}
              </h2>
              <ul className="space-y-2.5 text-[13px] text-white/75">
                {col.items.map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => handleNavClick(col.id, item)}
                      className="hover:text-[#FF5A36] transition-colors cursor-pointer text-left"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Centered Social Row */}
        <div className="mt-14 mb-10 flex items-center justify-center gap-4">
          {[
            {
              label: 'Instagram',
              infoId: 'about-us',
              svg: (
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0 3.675a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zm0 10.162a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              ),
            },
            {
              label: 'X',
              infoId: 'newsroom',
              svg: (
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              ),
            },
            {
              label: 'YouTube',
              infoId: 'about-us',
              svg: (
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              ),
            },
            {
              label: 'TikTok',
              infoId: 'community-guidelines',
              svg: (
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z" />
                </svg>
              ),
            },
            {
              label: 'LinkedIn',
              infoId: 'careers',
              svg: (
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                  <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              ),
            },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => onSelectPage(item.infoId)}
              aria-label={`Kruz on ${item.label}`}
              className="w-10 h-10 rounded-full bg-white text-[#0C0C0E] hover:bg-[#FF5A36] hover:text-white transition-colors flex items-center justify-center cursor-pointer"
            >
              {item.svg}
            </button>
          ))}
        </div>

        {/* Bottom Legal + Kruz Tagline + Working Browser-Translator Language Switcher */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px]">
          <div className="flex flex-wrap items-center justify-center gap-4 font-yubo-condensed tracking-wide text-[13px] text-white">
            <button
              type="button"
              onClick={() => onSelectPage('terms', 'legal')}
              className="hover:text-[#FF5A36] transition-colors cursor-pointer"
            >
              Terms
            </button>
            <button
              type="button"
              onClick={() => onSelectPage('legal-notice', 'legal')}
              className="hover:text-[#FF5A36] transition-colors cursor-pointer"
            >
              Legal Notice
            </button>
            <button
              type="button"
              onClick={() => onSelectPage('law-enforcement', 'legal')}
              className="hover:text-[#FF5A36] transition-colors cursor-pointer"
            >
              Law Enforcement
            </button>
          </div>

          <div className="text-white/60 font-medium text-center">
            © 2026 Kruz. All rights reserved.
          </div>

          {/* Language Switcher backed by browser built-in Translator API */}
          <div ref={langMenuRef} className="relative" data-no-translate="true">
            <button
              type="button"
              onClick={() => setLangMenuOpen((open) => !open)}
              aria-expanded={langMenuOpen}
              aria-haspopup="listbox"
              aria-label="Switch language"
              className="inline-flex items-center gap-1.5 text-white hover:text-[#FF5A36] font-semibold text-[13px] transition-colors cursor-pointer px-2 py-1 rounded-lg"
            >
              <span>{isTranslating ? `${language}…` : language}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  langMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {langMenuOpen && (
              <div
                role="listbox"
                aria-label="Select language"
                className="absolute right-0 bottom-full mb-2 w-40 rounded-2xl bg-[#151518] border border-white/15 py-1.5 shadow-2xl z-30"
              >
                {SUPPORTED_LANGUAGES.map((lang) => {
                  const selected = lang === language;
                  return (
                    <button
                      key={lang}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onClick={() => {
                        onChangeLanguage(lang);
                        setLangMenuOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-[13px] font-semibold transition-colors cursor-pointer flex items-center justify-between ${
                        selected
                          ? 'text-[#FF5A36] bg-white/10'
                          : 'text-white/85 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <span>{lang}</span>
                      {selected && <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A36]" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}

import React from 'react';
import { AppleIcon, AndroidIcon, YuboWordmark } from './YuboGraphics';
import type { SectionKey } from '../utils/scrollChoreography';
import { getHeaderContrastTheme } from '../utils/scrollChoreography';

interface StickyTopBarProps {
  activeSection: SectionKey;
  isSubView?: boolean;
  onOpenNav: () => void;
  onOpenDownload: (platform?: 'ios' | 'android') => void;
  onGoHome: () => void;
}

export function StickyTopBar({
  activeSection,
  isSubView = false,
  onOpenNav,
  onOpenDownload,
  onGoHome,
}: StickyTopBarProps) {
  const contrast = isSubView ? 'on-yellow' : getHeaderContrastTheme(activeSection);
  const isOnDark = contrast === 'on-dark';

  return (
    <header
      className="fixed top-0 left-0 right-0 z-40 pointer-events-none transition-all duration-300"
      aria-label="Primary navigation"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 py-4 sm:py-5 flex items-center justify-between">
        {/* Left: Circular black 2-line hamburger button */}
        <button
          type="button"
          onClick={onOpenNav}
          className={`pointer-events-auto w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#0C0C0E] text-white flex flex-col items-center justify-center gap-[5px] shadow-md transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer ${
            isOnDark ? 'ring-1 ring-white/25' : ''
          }`}
          aria-label="Open menu"
        >
          <span className="block w-4 h-[2.5px] bg-white rounded-full" />
          <span className="block w-4 h-[2.5px] bg-white rounded-full" />
        </button>

        {/* Center: Chunky Kruz wordmark + mascot */}
        <button
          type="button"
          onClick={onGoHome}
          className="pointer-events-auto cursor-pointer transition-transform duration-300 hover:scale-105 active:scale-95"
          aria-label="Kruz home"
        >
          <YuboWordmark className="h-9 sm:h-11 w-auto drop-shadow-[0_2px_6px_rgba(0,0,0,0.18)]" />
        </button>

        {/* Right: Black Apple | Android pill */}
        <div
          className={`pointer-events-auto inline-flex items-center bg-[#0C0C0E] text-white rounded-full px-1.5 py-1.5 shadow-md transition-all duration-300 ${
            isOnDark ? 'ring-1 ring-white/25' : ''
          }`}
        >
          <button
            type="button"
            onClick={() => onOpenDownload('ios')}
            className="px-3 py-1 hover:text-[#FF5A36] transition-colors cursor-pointer"
            aria-label="Download Kruz for iOS"
          >
            <AppleIcon className="w-[18px] h-[18px]" />
          </button>
          <span className="w-[1px] h-4 bg-white/25" aria-hidden="true" />
          <button
            type="button"
            onClick={() => onOpenDownload('android')}
            className="px-3 py-1 hover:text-[#FF5A36] transition-colors cursor-pointer"
            aria-label="Download Kruz for Android"
          >
            <AndroidIcon className="w-[18px] h-[18px]" />
          </button>
        </div>
      </div>
    </header>
  );
}

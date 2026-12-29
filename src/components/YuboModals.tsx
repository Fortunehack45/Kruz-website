import React, { useEffect, useState } from 'react';
import { ChevronDown, X } from 'lucide-react';
import { SIDEBAR_NAV_GROUPS } from '../data/yuboData';
import type { NavGroupItem } from '../data/yuboData';
import type { HubId } from '../data/yuboPagesData';

function useEscapeClose(isOpen: boolean, onClose: () => void) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);
}

interface NavDrawerProps {
  isOpen: boolean;
  activePageId?: string;
  onClose: () => void;
  onSelectBlog: () => void;
  onSelectPage: (pageId: string, hubId?: HubId) => void;
  onOpenDownload: () => void;
}

const HUB_GROUP_IDS = new Set<string>(['legal', 'safety-hub', 'privacy-hub', 'support']);

/**
 * Kruz Flame-Orange (#FF5A36) left slide-out sidebar drawer preserving the exact layout:
 * - "✕ Close" top-left trigger
 * - 6 collapsible uppercase accordion groups (ABOUT, COMMUNITY, SAFETY HUB, PRIVACY HUB, SUPPORT, LEGAL)
 */
export function NavDrawer({
  isOpen,
  activePageId,
  onClose,
  onSelectBlog,
  onSelectPage,
  onOpenDownload,
}: NavDrawerProps) {
  useEscapeClose(isOpen, onClose);
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({
    about: true,
    community: true,
    'safety-hub': true,
    'privacy-hub': true,
    support: true,
    legal: true,
  });

  const toggleGroup = (groupId: string) => {
    setExpandedGroups((prev) => ({ ...prev, [groupId]: !prev[groupId] }));
  };

  const handleItemClick = (groupId: string, item: NavGroupItem) => {
    onClose();
    if (item.action === 'blog') {
      onSelectBlog();
    } else if (item.action === 'download') {
      onOpenDownload();
    } else if (item.targetId) {
      const hubHint = HUB_GROUP_IDS.has(groupId) ? (groupId as HubId) : undefined;
      onSelectPage(item.targetId, hubHint);
    }
  };

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-300 ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
      aria-hidden={!isOpen}
    >
      {/* Dimmed Backdrop Scrim */}
      <div
        className="absolute inset-0 bg-black/50 transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Left Kruz Flame-Orange Slide-Out Drawer */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Kruz navigation sidebar"
        className={`relative z-10 w-full max-w-[390px] sm:max-w-[460px] h-full bg-[#FF5A36] text-[#0C0C0E] shadow-2xl flex flex-col transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Top-Left "✕ Close" Trigger */}
        <div className="px-7 sm:px-9 pt-6 pb-4 shrink-0 flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-3 text-[#0C0C0E] font-bold text-[16px] hover:opacity-70 transition-opacity cursor-pointer"
          >
            <X className="w-6 h-6 stroke-[2.2]" />
            <span>Close</span>
          </button>
        </div>

        {/* Scrollable Accordion Navigation Groups */}
        <nav
          aria-label="Site directory"
          className="flex-1 overflow-y-auto px-12 sm:px-16 pt-4 pb-12 space-y-6"
        >
          {SIDEBAR_NAV_GROUPS.map((group) => {
            const expanded = Boolean(expandedGroups[group.id]);
            return (
              <div key={group.id}>
                <button
                  type="button"
                  onClick={() => toggleGroup(group.id)}
                  aria-expanded={expanded}
                  className="inline-flex items-center gap-2 font-yubo-condensed text-[23px] tracking-wide text-[#0C0C0E] hover:opacity-75 transition-opacity cursor-pointer"
                >
                  <span>{group.title}</span>
                  <ChevronDown
                    className={`w-4 h-4 stroke-[3] transition-transform duration-200 ${
                      expanded ? 'rotate-0' : '-rotate-90'
                    }`}
                  />
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ease-out ${
                    expanded ? 'max-h-[360px] opacity-100 mt-2.5' : 'max-h-0 opacity-0 mt-0'
                  }`}
                >
                  <ul className="space-y-2">
                    {group.items.map((item) => {
                      const isCurrent = item.targetId && activePageId === item.targetId;
                      return (
                        <li key={item.label}>
                          <button
                            type="button"
                            onClick={() => handleItemClick(group.id, item)}
                            className={`text-[15px] transition-all cursor-pointer text-left ${
                              isCurrent
                                ? 'font-extrabold text-white translate-x-1'
                                : 'font-medium text-[#0C0C0E]/90 hover:text-white hover:translate-x-1'
                            }`}
                          >
                            {item.label}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            );
          })}
        </nav>
      </aside>
    </div>
  );
}

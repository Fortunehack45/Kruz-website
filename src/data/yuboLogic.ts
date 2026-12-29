import type { BlogArticle, SupportedLanguage } from './yuboData';

export function cycleStreamIndex(
  currentIndex: number,
  total: number,
  direction: 'next' | 'prev' = 'next'
): number {
  if (total <= 0) return 0;
  const normalized = ((currentIndex % total) + total) % total;
  return direction === 'next'
    ? (normalized + 1) % total
    : (normalized - 1 + total) % total;
}

export interface ValidationResult {
  valid: boolean;
  error?: string;
  normalized?: string;
}

export function validatePhoneNumber(input: string): ValidationResult {
  const trimmed = input.trim();
  if (!trimmed) {
    return { valid: false, error: 'Enter your phone number to receive the download link.' };
  }
  const digits = trimmed.replace(/[^\d+]/g, '');
  const numericOnly = digits.replace(/\+/g, '');
  if (numericOnly.length < 7 || numericOnly.length > 15) {
    return {
      valid: false,
      error: 'Please enter a valid mobile number (7 to 15 digits).',
    };
  }
  return { valid: true, normalized: digits };
}

export function getArticleById(
  articles: BlogArticle[],
  id: string
): BlogArticle | undefined {
  return articles.find((article) => article.id === id);
}

export function getNextArticle(
  articles: BlogArticle[],
  currentId: string
): BlogArticle | undefined {
  if (articles.length === 0) return undefined;
  const idx = articles.findIndex((a) => a.id === currentId);
  if (idx === -1) return articles[0];
  return articles[(idx + 1) % articles.length];
}

export function filterArticlesByQuery(
  articles: BlogArticle[],
  query: string,
  category?: string
): BlogArticle[] {
  const q = query.trim().toLowerCase();
  return articles.filter((a) => {
    const matchesCategory = !category || category === 'All' || a.category === category;
    if (!matchesCategory) return false;
    if (!q) return true;
    return (
      a.title.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q) ||
      a.excerpt.toLowerCase().includes(q)
    );
  });
}

export function getFooterLoveNote(lang: SupportedLanguage): string {
  switch (lang) {
    case 'Français':
      return 'Posts, Squads, Reels, Spaces et Post Market';
    case 'Español':
      return 'Posts, Squads, Reels, Spaces y Post Market';
    case 'Deutsch':
      return 'Posts, Squads, Reels, Spaces & Post Market';
    case 'Português':
      return 'Posts, Squads, Reels, Spaces e Post Market';
    case 'Italiano':
      return 'Post, Squad, Reel, Space e Post Market';
    case 'English':
    default:
      return 'Posts, Squads, Reels, Spaces & Post Market';
  }
}

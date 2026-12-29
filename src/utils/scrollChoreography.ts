export type SectionKey = 'hero' | 'features' | 'boring' | 'community' | 'blog' | 'footer';

export interface SectionBound {
  key: SectionKey;
  top: number;
}

export function clamp01(value: number): number {
  if (Number.isNaN(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

/**
 * Computes normalized 0..1 progress as a section travels through the viewport.
 */
export function computeSectionProgress(
  rectTop: number,
  rectHeight: number,
  viewportHeight: number
): number {
  const totalTravel = viewportHeight + rectHeight;
  if (totalTravel <= 0) return 0;
  return clamp01((viewportHeight - rectTop) / totalTravel);
}

/**
 * Resolves which section is currently under the fixed top navigation bar.
 */
export function resolveActiveSection(
  scrollY: number,
  bounds: SectionBound[],
  headerOffset = 64
): SectionKey {
  if (bounds.length === 0) return 'hero';
  const sorted = [...bounds].sort((a, b) => a.top - b.top);
  let active: SectionKey = sorted[0].key;
  const cursor = scrollY + headerOffset;
  for (const bound of sorted) {
    if (cursor >= bound.top) {
      active = bound.key;
    }
  }
  return active;
}

/**
 * Live yubo.live alternates acid-yellow (#F8FF30) and pitch-black (#0D0D0D) bands:
 * - Yellow bands: hero, boring, blog
 * - Dark bands: features, community, footer
 */
export function getHeaderContrastTheme(section: SectionKey): 'on-yellow' | 'on-dark' {
  return section === 'hero' || section === 'boring' || section === 'blog'
    ? 'on-yellow'
    : 'on-dark';
}

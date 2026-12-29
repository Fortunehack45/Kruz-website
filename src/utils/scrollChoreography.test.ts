import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clamp01,
  computeSectionProgress,
  getHeaderContrastTheme,
  resolveActiveSection,
} from './scrollChoreography';

test('clamp01 clamps out-of-range and NaN values', () => {
  assert.equal(clamp01(-0.5), 0);
  assert.equal(clamp01(1.8), 1);
  assert.equal(clamp01(0.42), 0.42);
  assert.equal(clamp01(Number.NaN), 0);
});

test('computeSectionProgress returns normalized scroll travel progress', () => {
  assert.equal(computeSectionProgress(900, 600, 900), 0);
  assert.equal(computeSectionProgress(-600, 600, 900), 1);
  assert.equal(computeSectionProgress(150, 600, 900), 0.5);
});

test('resolveActiveSection and adaptive header contrast match live yubo.live alternating bands', () => {
  const bounds = [
    { key: 'hero' as const, top: 0 },
    { key: 'features' as const, top: 900 },
    { key: 'boring' as const, top: 1800 },
    { key: 'community' as const, top: 2400 },
    { key: 'blog' as const, top: 3200 },
    { key: 'footer' as const, top: 4400 },
  ];

  assert.equal(resolveActiveSection(0, bounds), 'hero');
  assert.equal(resolveActiveSection(920, bounds), 'features');
  assert.equal(resolveActiveSection(1820, bounds), 'boring');
  assert.equal(resolveActiveSection(2450, bounds), 'community');
  assert.equal(resolveActiveSection(3300, bounds), 'blog');
  assert.equal(resolveActiveSection(4500, bounds), 'footer');

  assert.equal(getHeaderContrastTheme('hero'), 'on-yellow');
  assert.equal(getHeaderContrastTheme('features'), 'on-dark');
  assert.equal(getHeaderContrastTheme('boring'), 'on-yellow');
  assert.equal(getHeaderContrastTheme('community'), 'on-dark');
  assert.equal(getHeaderContrastTheme('blog'), 'on-yellow');
  assert.equal(getHeaderContrastTheme('footer'), 'on-dark');
});

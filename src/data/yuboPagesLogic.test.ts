import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CAREER_OPENINGS,
  DOCUMENT_PAGES,
  FAQ_ITEMS,
  HELP_CENTER_CATEGORIES,
  HUB_CONFIGS,
  filterCareersByTeam,
  filterFaqItems,
  filterHelpCategories,
  getAllSidebarTargetIds,
  resolvePageRouteMeta,
  validateContactForm,
  validateSafetyReportForm,
} from './yuboPagesData';

test('every sidebar directory target resolves cleanly to a full-page destination', () => {
  const targets = getAllSidebarTargetIds();
  assert.ok(targets.length >= 20, 'expected all sidebar pages to be registered');

  for (const id of targets) {
    const meta = resolvePageRouteMeta(id);
    assert.equal(meta.pageId, id, `target "${id}" should resolve to itself, not fallback`);
    if (meta.kind === 'document') {
      assert.ok(DOCUMENT_PAGES[id], `document page "${id}" must exist in DOCUMENT_PAGES`);
      assert.ok(
        DOCUMENT_PAGES[id].sections.length >= 2,
        `document page "${id}" should have rich structured sections`
      );
    }
  }
});

test('hub resolution preserves Legal vs Privacy Hub context for shared policies', () => {
  const fromLegal = resolvePageRouteMeta('privacy-policy', 'legal');
  assert.equal(fromLegal.hubId, 'legal');

  const fromPrivacy = resolvePageRouteMeta('privacy-policy', 'privacy-hub');
  assert.equal(fromPrivacy.hubId, 'privacy-hub');

  const terms = resolvePageRouteMeta('terms');
  assert.equal(terms.hubId, 'legal');
  assert.ok(HUB_CONFIGS.legal.tabs.some((t) => t.id === 'terms'));
});

test('careers team filter and FAQ/Help Center search filter accurately', () => {
  const safetyRoles = filterCareersByTeam(CAREER_OPENINGS, 'Trust & Safety');
  assert.ok(safetyRoles.length >= 1);
  assert.ok(safetyRoles.every((r) => r.team === 'Trust & Safety'));

  const postMarketFaqs = filterFaqItems(FAQ_ITEMS, 'Post Market');
  assert.ok(postMarketFaqs.length >= 1);
  assert.equal(postMarketFaqs[0].id, 'post-market-faq');

  const walletHelp = filterHelpCategories(HELP_CENTER_CATEGORIES, 'Wallet');
  assert.ok(walletHelp.length >= 1);
});

test('contact and safety report form validators enforce required fields', () => {
  assert.equal(
    validateContactForm({ name: '', email: 'a@b.com', message: 'Hello there friend' }).valid,
    false
  );
  assert.equal(
    validateContactForm({ name: 'Alex', email: 'not-an-email', message: 'Hello there friend' })
      .valid,
    false
  );
  assert.equal(
    validateContactForm({
      name: 'Ada',
      email: 'ada@unilag.edu.ng',
      message: 'We would love to launch an official campus Squad on Kruz.',
    }).valid,
    true
  );

  assert.equal(
    validateSafetyReportForm({ targetUsername: '', category: 'Harassment', details: 'Details here...' })
      .valid,
    false
  );
  assert.equal(
    validateSafetyReportForm({
      targetUsername: '@example_user',
      category: 'Harassment or Bullying',
      details: 'Disruptive messages inside the campus Space audio room.',
    }).valid,
    true
  );
});

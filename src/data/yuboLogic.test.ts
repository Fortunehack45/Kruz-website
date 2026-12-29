import test from 'node:test';
import assert from 'node:assert/strict';
import { BLOG_ARTICLES } from './yuboData';
import {
  cycleStreamIndex,
  filterArticlesByQuery,
  getArticleById,
  getFooterLoveNote,
  getNextArticle,
  validatePhoneNumber,
} from './yuboLogic';

test('cycleStreamIndex wraps cleanly forward and backward', () => {
  assert.equal(cycleStreamIndex(0, 3, 'next'), 1);
  assert.equal(cycleStreamIndex(2, 3, 'next'), 0);
  assert.equal(cycleStreamIndex(0, 3, 'prev'), 2);
  assert.equal(cycleStreamIndex(1, 0, 'next'), 0);
});

test('validatePhoneNumber rejects empty and short numbers and accepts valid numbers', () => {
  assert.equal(validatePhoneNumber('').valid, false);
  assert.equal(validatePhoneNumber('123').valid, false);
  const ok = validatePhoneNumber('+1 (415) 555-0199');
  assert.equal(ok.valid, true);
  assert.equal(ok.normalized, '+14155550199');
});

test('blog article lookup, next-article wrap, and category/search filtering work', () => {
  assert.equal(
    getArticleById(BLOG_ARTICLES, 'mask-mode-and-dm-privacy')?.title,
    'Mask Mode and Message Requests: How We Keep Campus Squads Safe'
  );
  assert.equal(
    getNextArticle(BLOG_ARTICLES, 'engineering-kruz-for-2gb-ram')?.id,
    'inside-the-kruz-post-market'
  );
  assert.equal(filterArticlesByQuery(BLOG_ARTICLES, 'Post Market').length, 1);
  assert.equal(filterArticlesByQuery(BLOG_ARTICLES, '', 'Safety').length, 1);
  assert.equal(filterArticlesByQuery(BLOG_ARTICLES, '').length, 4);
});

test('getFooterLoveNote returns Kruz tagline in all languages', () => {
  assert.equal(getFooterLoveNote('English'), 'Posts, Squads, Reels, Spaces & Post Market');
  assert.equal(getFooterLoveNote('Français'), 'Posts, Squads, Reels, Spaces et Post Market');
  assert.equal(getFooterLoveNote('Español'), 'Posts, Squads, Reels, Spaces y Post Market');
  assert.equal(getFooterLoveNote('Deutsch'), 'Posts, Squads, Reels, Spaces & Post Market');
});

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { renderSitemap } from '../scripts/sitemap.mjs';

const homepage = 'https://example.com/';
const page = '<a href="javascript:example()">Install</a>';
const original = renderSitemap(homepage, page, '', new Date('2026-01-01T12:00:00Z'));
const later = new Date('2026-02-01T23:30:00-06:00');

test('identical builds preserve the sitemap across days', () => {
  assert.match(original, /<lastmod>2026-01-01<\/lastmod>/);
  assert.equal(renderSitemap(homepage, Buffer.from(page), original, later), original);
});

test('page, bookmarklet and location changes use the new UTC date', () => {
  for (const [url, html] of [
    [homepage, page.replace('Install', 'Download')],
    [homepage, page.replace('example()', 'updated()')],
    ['https://example.com/new/', page],
  ]) {
    const updated = renderSitemap(url, html, original, later);
    assert.match(updated, /<lastmod>2026-02-02<\/lastmod>/);
    assert.ok(updated.includes(`<loc>${url}</loc>`));
    assert.equal(renderSitemap(url, html, updated, new Date('2027-01-01')), updated);
  }
});

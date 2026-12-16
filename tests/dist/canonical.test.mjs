import test from 'node:test';
import assert from 'node:assert/strict';
import { SITE, attr, pages } from './helpers.mjs';

for (const { path, html } of pages()) {
  test(`${path} declares its clean URL as canonical`, () => {
    const canonical = attr(html, /<link[^>]*rel="canonical"[^>]*>/, 'href');
    assert.equal(canonical, SITE + path);
  });

  test(`${path} uses the same URL for og:url`, () => {
    assert.equal(
      attr(html, /<meta[^>]*property="og:url"[^>]*>/, 'content'),
      attr(html, /<link[^>]*rel="canonical"[^>]*>/, 'href')
    );
  });
}

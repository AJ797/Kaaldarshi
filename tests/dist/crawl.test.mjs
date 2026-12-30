import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { DIST, SITE, pages } from './helpers.mjs';

const UNLISTED = ['/404', '/thanks'];
const built = pages();
const read = (name) => readFileSync(join(DIST, name), 'utf8');

test('the sitemap lists exactly the indexable pages', () => {
  const listed = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, loc]) => loc);
  const expected = built.filter((p) => !UNLISTED.includes(p.path)).map((p) => SITE + p.path);
  assert.deepEqual(listed.toSorted(), expected.toSorted());
});

test('robots.txt allows crawling and points at the sitemap', () => {
  assert.doesNotMatch(read('robots.txt'), /^Disallow:\s*\S/m);
  assert.ok(read('robots.txt').includes(`Sitemap: ${SITE}/sitemap.xml`));
});

test('no response header blocks indexing', () => {
  const config = readFileSync(join(DIST, '..', 'netlify.toml'), 'utf8');
  assert.doesNotMatch(config, /X-Robots-Tag/i);
});

for (const { path, html } of built) {
  const hidden = UNLISTED.includes(path);
  test(`${path} is ${hidden ? 'noindex' : 'indexable'}`, () => {
    assert.equal(/<meta[^>]*name="robots"[^>]*noindex/i.test(html), hidden);
  });

  test(`${path} is a lowercase, hyphenated URL`, () => {
    assert.match(path, /^\/[a-z0-9/-]*$/);
  });
}

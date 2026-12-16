import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { DIST, pages } from './helpers.mjs';

const UNLISTED = ['/404', '/thanks'];
const built = pages();

test('the sitemap lists exactly the indexable pages', () => {
  const xml = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
  const listed = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, loc]) => new URL(loc).pathname);
  const expected = built.map((p) => p.path).filter((p) => !UNLISTED.includes(p));
  assert.deepEqual(listed.toSorted(), expected.toSorted());
});

test('every page but the 404 has a redirect from its .html twin', () => {
  const rules = readFileSync(join(DIST, '_redirects'), 'utf8').split('\n');
  for (const { path } of built.filter((p) => p.path !== '/404')) {
    const from = path === '/' ? '/index.html' : `${path}.html`;
    assert.ok(rules.includes(`${from} ${path} 301!`), `missing rule for ${from}`);
  }
});

for (const { path, html } of built) {
  const hidden = UNLISTED.includes(path);
  test(`${path} is ${hidden ? 'noindex' : 'indexable'}`, () => {
    assert.equal(/<meta name="robots" content="noindex">/.test(html), hidden);
  });
}

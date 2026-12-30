import test from 'node:test';
import assert from 'node:assert/strict';
import { jsonLd, page, pages } from './helpers.mjs';

const types = (html) => jsonLd(html).map((block) => block['@type']);

for (const { path, html } of pages()) {
  test(`${path} identifies the organization and website`, () => {
    assert.ok(types(html).includes('Organization'));
    assert.ok(types(html).includes('WebSite'));
  });
}

test('/k-research marks up its three papers', () => {
  const papers = types(page('/k-research').html).filter((type) => type === 'ScholarlyArticle');
  assert.equal(papers.length, 3);
});

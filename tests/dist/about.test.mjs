import test from 'node:test';
import assert from 'node:assert/strict';
import { h1, jsonLd, main, page, pages, text, title } from './helpers.mjs';

test('/about has its pinned H1 and title', () => {
  assert.equal(h1(page('/about').html), 'About Kaaldarshi');
  assert.equal(title(page('/about').html), 'About Kaaldarshi');
});

test('the founder is named once, on /about only', () => {
  for (const { path, html } of pages()) {
    const mentions = text(html).split('Ariet Jha').length - 1;
    assert.equal(mentions, path === '/about' ? 1 : 0, path);
  }
});

test('/about marks up the founder and links them to the organization', () => {
  const blocks = jsonLd(page('/about').html);
  const person = blocks.find((block) => block['@type'] === 'Person');
  const org = blocks.find((block) => block['@type'] === 'Organization');
  assert.deepEqual(org.founder, { '@id': person['@id'] });
});

test('Udant and K Research link into the rest of the site', () => {
  const udant = main(page('/udant').html);
  assert.ok(udant.includes('href="/solutions/operational-intelligence/supply-chain-risk"'));
  assert.ok(udant.includes('href="/industries/logistics"'));
  assert.ok(main(page('/k-research').html).includes('href="/insights"'));
});

test('/about names the markets as current focus, not a limit', () => {
  const copy = text(page('/about').html);
  assert.match(copy, /India, the Middle East, the United States and Europe/);
  assert.match(copy, /none of them is a limit/);
});

test('owner-written headings are unchanged', () => {
  assert.equal(h1(page('/').html), 'Our product is information.');
  assert.equal(h1(page('/udant').html), 'Institutional intelligence tooling, built for analysts.');
  assert.equal(h1(page('/k-research').html), 'The research arm of Kaaldarshi.');
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { DIST, h1, jsonLd, main, page, pages, title } from './helpers.mjs';

test('/industries/logistics has its pinned H1 and title', () => {
  const { html } = page('/industries/logistics');
  assert.equal(h1(html), 'Logistics data analytics services');
  assert.equal(title(html), 'Logistics Data Analytics Services | Kaaldarshi');
  assert.ok(jsonLd(html).some((block) => block['@type'] === 'BreadcrumbList'));
});

test('/industries/logistics links the services it names', () => {
  const { html } = page('/industries/logistics');
  const services = new Set(main(html).match(/href="\/solutions\/[a-z-]+\/[a-z-]+"/g));
  assert.ok(services.size >= 5, `${services.size} services`);
});

test('services that serve an industry link to it', () => {
  const folder = new URL('../../src/content/services/', import.meta.url);
  const tagged = readdirSync(folder).filter((name) =>
    /industries:[^\n]*logistics/.test(readFileSync(new URL(name, folder), 'utf8'))
  );
  assert.ok(tagged.length >= 5);
  for (const name of tagged) {
    const { path, html } = pages().find(({ path }) => path.endsWith(`/${name.replace('.md', '')}`));
    const related = html.match(/<section[^>]*id="related"[\s\S]*?<\/section>/)[0];
    assert.ok(related.includes('href="/industries/logistics"'), path);
  }
});

test('/industries redirects to the only industry page', () => {
  const config = readFileSync(join(DIST, '..', 'netlify.toml'), 'utf8');
  assert.match(
    config,
    /\[\[redirects\]\]\s+from = "\/industries"\s+to = "\/industries\/logistics"\s+status = 301/
  );
});

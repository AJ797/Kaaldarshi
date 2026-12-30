import test from 'node:test';
import assert from 'node:assert/strict';
import { PILLARS, SERVICES } from '../fixtures/solutions.mjs';
import { attr, h1, jsonLd, page, title } from './helpers.mjs';

const main = (html) => html.match(/<main[\s\S]*<\/main>/)[0];
const links = (html) => [...main(html).matchAll(/<a\s[^>]*href="([^"]*)"/g)].map(([, href]) => href);
const crumbs = (html) => html.match(/<nav[^>]*aria-label="Breadcrumb"[\s\S]*?<\/nav>/)?.[0] ?? '';

for (const { path, h1: heading, seoTitle } of [...PILLARS, ...SERVICES]) {
  test(`${path} has its pinned H1 and title`, () => {
    assert.equal(h1(page(path).html), heading);
    assert.equal(title(page(path).html), seoTitle);
  });
}

for (const { path, pillar, h1: heading } of SERVICES) {
  test(`${path} leads back up and describes itself as a service`, () => {
    const { html } = page(path);
    for (const parent of ['/', '/solutions', `/solutions/${pillar}`]) {
      assert.ok(crumbs(html).includes(`href="${parent}"`), `breadcrumb to ${parent}`);
    }
    const blocks = jsonLd(html);
    const service = blocks.find((block) => block['@type'] === 'Service');
    assert.equal(service.serviceType, heading);
    assert.equal(service.description, attr(html, /<meta[^>]*name="description"[^>]*>/, 'content'));
    assert.deepEqual(service.areaServed, ['India', 'Middle East', 'United States', 'European Union']);
    const list = blocks.find((block) => block['@type'] === 'BreadcrumbList');
    assert.equal(list.itemListElement.length, 4);
  });

  test(`${path} links related services and the matching enquiry`, () => {
    const hrefs = links(page(path).html);
    const related = new Set(hrefs.filter((href) => SERVICES.some((s) => s.path === href && s.path !== path)));
    assert.ok(related.size >= 2, `${related.size} related services`);
    assert.ok(hrefs.includes(`/contact?need=solutions-${pillar}`));
  });
}

for (const { path, slug } of PILLARS) {
  test(`${path} links every one of its services`, () => {
    const hrefs = links(page(path).html);
    for (const service of SERVICES.filter((s) => s.pillar === slug)) {
      assert.ok(hrefs.includes(service.path), service.path);
    }
  });
}

test('/solutions links the six pillars in order and every service', () => {
  const { html } = page('/solutions');
  assert.equal(h1(html), 'Data and analytics services');
  assert.equal(title(html), 'Data and Analytics Services | Kaaldarshi');
  const hrefs = links(html);
  const order = [...new Set(hrefs.filter((href) => PILLARS.some((p) => p.path === href)))];
  assert.deepEqual(order, PILLARS.map((p) => p.path));
  for (const { path } of SERVICES) assert.ok(hrefs.includes(path), path);
});

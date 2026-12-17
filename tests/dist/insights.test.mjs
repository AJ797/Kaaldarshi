import test from 'node:test';
import assert from 'node:assert/strict';
import { SITE, h1, jsonLd, main, page, title } from './helpers.mjs';

const INSIGHTS = {
  '/insights/3pl-analytics': [
    '3PL analytics: the metrics that move margin',
    '3PL Analytics: The Metrics That Move Margin | Kaaldarshi',
  ],
  '/insights/demand-forecasting-in-logistics': [
    'Demand forecasting in logistics',
    'Demand Forecasting in Logistics | Kaaldarshi',
  ],
  '/insights/erp-vs-crm': [
    'ERP vs CRM: which does a growing company need first?',
    'ERP vs CRM: Which to Build First | Kaaldarshi',
  ],
  '/insights/shipping-chokepoints': [
    'Shipping chokepoints and the operations that depend on them',
    'Shipping Chokepoints Explained | Kaaldarshi',
  ],
};

for (const [path, [heading, seoTitle]] of Object.entries(INSIGHTS)) {
  test(`${path} is a dated article by the organization`, () => {
    const { html } = page(path);
    assert.equal(h1(html), heading);
    assert.equal(title(html), seoTitle);
    const article = jsonLd(html).find((block) => block['@type'] === 'Article');
    assert.deepEqual(article.author, { '@id': `${SITE}/#organization` });
    assert.match(html, new RegExp(`<time[^>]*datetime="${article.datePublished}"`));
  });
}

test('/insights lists every article and points to the research', () => {
  const { html } = page('/insights');
  assert.equal(h1(html), 'Insights');
  for (const path of [...Object.keys(INSIGHTS), '/k-research']) {
    assert.ok(main(html).includes(`href="${path}"`), path);
  }
});

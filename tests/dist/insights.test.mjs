import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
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
  '/insights/what-is-mlops': [
    'What is MLOps? How machine learning models are run in production',
    'What Is MLOps? A Practical Guide | Kaaldarshi',
  ],
  '/insights/llmops-vs-mlops': [
    'LLMOps vs MLOps: what changes when the model is a language model',
    "LLMOps vs MLOps: What Changes and What Doesn't | Kaaldarshi",
  ],
  '/insights/ml-model-monitoring': [
    'ML model monitoring: drift, delayed outcomes and what to watch',
    'ML Model Monitoring and Drift Detection | Kaaldarshi',
  ],
  '/insights/llm-evaluation': [
    'LLM evaluation: how to test a language model application',
    'LLM Evaluation: Testing LLM Applications | Kaaldarshi',
  ],
  '/insights/etl-vs-elt': [
    'ETL vs ELT: which data pipeline pattern to use',
    'ETL vs ELT: Which Pipeline Pattern to Use | Kaaldarshi',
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

test('articles with questions show them', () => {
  const folder = new URL('../../src/content/insights/', import.meta.url);
  const asked = readdirSync(folder).filter((name) => /\nfaqs:\n/.test(readFileSync(new URL(name, folder), 'utf8')));
  assert.ok(asked.length >= 5, `${asked.length} articles with questions`);
  for (const name of asked) {
    const source = readFileSync(new URL(name, folder), 'utf8');
    const { html } = page(`/insights/${name.replace('.md', '')}`);
    const questions = html.match(/<section[^>]*id="questions"[\s\S]*?<\/section>/)?.[0] ?? '';
    assert.equal(questions.split('<details').length - 1, source.split('\n  - q:').length - 1, name);
  }
});

test('service pages list the guides that point to them', () => {
  const pairs = [
    ['/solutions/platform-operations/mlops', '/insights/what-is-mlops'],
    ['/solutions/platform-operations/llmops', '/insights/llm-evaluation'],
    ['/solutions/data-engineering/data-pipelines', '/insights/etl-vs-elt'],
  ];
  for (const [service, guide] of pairs) {
    const reading = page(service).html.match(/<section[^>]*id="reading"[\s\S]*?<\/section>/)?.[0] ?? '';
    assert.ok(reading.includes(`href="${guide}"`), `${service} does not list ${guide}`);
  }
});

test('/insights lists every article and points to the research', () => {
  const { html } = page('/insights');
  assert.equal(h1(html), 'Insights');
  for (const path of [...Object.keys(INSIGHTS), '/k-research']) {
    assert.ok(main(html).includes(`href="${path}"`), path);
  }
});

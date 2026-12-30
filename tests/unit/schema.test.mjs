import test from 'node:test';
import assert from 'node:assert/strict';
import { paperMonth, papers } from '../../src/lib/papers.ts';
import {
  articleSchema,
  breadcrumbSchema,
  organizationSchema,
  personSchema,
  scholarlyArticleSchema,
  serializeJsonLd,
  serviceSchema,
  websiteSchema,
} from '../../src/lib/schema.ts';

const SITE = 'https://kaaldarshi.systems';
const ORG = { '@id': `${SITE}/#organization` };

test('serializeJsonLd escapes < so copy cannot close the script tag', () => {
  const json = serializeJsonLd({ a: '</script><x>' });
  assert.equal(json.includes('<'), false);
  assert.deepEqual(JSON.parse(json), { a: '</script><x>' });
});

test('organizationSchema identifies the company', () => {
  const org = organizationSchema(SITE);
  assert.equal(org['@type'], 'Organization');
  assert.equal(org['@id'], ORG['@id']);
  assert.equal(org.name, 'Kaaldarshi');
  assert.equal(org.url, `${SITE}/`);
  assert.equal(org.logo, `${SITE}/logo.png`);
  assert.equal(org.email, 'contact@kaaldarshi.systems');
});

test('websiteSchema is published by the organization', () => {
  const site = websiteSchema(SITE);
  assert.equal(site['@type'], 'WebSite');
  assert.equal(site.url, `${SITE}/`);
  assert.deepEqual(site.publisher, ORG);
});

test('breadcrumbSchema numbers its items from 1 with absolute URLs', () => {
  const crumbs = breadcrumbSchema(
    [
      { name: 'Home', path: '/' },
      { name: 'Solutions', path: '/solutions' },
    ],
    SITE
  );
  assert.equal(crumbs['@type'], 'BreadcrumbList');
  assert.deepEqual(
    crumbs.itemListElement.map((i) => [i.position, i.name, i.item]),
    [
      [1, 'Home', `${SITE}/`],
      [2, 'Solutions', `${SITE}/solutions`],
    ]
  );
});

test('serviceSchema names the provider and the markets served', () => {
  const service = serviceSchema(
    {
      name: 'MLOps services',
      description: 'd',
      path: '/solutions/platform-operations/mlops',
      serviceType: 'MLOps services',
    },
    SITE
  );
  assert.equal(service['@type'], 'Service');
  assert.equal(service.url, `${SITE}/solutions/platform-operations/mlops`);
  assert.deepEqual(service.areaServed, ['India', 'Middle East', 'United States', 'European Union']);
  assert.deepEqual(service.provider, ORG);
});

test('articleSchema credits the organization and dates the article', () => {
  const base = { headline: 'h', description: 'd', path: '/insights/x', published: new Date('2026-12-16') };
  const article = articleSchema(base, SITE);
  assert.equal(article['@type'], 'Article');
  assert.deepEqual(article.author, ORG);
  assert.equal(article.datePublished, '2026-12-16');
  assert.equal(article.dateModified, '2026-12-16');
  const revised = articleSchema({ ...base, updated: new Date('2027-01-02') }, SITE);
  assert.equal(revised.dateModified, '2027-01-02');
});

test('scholarlyArticleSchema points at the published record and names no author', () => {
  const paper = scholarlyArticleSchema(papers[0]);
  assert.equal(paper['@type'], 'ScholarlyArticle');
  assert.equal(paper.headline, papers[0].title);
  assert.equal(paper.url, 'https://openreview.net/forum?id=uZuaQlxfwG');
  assert.equal(paper.datePublished, '2026-09');
  assert.equal('author' in paper, false);
});

test('scholarlyArticleSchema links a DOI only where one exists', () => {
  assert.deepEqual(
    papers.map((paper) => scholarlyArticleSchema(paper).sameAs),
    [
      undefined,
      'https://doi.org/10.5281/zenodo.21063048',
      'https://doi.org/10.5281/zenodo.18154827',
    ]
  );
});

test('personSchema describes the founder', () => {
  const person = personSchema(SITE);
  assert.equal(person['@type'], 'Person');
  assert.equal(person.name, 'Ariet Jha');
  assert.deepEqual(person.worksFor, ORG);
});

test('organizationSchema names the founder by reference', () => {
  assert.deepEqual(organizationSchema(SITE).founder, { '@id': personSchema(SITE)['@id'] });
});

test('paperMonth formats a paper date for display', () => {
  assert.deepEqual(papers.map(paperMonth), ['Sep 2026', 'Jun 2026', 'Jan 2026']);
});

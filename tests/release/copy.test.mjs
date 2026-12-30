/* The copy rules, checked on the built pages. Each test is named after its
   page, so one page can be run alone:
     npm run test:release -- --test-name-pattern="supply-chain-risk" */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { pages, text } from '../dist/helpers.mjs';

/* Promises we do not make, clients we do not claim, and words that say
   nothing. Udant and K Research are the owner's own copy and are exempt. */
const BANNED =
  /\b(guarantee[sd]?|always|zero downtime|uptime|SLAs?|our clients?|we work with|synergy|synergies|unlock(s|ed|ing)?|leverag(e|es|ed|ing)|cutting-edge|seamless(ly)?|world-class|best-in-class|state-of-the-art|game-chang\w+|empower\w*|holistic\w*|robust\w*|delv(e|es|ing)|tapestry)\b|100%/i;

/* Systems are built in-house and cloud providers are not named, so a product
   name here would claim a partnership that does not exist. */
const PRODUCTS =
  /\b(Odoo|SAP|Salesforce|Zoho|HubSpot|Dynamics|NetSuite|Oracle|Snowflake|Databricks|AWS|Azure|Google Cloud|GCP|Power BI|Tableau|Looker|Kafka|Airflow|Kubernetes|OpenAI|ChatGPT|Anthropic|Claude|Gemini)\b/;

const EXEMPT = ['/udant', '/k-research'];

const frontmatter = (folder, slug) =>
  readFileSync(new URL(`../../src/content/${folder}/${slug}.md`, import.meta.url), 'utf8').split('---')[1];
const query = (folder, slug) => frontmatter(folder, slug).match(/primaryQuery: "(.+)"/)[1];

/* Read from the folders, so a new page is held to the rules from its first build. */
const slugs = (folder) =>
  readdirSync(new URL(`../../src/content/${folder}/`, import.meta.url))
    .filter((name) => name.endsWith('.md'))
    .map((name) => name.slice(0, -3));
const pillarOf = (slug) => frontmatter('services', slug).match(/pillar: "?([a-z-]+)/)[1];

/** path → what its body owes the reader */
const BODIES = new Map([
  ...slugs('services').map((slug) => [`/solutions/${pillarOf(slug)}/${slug}`, { words: [600, 1200], query: query('services', slug), faqs: [3, 5] }]),
  ...slugs('pillars').map((slug) => [`/solutions/${slug}`, { words: [900, 1600], query: query('pillars', slug) }]),
  ...slugs('insights').map((slug) => [
    `/insights/${slug}`,
    { words: [1500, 2600], query: query('insights', slug), ...(/\nfaqs:\n/.test(frontmatter('insights', slug)) && { faqs: [3, 5] }) },
  ]),
  ...slugs('industries').map((slug) => [`/industries/${slug}`, { words: [900, 1600], query: query('industries', slug) }]),
  ['/solutions', { words: [350, 900], query: 'data and analytics services' }],
]);

const bodyOf = (html) => text(html.match(/<div class="prose" data-body[^>]*>([\s\S]*?)<\/div>/)?.[1] ?? '');
const mainOf = (html) => text(html.match(/<main[\s\S]*<\/main>/)[0]);
const around = (copy, match) => copy.slice(Math.max(0, match.index - 40), match.index + 60);

for (const { path, html } of pages()) {
  const name = path === '/solutions' ? 'solutions-hub' : path;

  if (!EXEMPT.includes(path)) {
    test(`${name} makes no promises and uses no filler`, () => {
      const match = BANNED.exec(mainOf(html));
      assert.equal(match, null, match && `"…${around(mainOf(html), match)}…"`);
    });
  }

  if (path.startsWith('/solutions') || path.startsWith('/industries')) {
    test(`${name} names no third-party product`, () => {
      const match = PRODUCTS.exec(mainOf(html));
      assert.equal(match, null, match && `"…${around(mainOf(html), match)}…"`);
    });
  }

  const owed = BODIES.get(path);
  if (!owed) continue;
  const body = bodyOf(html);

  test(`${name} is long enough to be useful and no longer`, () => {
    const count = body.split(/\s+/).filter(Boolean).length;
    assert.ok(count >= owed.words[0] && count <= owed.words[1], `${count} words, expected ${owed.words.join('-')}`);
  });

  test(`${name} uses the words people search for`, () => {
    assert.ok(body.toLowerCase().includes(owed.query.toLowerCase()), `no "${owed.query}" in the body`);
  });

  test(`${name} spares the em dashes`, () => {
    assert.ok(body.split('—').length - 1 <= 2, 'more than two em dashes');
  });

  if (owed.faqs) {
    test(`${name} answers three to five questions`, () => {
      const count = [...html.matchAll(/<details[^>]*>\s*<summary[^>]*>\s*<span[^>]*>[^<]/g)].length;
      assert.ok(count >= owed.faqs[0] && count <= owed.faqs[1], `${count} questions`);
    });
  }
}

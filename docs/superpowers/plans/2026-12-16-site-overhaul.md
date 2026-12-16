# Kaaldarshi Site Overhaul Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the 3-page Kaaldarshi site into a 39-page, search-ready site that presents three arms with Solutions leading, after first shipping the technical SEO fixes on their own.

**Architecture:** Astro static build. Solutions, industries and insights are content collections, so routes, navigation, sitemap, redirects and structured data all derive from the same data. Pure logic (URLs, crawl files, schema, form pre-select) lives in `src/lib/*.ts` and is unit-tested with Node's built-in runner; everything else is verified by tests that read the built `dist/` output.

**Tech Stack:** Astro 7.4.10, Netlify (static + Netlify Forms), Node 24 (`node:test`, native `.ts` type stripping), `sharp` 0.35.6 (dev-only, image generation).

**Spec:** `docs/superpowers/specs/2026-12-16-site-overhaul-design.md` and `docs/superpowers/specs/2026-12-16-site-overhaul-keyword-map.md`. Read both.

## Global Constraints

- Static output, `build.format: 'file'`, Netlify. No server runtime.
- CSP stays `'self'` everywhere: no inline executable `<script>`, no `<style>` blocks, **no `style=""` attributes**, no `data:` URIs. The only inline script allowed is `<script type="application/ld+json">` (a non-executed data block).
- Design system in `src/styles/global.css` is reused; motion durations only `--t-100`, `--quick` (150ms), `--t-200`, `--enter` (300ms); only `transform`/`opacity` animate; `prefers-reduced-motion` honoured.
- Tests use `node:test` + `node:assert/strict` only. Test files are `.test.mjs`. No new runtime dependency. One new devDependency: `sharp@0.35.6` (exact).
- `src/lib/*.ts` uses erasable TypeScript only (no `enum`, no `namespace`, no parameter properties) so Node can import it directly.
- Sanskrit in IAST only. New IAST characters go in `tools/iast-glyphs.txt`, then re-run `bash tools/subset-iast.sh`.
- Owner-written H1s are preserved verbatim: `/` "Our product is information.", `/udant` "Institutional intelligence tooling, built for analysts.", `/k-research` "The research arm of Kaaldarshi." The home lede and kicker are preserved. On these three pages the title tag carries the search language.
- The only corporate line is the home footer: `© Kaaldarshi Pvt Ltd · Est. 2026`.
- Addresses come from `src/lib/site.ts` (`CONTACT_EMAIL`, `UDANT_EMAIL`).
- New pages: US spelling in slugs, titles, H1 and H2. Owner prose on Udant and K Research keeps its British spelling.
- Title format `<Primary need> | Kaaldarshi`, ≤ 60 characters. Meta description unique per page, ≤ 155 characters.
- `areaServed` in structured data: `["India", "United States", "European Union"]`.
- Copy rules (enforced by `tests/release/copy.test.mjs`): no invented proof (client names, logos, metrics, testimonials, certifications, partner badges, headcount); practice is described, never promised; no client type headlined; founder named once, on About only, as "Ariet Jha"; no third-party platform or cloud-provider names on Solutions or industry pages.
- Work on branch `release-1a` (Tasks 1–5), then `release-1b` from updated `main` (Tasks 6–21). Commits end with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Review Focus

1. **Netlify routing of nested `file`-format pages.** `/solutions/data-engineering` is `solutions/data-engineering.html` beside a directory `solutions/data-engineering/`. Expected: the clean URL returns 200 with no redirect to a trailing slash. Pinned by the deploy-preview check in Task 21, step 5.
2. **`.html` → clean 301 rules looping on Netlify.** Expected: `/udant.html` → one 301 → `/udant` 200. Pinned by the deploy-preview check in Task 5, step 6.
3. **Copy containing `<` or `</script>` inside JSON-LD.** Expected: it cannot break out of the data block. Pinned by `serializeJsonLd escapes <` in Task 4.
4. **A hostile or unknown `?need=` value on `/contact`.** Expected: ignored; no option is selected, nothing is injected. Pinned by `pickNeed rejects values not in the list` in Task 8.
5. **Mobile menu left open while the window widens past 860px.** Expected: the menu closes and page scroll is restored. Pinned by Task 7, step 6.

---

## File Structure

```
astro.config.mjs                      modify: register netlifyRedirects()
package.json                          modify: scripts test / test:dist / test:release; sharp devDep
integrations/netlify-redirects.mjs    create: writes dist/_redirects at build:done
src/content.config.ts                 create: pillars, services, industries, insights, caseStudies
src/content/{pillars,services,industries,insights}/*.md   create: entries
src/lib/urls.ts        create  canonicalPath, absoluteUrl
src/lib/crawl.ts       create  buildRedirects, buildSitemap
src/lib/schema.ts      create  JSON-LD builders + serializeJsonLd
src/lib/papers.ts      create  the three papers (moved out of k-research.astro)
src/lib/contact.ts     create  NEEDS, pickNeed
src/scripts/site.ts    create  scroll, reveal, rail, tabs (moved out of Base.astro)
src/scripts/nav.ts     create  Solutions panel + mobile menu
src/scripts/contact.ts create  ?need= pre-select
src/components/        create  JsonLd, Breadcrumbs, ServiceRows, EngagementSteps, Faq, RelatedLinks, CtaBand
                       modify  SiteHeader, SiteFooter, Ticker
src/layouts/Base.astro modify  canonical, images, JSON-LD, noindex, scripts
src/pages/             modify  index, udant, k-research, thanks, 404, sitemap.xml.js
                       create  solutions/index, solutions/[pillar], solutions/[pillar]/[service],
                               industries/[industry], insights/index, insights/[slug],
                               about, contact, privacy
tools/make-images.mjs  create  og.png 1200×630, logo.png 512×512
tests/unit/*.test.mjs  tests/dist/*.test.mjs  tests/release/*.test.mjs  tests/fixtures/solutions.mjs
```

## Pinned page table

Source of truth for slugs, H1s and titles. `tests/fixtures/solutions.mjs` exports it verbatim as `PILLARS` and `SERVICES`.

| Pillar slug | Order | H1 | seoTitle |
| --- | --- | --- | --- |
| `data-engineering` | 1 | Data engineering services | Data Engineering Services \| Kaaldarshi |
| `business-systems` | 2 | Custom ERP and CRM development | Custom ERP and CRM Development \| Kaaldarshi |
| `analytics-ai` | 3 | Advanced analytics and AI services | Advanced Analytics and AI Services \| Kaaldarshi |
| `operational-intelligence` | 4 | Operational intelligence | Operational Intelligence \| Kaaldarshi |
| `platform-operations` | 5 | Data platform services | Data Platform Services \| Kaaldarshi |
| `strategy` | 6 | Data strategy consulting | Data Strategy Consulting \| Kaaldarshi |

| Pillar | Service slug | H1 | seoTitle |
| --- | --- | --- | --- |
| data-engineering | `data-modeling` | Data modeling services | Data Modeling Services \| Kaaldarshi |
| data-engineering | `data-pipelines` | Data pipeline development | Data Pipeline Development \| Kaaldarshi |
| data-engineering | `platform-modernization` | Data platform modernization | Data Platform Modernization \| Kaaldarshi |
| data-engineering | `systems-integration` | Data integration services | Data Integration Services \| Kaaldarshi |
| business-systems | `custom-erp-development` | Custom ERP development | Custom ERP Development \| Kaaldarshi |
| business-systems | `custom-crm-development` | Custom CRM development | Custom CRM Development \| Kaaldarshi |
| business-systems | `custom-software` | Custom business software development | Custom Business Software Development \| Kaaldarshi |
| analytics-ai | `predictive-analytics` | Predictive analytics services | Predictive Analytics Services \| Kaaldarshi |
| analytics-ai | `demand-forecasting` | Demand forecasting services | Demand Forecasting Services \| Kaaldarshi |
| analytics-ai | `machine-learning` | Machine learning development services | Machine Learning Development Services \| Kaaldarshi |
| analytics-ai | `business-intelligence` | Business intelligence services | Business Intelligence Services \| Kaaldarshi |
| operational-intelligence | `real-time-monitoring` | Real-time operations monitoring | Real-Time Operations Monitoring \| Kaaldarshi |
| operational-intelligence | `kpi-systems` | KPI dashboard development | KPI Dashboard Development \| Kaaldarshi |
| operational-intelligence | `anomaly-detection` | Anomaly detection services | Anomaly Detection Services \| Kaaldarshi |
| operational-intelligence | `supply-chain-risk` | Supply chain risk monitoring | Supply Chain Risk Monitoring \| Kaaldarshi |
| platform-operations | `mlops` | MLOps services | MLOps Services \| Kaaldarshi |
| platform-operations | `llmops` | LLMOps services | LLMOps Services \| Kaaldarshi |
| platform-operations | `managed-operations` | Managed analytics services | Managed Analytics Services \| Kaaldarshi |
| strategy | `data-audit` | Data audit services | Data Audit Services \| Kaaldarshi |
| strategy | `data-roadmap` | Data and AI roadmap | Data and AI Roadmap \| Kaaldarshi |

Each entry's `primaryQuery` is its H1 lower-cased. Supporting queries come from keyword map section 5.

| Path | H1 | seoTitle |
| --- | --- | --- |
| `/` | Our product is information. *(owner)* | Kaaldarshi — Data Systems, Analytics and Intelligence |
| `/solutions` | Data and analytics services | Data and Analytics Services \| Kaaldarshi |
| `/industries/logistics` | Logistics data analytics services | Logistics Data Analytics Services \| Kaaldarshi |
| `/insights` | Insights | Insights \| Kaaldarshi |
| `/insights/3pl-analytics` | 3PL analytics: the metrics that move margin | 3PL Analytics: The Metrics That Move Margin \| Kaaldarshi |
| `/insights/demand-forecasting-in-logistics` | Demand forecasting in logistics | Demand Forecasting in Logistics \| Kaaldarshi |
| `/insights/erp-vs-crm` | ERP vs CRM: which does a growing company need first? | ERP vs CRM: Which to Build First \| Kaaldarshi |
| `/insights/shipping-chokepoints` | Shipping chokepoints and the operations that depend on them | Shipping Chokepoints Explained \| Kaaldarshi |
| `/udant` | *(owner, unchanged)* | Udant — Intelligence Analysis Platform \| Kaaldarshi |
| `/k-research` | *(owner, unchanged)* | K Research — Kaaldarshi Research \| Kaaldarshi |
| `/about` | About Kaaldarshi | About Kaaldarshi |
| `/contact` | Contact Kaaldarshi | Contact Kaaldarshi |
| `/privacy` | Privacy | Privacy \| Kaaldarshi |

---

# Release 1a — technical fixes (ships first)

### Task 1: Test harness and clean canonical URLs

**Files:**
- Create: `src/lib/urls.ts`, `tests/unit/urls.test.mjs`, `tests/dist/helpers.mjs`, `tests/dist/canonical.test.mjs`
- Modify: `package.json`, `src/layouts/Base.astro`

**Interfaces:**
- Produces: `canonicalPath(pathname: string): string` — `.html` and trailing `index` stripped, no trailing slash except root. `absoluteUrl(path: string, site: string | URL): string`.
- Produces (`tests/dist/helpers.mjs`): `pages(): Array<{ file: string; path: string; html: string }>` (every `dist/**/*.html`, `path` = `canonicalPath('/' + relative file)`), `text(html: string): string` (tags stripped, whitespace collapsed), `attr(html: string, tagRe: RegExp, name: string): string | null`.

- [ ] **Step 1: Add scripts to `package.json`**

`"test": "node --test tests/unit/"`, `"test:dist": "astro build && node --test tests/dist/"`, `"test:release": "node --test tests/release/"`.

- [ ] **Step 2: Write the failing unit test** (`tests/unit/urls.test.mjs`)

```js
assert.equal(canonicalPath('/index.html'), '/');
assert.equal(canonicalPath('/'), '/');
assert.equal(canonicalPath('/udant.html'), '/udant');
assert.equal(canonicalPath('/udant/'), '/udant');
assert.equal(canonicalPath('/solutions/index.html'), '/solutions');
assert.equal(canonicalPath('/solutions/data-engineering/data-modeling.html'), '/solutions/data-engineering/data-modeling');
assert.equal(absoluteUrl('/', 'https://kaaldarshi.systems'), 'https://kaaldarshi.systems/');
assert.equal(absoluteUrl('/udant', 'https://kaaldarshi.systems/'), 'https://kaaldarshi.systems/udant');
```

- [ ] **Step 3: Write the failing dist test** (`tests/dist/canonical.test.mjs`)

For every page: the `<link rel="canonical">` href's pathname equals `page.path`; it contains no `.html`; `og:url` equals the canonical href.

- [ ] **Step 4: Run both; confirm they fail**

`npm test` → FAIL (module not found). `npm run test:dist` → FAIL on `/index.html`-style canonicals.

- [ ] **Step 5: Implement `src/lib/urls.ts`; make `Base.astro` compute canonical with `absoluteUrl(canonicalPath(Astro.url.pathname), Astro.site)`**

- [ ] **Step 6: Run `npm test && npm run test:dist`** → PASS.

- [ ] **Step 7: Commit** — `git checkout -b release-1a` first; commit `Fix canonical URLs and add test harness`.

---

### Task 2: Redirects, sitemap and noindex

**Files:**
- Create: `src/lib/crawl.ts`, `integrations/netlify-redirects.mjs`, `tests/unit/crawl.test.mjs`, `tests/dist/crawl.test.mjs`
- Modify: `astro.config.mjs`, `src/pages/sitemap.xml.js`, `src/layouts/Base.astro`, `src/pages/thanks.astro`, `src/pages/404.astro`

**Interfaces:**
- Consumes: `canonicalPath`, `absoluteUrl` (Task 1).
- Produces: `buildRedirects(pathnames: string[], extra?: string[]): string` — one line `/<path>.html <clean> 301!` per page (root: `/index.html / 301!`), skipping `404`; then `extra` lines verbatim; newline-terminated. `buildSitemap(entries: Array<{ loc: string; lastmod?: string }>): string` — XML with escaped `&`, `<`, `>`. `netlifyRedirects(opts?: { extra?: string[] }): AstroIntegration` writing `dist/_redirects` in `astro:build:done` from `pages[].pathname`. `Base.astro` prop `noindex?: boolean` → `<meta name="robots" content="noindex">`.

- [ ] **Step 1: Write failing unit tests** (`tests/unit/crawl.test.mjs`)

```js
const r = buildRedirects(['', 'udant', 'solutions/data-engineering/data-modeling', '404'], ['/industries /industries/logistics 301']);
assert.match(r, /^\/index\.html \/ 301!$/m);
assert.match(r, /^\/udant\.html \/udant 301!$/m);
assert.match(r, /^\/solutions\/data-engineering\/data-modeling\.html \/solutions\/data-engineering\/data-modeling 301!$/m);
assert.doesNotMatch(r, /404/);
assert.match(r, /^\/industries \/industries\/logistics 301$/m);
const s = buildSitemap([{ loc: 'https://x/a?b&c', lastmod: '2026-12-16' }]);
assert.ok(s.startsWith('<?xml version="1.0" encoding="UTF-8"?>'));
assert.match(s, /<loc>https:\/\/x\/a\?b&amp;c<\/loc>/);
assert.match(s, /<lastmod>2026-12-16<\/lastmod>/);
```

- [ ] **Step 2: Write failing dist tests** (`tests/dist/crawl.test.mjs`)

`dist/_redirects` exists and contains `/udant.html /udant 301!`. The set of sitemap `<loc>` pathnames equals the set of `pages()` paths minus `/404` and `/thanks`. `thanks.html` and `404.html` contain `<meta name="robots" content="noindex">`; no other page does.

- [ ] **Step 3: Run; confirm failures.** `npm test`, `npm run test:dist` → FAIL.

- [ ] **Step 4: Implement `crawl.ts`, the integration, register it in `astro.config.mjs`, rewrite `sitemap.xml.js` to call `buildSitemap`, add `noindex` to Base and pass it from thanks and 404.**

- [ ] **Step 5: Run both suites** → PASS.

- [ ] **Step 6: Commit** — `Generate redirects and sitemap; noindex thanks and 404`.

---

### Task 3: PNG share image and logo

**Files:**
- Create: `tools/make-images.mjs`, `public/og.png`, `public/logo.png`, `tests/dist/images.test.mjs`
- Modify: `package.json` (devDependency `sharp@0.35.6`), `src/layouts/Base.astro`

**Interfaces:**
- Produces: `/og.png` (1200×630) and `/logo.png` (512×512, mark on ink ground, from `public/favicon.svg`). Base emits `og:image` = absolute `/og.png`, `og:image:width` 1200, `og:image:height` 630, `twitter:image` same URL.

- [ ] **Step 1: Write the failing dist test.** Read PNG IHDR (bytes 16–23, big-endian) without dependencies: `dist/og.png` is 1200×630, `dist/logo.png` is 512×512. Every page's `og:image` ends in `/og.png`.

- [ ] **Step 2: Run `npm run test:dist`** → FAIL.

- [ ] **Step 3: `npm install --save-dev --save-exact sharp@0.35.6`; write `tools/make-images.mjs` (sharp renders `public/og.svg` and `public/favicon.svg` to PNG); run `node tools/make-images.mjs`; update Base.**

- [ ] **Step 4: Run `npm run test:dist`** → PASS. Open `/og.png` in the browser pane and check the wordmark renders legibly.

- [ ] **Step 5: Commit** — `Ship a PNG share image and logo`.

---

### Task 4: Organization, WebSite and ScholarlyArticle structured data

**Files:**
- Create: `src/lib/schema.ts`, `src/lib/papers.ts`, `src/components/JsonLd.astro`, `tests/unit/schema.test.mjs`, `tests/dist/schema.test.mjs`
- Modify: `src/layouts/Base.astro`, `src/pages/k-research.astro`

**Interfaces:**
- Produces (`papers.ts`): `type Paper = { title: string; venue: string; date: string /* YYYY-MM */; href: string; ref: string }`; `papers: Paper[]` (the three entries now in `k-research.astro`, same order).
- Produces (`schema.ts`): `serializeJsonLd(data: object | object[]): string` (JSON with every `<` written as `<`); `organizationSchema(site: string): object`; `websiteSchema(site: string): object`; `scholarlyArticleSchema(p: Paper): object`; `breadcrumbSchema(items: Array<{ name: string; path: string }>, site: string): object`; `serviceSchema(s: { name: string; description: string; path: string; serviceType: string }, site: string): object`; `articleSchema(a: { headline: string; description: string; path: string; published: Date; updated?: Date }, site: string): object`; `personSchema(site: string): object`.
- Produces: `<JsonLd data={…} />` renders `<script is:inline type="application/ld+json" set:html={serializeJsonLd(data)} />`. Base renders Organization + WebSite on every page and accepts a `schema?: object[]` prop for page-specific blocks.

- [ ] **Step 1: Write failing unit tests**

```js
assert.equal(serializeJsonLd({ a: '</script><x>' }).includes('<'), false);
const org = organizationSchema('https://kaaldarshi.systems');
assert.equal(org['@type'], 'Organization');
assert.equal(org.name, 'Kaaldarshi');
assert.equal(org.logo, 'https://kaaldarshi.systems/logo.png');
assert.equal(org.email, 'ariet@kaaldarshi.systems');
const svc = serviceSchema({ name: 'MLOps services', description: 'd', path: '/solutions/platform-operations/mlops', serviceType: 'MLOps services' }, 'https://kaaldarshi.systems');
assert.deepEqual(svc.areaServed, ['India', 'United States', 'European Union']);
assert.equal(svc.provider['@id'], 'https://kaaldarshi.systems/#organization');
assert.equal(scholarlyArticleSchema(papers[0])['@type'], 'ScholarlyArticle');
```

- [ ] **Step 2: Write failing dist test.** Every `application/ld+json` block on every page `JSON.parse`s. `/` contains an `Organization` and a `WebSite`. `/k-research` contains exactly 3 `ScholarlyArticle`.

- [ ] **Step 3: Run both** → FAIL.

- [ ] **Step 4: Implement; render the K Research index from `papers`.**

- [ ] **Step 5: Run both** → PASS. In the browser pane, load `/` and `/k-research`; the console shows no CSP violation.

- [ ] **Step 6: Commit** — `Add Organization, WebSite and ScholarlyArticle structured data`.

---

### Task 5: Page-quality guards and ship release 1a

**Files:**
- Create: `tests/dist/guards.test.mjs`
- Modify: `src/pages/index.astro`, `src/pages/udant.astro`, `src/pages/k-research.astro` (title tags only, from the pinned table)

**Interfaces:**
- Consumes: `pages()`, `text()` (Task 1).

- [ ] **Step 1: Write the guard tests**

Across every page: no `style="`; no `<style`; no `data:`; every `<script` has `src="/…"` or `type="application/ld+json"`; exactly one `<h1`; non-empty `<title>`; a meta description of 1–155 characters; every internal `href="/…"` (hash and query stripped) is a built page path or an existing file in `dist/`; no internal `href` ends in `.html`. Titles of `/`, `/udant`, `/k-research` equal the pinned table.

- [ ] **Step 2: Run `npm run test:dist`** → FAIL only on the three titles.

- [ ] **Step 3: Set the three title tags.** **Step 4:** run `npm test && npm run test:dist` → PASS.

- [ ] **Step 5: Commit, push `release-1a`, open a PR** (`gh pr create`).

- [ ] **Step 6: Verify on the Netlify deploy preview**

```bash
curl -s -o /dev/null -w "%{http_code} %{redirect_url}\n" "$PREVIEW/udant.html"   # 301 $PREVIEW/udant
curl -s -o /dev/null -w "%{http_code}\n" "$PREVIEW/udant"                         # 200
curl -s -o /dev/null -w "%{http_code} %{redirect_url}\n" "$PREVIEW/index.html"   # 301 $PREVIEW/
curl -sL --max-redirs 3 -o /dev/null -w "%{num_redirects}\n" "$PREVIEW/udant.html" # 1
```
If `/udant` loops or 404s, delete the `.html` lines from `buildRedirects` (keep `extra`), note it in README, and re-verify: clean canonicals alone carry the fix. If no preview appears, verify the same commands against production immediately after merge.

- [ ] **Step 7: Ask the owner to confirm, then merge.** Production deploys on merge.

---

# Release 1b — the content build

Create `release-1b` from updated `main`.

### Task 6: Content model and Solutions route templates

**Files:**
- Create: `src/content.config.ts`, `src/content/pillars/<slug>.md` ×6, `src/content/services/<slug>.md` ×20, `src/pages/solutions/index.astro`, `src/pages/solutions/[pillar].astro`, `src/pages/solutions/[pillar]/[service].astro`, `src/components/{Breadcrumbs,ServiceRows,EngagementSteps,Faq,RelatedLinks,CtaBand}.astro`, `tests/fixtures/solutions.mjs`, `tests/dist/solutions.test.mjs`
- Modify: `src/pages/sitemap.xml.js`

**Interfaces:**
- Collections (`glob` loader, `z` from `astro/zod`, `reference` from `astro:content`; entry id = filename):
  - `pillars`: `title` (H1), `seoTitle`, `description` (max 155), `primaryQuery`, `order: number`, `summary` (max 120), `updated?: date`.
  - `services`: `pillar: reference('pillars')`, `title`, `seoTitle`, `description` (max 155), `primaryQuery`, `supportingQueries: string[]`, `order: number`, `summary` (max 160), `related: reference('services')[]` (default `[]`), `industries: reference('industries')[]` (default `[]`), `faqs: { q: string; a: string }[]` (default `[]`), `updated?: date`.
  - `industries`: `title`, `seoTitle`, `description` (max 155), `primaryQuery`, `relatedServices: reference('services')[]`, `updated?: date`.
  - `insights`: `title`, `seoTitle`, `description` (max 155), `primaryQuery`, `published: date`, `updated?: date`, `relatedServices: reference('services')[]` (default `[]`).
  - `caseStudies`: `title`, `summary`, `services: reference('services')[]`, `industry?: reference('industries')`, `published: date`. Empty in wave 1.
- Routes: service URL is `/solutions/<pillar id>/<service id>`; pillar URL `/solutions/<pillar id>`.
- Every rendered markdown body sits in `<div class="prose" data-body>` (release tests count words there).
- Components: `Breadcrumbs({ items: {name, path}[] })` renders `<nav aria-label="Breadcrumb">` and passes the same items to `breadcrumbSchema`. `EngagementSteps()` renders the three steps from spec §3a: pilot of a few months → deployment into your cloud → Kaaldarshi operates it for the contract term. `Faq({ items })` renders `<details>`/`<summary>`; renders nothing when empty. `RelatedLinks({ links: {title, path, summary}[] })`. `CtaBand({ need?: string })` links to `/contact?need=<need>`. `ServiceRows({ services })`.
- Service page emits `serviceSchema` (serviceType = H1) and `breadcrumbSchema`; pillar page emits `breadcrumbSchema`. The case-study block renders nothing while `caseStudies` is empty.

- [ ] **Step 1: Write `tests/fixtures/solutions.mjs`** exporting `PILLARS` and `SERVICES` exactly as the pinned table.

- [ ] **Step 2: Write the failing dist test.** For each pillar and service: the page exists at its URL; `<h1>` text equals the table H1; `<title>` equals seoTitle; service pages have a `Breadcrumb` nav linking `/`, `/solutions`, the pillar; a `Service` block with the `areaServed` array; pillar pages link every one of their services; `/solutions` links all six pillars in `order`. The sitemap contains every new path.

- [ ] **Step 3: Run `npm run test:dist`** → FAIL.

- [ ] **Step 4: Implement the collections, all 26 entries' frontmatter from the table (bodies left empty for Tasks 14–19), the three routes, the components, and add collection paths (with `updated` as `lastmod` where set) to the sitemap.**

- [ ] **Step 5: Run `npm test && npm run test:dist`** → PASS (the release suite will still fail on empty bodies; that is expected until Task 19).

- [ ] **Step 6: Commit** — `Add content model and Solutions templates`.

---

### Task 7: Header navigation, mobile menu and footer

**Files:**
- Create: `src/scripts/site.ts` (existing Base script moved verbatim), `src/scripts/nav.ts`, `tests/dist/nav.test.mjs`
- Modify: `src/components/SiteHeader.astro`, `src/components/SiteFooter.astro`, `src/layouts/Base.astro`, `src/styles/global.css`

**Interfaces:**
- Base loads `<script>import '../scripts/site'; import '../scripts/nav';</script>`.
- Header markup: `<a class="nav-solutions-link" href="/solutions">` (shown without JS) and `<button class="nav-solutions-btn" aria-expanded="false" aria-controls="solutions-panel">` (shown only under `.js`); `<div id="solutions-panel" hidden>` lists each pillar and its services from the collections. Items: Solutions, Industries (`/industries/logistics`), Udant, Research (`/k-research`), Insights, About, Contact (button style).
- Mobile (< 860px): `<a class="nav-menu-link" href="#site-footer-nav">Menu</a>` without JS; `<button class="nav-menu-btn" aria-expanded="false" aria-controls="mobile-menu">` under `.js`; `<div id="mobile-menu" hidden>`. Open: `html.menu-open` (overflow hidden), focus moves into the panel, Tab cycles inside, Escape closes and returns focus to the button. Solutions panel: Enter/Space toggles, Escape closes and returns focus, click outside closes.
- Footer (full and compact variants): `<nav id="site-footer-nav">` with the six pillars, Logistics, Insights, About, Contact, Privacy.

- [ ] **Step 1: Write the failing dist test.** Every page's header has both `nav-solutions-link` (href `/solutions`) and `nav-solutions-btn` with `aria-controls="solutions-panel"`; the panel links all 26 Solutions URLs; `#site-footer-nav` exists and links the six pillars and `/privacy`.

- [ ] **Step 2: Run** → FAIL. **Step 3: Implement.** **Step 4: Run `npm run test:dist`** → PASS.

- [ ] **Step 5: Browser checks at 1280px:** Tab to Solutions, Enter opens, arrow/Tab reaches links, Escape closes with focus on the button; click outside closes.

- [ ] **Step 6: Browser checks at 375px:** Menu opens, focus is trapped, Escape closes and restores focus, page does not scroll behind the menu; with the menu open, widen to 1024px: the menu closes and `html` loses `menu-open`. With reduced motion emulated, nothing animates.

- [ ] **Step 7: Commit** — `Add Solutions navigation, mobile menu and full footer`.

---

### Task 8: Contact form, privacy page and thanks

**Files:**
- Create: `src/lib/contact.ts`, `src/scripts/contact.ts`, `src/pages/contact.astro`, `src/pages/privacy.astro`, `tests/unit/contact.test.mjs`, `tests/dist/contact.test.mjs`
- Modify: `src/pages/udant.astro` (privacy link under its form)

**Interfaces:**
- Produces: `NEEDS: ReadonlyArray<{ value: string; label: string }>` with values, in order: `solutions-data-engineering`, `solutions-business-systems`, `solutions-analytics-ai`, `solutions-operational-intelligence`, `solutions-platform-operations`, `solutions-strategy`, `udant`, `research`, `other`. `pickNeed(param: string | null, allowed: readonly string[]): string | null` returns `param` only if it is in `allowed`.
- `CtaBand` (Task 6) links service pages to `/contact?need=solutions-<pillar id>`.
- Form: `name="contact"`, `method="POST"`, `action="/thanks"`, `data-netlify="true"`, `netlify-honeypot="bot-field"`; fields `name`, `email` (type email, required), `company`, `need` (select from `NEEDS`), `message` (textarea, required); visible labels; a line linking `/privacy`.

- [ ] **Step 1: Write failing unit test**

```js
const allowed = NEEDS.map((n) => n.value);
assert.equal(pickNeed('solutions-strategy', allowed), 'solutions-strategy');
assert.equal(pickNeed('<script>', allowed), null);
assert.equal(pickNeed(null, allowed), null);
```

- [ ] **Step 2: Write failing dist test.** `/contact` has the form attributes above, the honeypot field, one `<option>` per `NEEDS` value, and a link to `/privacy`; `/udant`'s form links `/privacy`; `/privacy` exists.

- [ ] **Step 3: Run both** → FAIL. **Step 4: Implement.** Privacy copy in plain language: what each form collects (name, work email, company, message), why (to reply), where it is stored (Netlify Forms), how long (until the enquiry is resolved, then deleted on request), rights to access and deletion, contact `CONTACT_EMAIL`. Written to fit India's DPDP Act and the EU GDPR. The 1b PR description asks the owner for a legal review of this page before launch; the page itself carries no such note.

- [ ] **Step 5: Run both** → PASS. In the browser, `/contact?need=solutions-strategy` pre-selects Strategy; `?need=x` selects nothing.

- [ ] **Step 6: Commit** — `Add contact form, privacy page and need pre-select`.

---

### Task 9: Industry template and /industries redirect

**Files:**
- Create: `src/pages/industries/[industry].astro`, `src/content/industries/logistics.md` (frontmatter only, from the table), `tests/dist/industries.test.mjs`
- Modify: `astro.config.mjs` (`netlifyRedirects({ extra: ['/industries /industries/logistics 301'] })`)

**Interfaces:**
- Consumes: collections, Breadcrumbs, RelatedLinks, CtaBand, `breadcrumbSchema`.
- Industry page lists its `relatedServices` with summaries and links.

- [ ] **Step 1: Failing dist test:** `/industries/logistics` H1 and title equal the table; `_redirects` contains `/industries /industries/logistics 301`.
- [ ] **Step 2: Run** → FAIL. **Step 3: Implement.** **Step 4: Run** → PASS.
- [ ] **Step 5: Commit** — `Add industry template and redirect`.

---

### Task 10: Insights hub and article template

**Files:**
- Create: `src/pages/insights/index.astro`, `src/pages/insights/[slug].astro`, `src/content/insights/<slug>.md` ×4 (frontmatter only; `published` set to the date the body is written in Task 20), `tests/dist/insights.test.mjs`

**Interfaces:**
- Article page: byline "Kaaldarshi", published and updated dates as `<time datetime>`, body in `data-body`, related services, `articleSchema` (author → Organization) and `breadcrumbSchema`. Hub lists insights newest first and links K Research.

- [ ] **Step 1: Failing dist test:** four insight pages with table H1s and titles; each has an `Article` block whose `author` is the Organization; hub links all four and `/k-research`.
- [ ] **Step 2–4:** run → FAIL, implement, run → PASS.
- [ ] **Step 5: Commit** — `Add insights hub and article template`.

---

### Task 11: Home page rework

**Files:**
- Create: `tests/dist/home.test.mjs`
- Modify: `src/pages/index.astro`, `src/components/Ticker.astro`

**Interfaces:**
- Hero unchanged except the facts row: `Arms` → `03`, and a row item naming `Solutions · Udant · K Research`.
- Sections after the hero, in order, each with an `id`: `what-we-do` (three arms, Solutions first and largest), `solutions` (six pillars from the collection, linking each), `operations` ("Built for operations": operations-heavy businesses in general, logistics as one example, the Udant line from spec §8 item 3), `about` (existing copy, shortened, flat domain list unchanged), `approach` (kept), `research` (three papers from `papers.ts`, linking `/k-research`), `contact`.
- Ticker gains Solutions items; every item is a true statement.

- [ ] **Step 1: Failing dist test:** H1 text is exactly `Our product is information.`; the lede contains `Information that aids decisions.`; the facts row contains `03`; the section ids appear in the order above; all six pillar URLs are linked; the page text does not contain `3PL`.
- [ ] **Step 2–4:** run → FAIL, implement, run → PASS. Browser check at 375px and 1280px.
- [ ] **Step 5: Commit** — `Rework home page around three arms`.

---

### Task 12: About page; Udant and K Research retune

**Files:**
- Create: `src/pages/about.astro`, `tests/dist/about.test.mjs`
- Modify: `src/pages/udant.astro`, `src/pages/k-research.astro`, `src/lib/schema.ts` (`organizationSchema` gains `founder` → `personSchema` id)

**Interfaces:**
- About: H1 "About Kaaldarshi"; what the company is, the three arms, the delivery model (§3a), research credentials, contact; the founder sentence names "Ariet Jha" once; emits `personSchema`.
- Udant: owner H1 and copy kept; add links to `/solutions/operational-intelligence/supply-chain-risk` and `/industries/logistics`; one line placing Udant as an arm of Kaaldarshi.
- K Research: owner copy kept; link to `/insights`.

- [ ] **Step 1: Failing tests.** Unit: `organizationSchema(site).founder['@id']` equals `personSchema(site)['@id']`. Dist: `/about` contains `Ariet Jha` exactly once and no other page contains it; `/udant` links both new URLs; `/k-research` links `/insights`.
- [ ] **Step 2–4:** run → FAIL, implement, run → PASS.
- [ ] **Step 5: Commit** — `Add About page; link Udant and K Research into the site`.

---

### Copy rules (Tasks 13–20)

`tests/release/copy.test.mjs` is written in Task 13 and gates every copy task. One test per page, named by its path, so a task runs its own subset with `node --test --test-name-pattern="<pillar or slug>" tests/release/`. It needs a fresh `astro build`. Rules, measured on `[data-body]` text unless stated:

| Rule | Scope |
| --- | --- |
| Words ≥ 600 and ≤ 1,200 | service pages |
| Words ≥ 900 and ≤ 1,600 | pillar pages, `/industries/logistics` |
| Words ≥ 1,500 and ≤ 2,600 | insights |
| Body contains `primaryQuery` (case-insensitive) | services, pillars, industry, insights |
| 3–5 FAQ `<details>` | service pages |
| No match for `/\b(guarantee[sd]?\|always\|zero downtime\|100%\|uptime\|SLA\|our clients\|we work with\|synergy\|unlock\|leverage\|cutting-edge\|seamless(ly)?\|world-class\|best-in-class\|state-of-the-art)\b/i` in full page text | all pages except `/udant`, `/k-research` |
| No match for `/\b(Odoo\|SAP\|Salesforce\|Zoho\|HubSpot\|Dynamics\|Snowflake\|Databricks\|AWS\|Azure\|Google Cloud\|GCP)\b/` in full page text | `/solutions*`, `/industries*` |

Voice (spec §14): plain, specific, short sentences; every service page names what is delivered; delivery described from §3a; no figure without a cited source.

### Task 13: Release copy gate and the logistics page

**Files:** Create `tests/release/copy.test.mjs`. Modify `src/content/industries/logistics.md`.

- [ ] **Step 1:** Write the copy gate per the rules table. **Step 2:** `npm run build && node --test --test-name-pattern="industries" tests/release/` → FAIL.
- [ ] **Step 3:** Write the logistics body to spec §6 (industry page): problems an operations lead faces, which services address each (linked), the Udant link, the engagement model. Set `relatedServices`.
- [ ] **Step 4:** Re-run → PASS. **Step 5: Commit** — `Write the logistics industry page`.

### Task 14: Copy — Business Systems pillar and 3 services
### Task 15: Copy — Data Engineering pillar and 4 services
### Task 16: Copy — Analytics & AI pillar and 4 services
### Task 17: Copy — Operational Intelligence pillar and 4 services
### Task 18: Copy — Platform & Operations pillar and 3 services
### Task 19: Copy — Strategy pillar, 2 services, and the Solutions hub

Each of Tasks 14–19 follows the same steps:

- [ ] **Step 1:** `npm run build && node --test --test-name-pattern="<pillar slug>" tests/release/` → FAIL.
- [ ] **Step 2:** Write the pillar body (spec §6 pillar template: definition first, problems, services, engagement, related) and each service body (spec §6 service template), plus `summary`, `faqs` (3–5), `related` (2–4, cross-pillar allowed), `industries` where logistics applies. Task 17's `supply-chain-risk` presents Udant in the present tense. Task 18's pillar explains BYOC and CI/CD as practice; MLOps and LLMOps pages describe practice without any promise. Task 19 also writes the `/solutions` hub copy (spec §6 hub); the hub's gate test is named `solutions-hub`, so Task 19 runs with `--test-name-pattern="strategy|solutions-hub"`.
- [ ] **Step 3:** Re-run the same command → PASS.
- [ ] **Step 4: Commit** — `Write <pillar> copy`.

### Task 20: Copy — four insights

- [ ] **Step 1:** `npm run build && node --test --test-name-pattern="insights" tests/release/` → FAIL.
- [ ] **Step 2:** Write each insight to its primary need (keyword map §5), 1,500–2,600 words, sourced figures only, linking into the relevant services and pillar; set `published` (and `relatedServices`). `shipping-chokepoints` links `/udant` and `/solutions/operational-intelligence/supply-chain-risk`.
- [ ] **Step 3:** Re-run → PASS. **Step 4: Commit** — `Write the first four insights`.

---

### Task 21: Release gate, owner review and ship 1b

**Files:** Modify `README.md`.

- [ ] **Step 1: Full gate.** `npm test && npm run test:dist && npm run test:release` → all PASS.

- [ ] **Step 2: Browser pass.** Every page type at 375px and 1280px: no horizontal overflow (`documentElement.scrollWidth === innerWidth`), nav and menu work, no console errors or CSP violations.

- [ ] **Step 3: README.** Replace the route table with the new IA; document the content model (how to add a service, industry, insight or case study), the three test suites, `tools/make-images.mjs`, and the owner actions (Search Console and Bing verification by DNS TXT, submit `sitemap.xml`, replace Semrush tracked keywords with the keyword map's primary needs, pull India then US volumes).

- [ ] **Step 4: Owner copy review.** Push `release-1b`, open the PR, send the owner the deploy-preview link and the list of pages. Apply their edits; re-run Step 1 after each round.

- [ ] **Step 5: Deploy-preview checks**

```bash
for p in /solutions /solutions/data-engineering /solutions/data-engineering/data-modeling /industries/logistics /insights/3pl-analytics /contact /privacy; do
  curl -s -o /dev/null -w "$p %{http_code} %{redirect_url}\n" "$PREVIEW$p"; done   # all 200, no redirect
curl -s -o /dev/null -w "%{http_code} %{redirect_url}\n" "$PREVIEW/industries"   # 301 …/industries/logistics
```
If a pillar URL redirects to a trailing slash or 404s, add an explicit `<clean> <clean>.html 200` rewrite for each pillar path through `netlifyRedirects({ extra })` and re-check. Submit a test entry through `/contact` and confirm it lands in Netlify Forms.

- [ ] **Step 6: Merge on the owner's go-ahead.** Production deploys on merge. Re-run Step 5 against production.

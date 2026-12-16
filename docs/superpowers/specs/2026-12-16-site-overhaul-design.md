# Kaaldarshi site overhaul — design

Date: 2026-12-16. Companion: `2026-12-16-site-overhaul-keyword-map.md` (the
SEO pass; it owns every keyword decision referenced here).

## 1. Intent

Kaaldarshi has been presented as an intelligence-software company because the
site only describes Udant. Clients are now lined up for a services arm,
**Kaaldarshi Solutions**: custom ERP and CRM systems, custom data modelling,
predictive analytics, operational intelligence and related data services,
built in-house and kept running by Kaaldarshi (section 3a). Early clients
include mid-sized companies and logistics firms. The site does not headline
any one client type: that would narrow who it speaks to.

The overhaul makes the site describe the real company — three arms, with
Solutions as the commercial lead — and builds it to be found, for the big
category searches as well as the specific ones. Competition is not a reason
to drop a target.

Tiger Analytics, Accenture and Mu Sigma are reference points for scope and
structure. Kaaldarshi keeps its own voice and look.

## 2. Goals, non-goals, anti-goals

**Goals**
- A visitor understands within the first screen that Kaaldarshi builds data
  systems and analytics for businesses, and that Udant and K Research are part
  of the same company.
- An operations or technology lead at a mid-sized company finds pages that
  speak to their problems in their terms. Logistics gets its own industry page
  as the first of several, not as the company's headline.
- Every page owns one search need (keyword map, section 5) and the pages
  reinforce rather than compete with each other.
- The technical SEO faults found on the live site are fixed.
- The structure accepts new services, industries, insights and case studies
  without redesign.

**Non-goals (this wave)**
- Case studies (none are complete yet; the slot exists, see section 13).
- A blog with a publishing cadence. Wave 1 seeds four substantive insights.
- Careers, partner, newsroom or pricing pages.
- Per-page social images (one site-wide image in wave 1).

**Anti-goals — failure even if it technically works**
- Looks or reads like a Tiger Analytics clone, or like a generic IT-services
  template.
- Any invented proof: client names, logos, metrics, testimonials,
  certifications, partner badges, headcount.
- Placeholder pages ("coming soon", empty industry pages, thin service pages).
- Udant dominating the home page again.
- Relaxing the CSP or the design system to make something easier.

## 3. Constraints carried from the existing build

- Astro static output on Netlify; `build.format: 'file'`.
- CSP is `'self'` for every directive: no inline `<script>`, no `<style>`
  blocks, **no `style=""` attributes**, no `data:` URIs. JSON-LD
  `<script type="application/ld+json">` is a non-executed data block and is
  not subject to `script-src`; verify no CSP console violation after adding it.
- Design system in `src/styles/global.css`: ink ground, paper ground for
  research, hairlines not shadows, one signal colour reserved for state, mono
  labels, motion on 100/150/200/300ms tokens, transform/opacity only,
  reduced-motion honoured.
- Persistent rotating mark (`.page-mark`), grain, vignette stay.
- Sanskrit in IAST only; new IAST glyphs must be added to
  `tools/iast-glyphs.txt` and re-subset.
- Home H1 stays the owner's: **"Our product is information."** with the lede
  "Information that aids decisions. …". The title tag and the copy below the
  H1 carry the search language.
- The flat four-item domain list on the home page stays flat.
- Corporate line appears only in the home footer: `© Kaaldarshi Pvt Ltd ·
  Est. 2026`.
- Addresses: `ariet@kaaldarshi.systems` (general),
  `intelligence@kaaldarshi.systems` (Udant). Both in `src/lib/site.ts`.

## 3a. Delivery model (facts from the owner, 2026-12-16)

These are the facts the service pages describe. Nothing beyond them is
claimed.

- **In-house.** Solutions are built entirely or mostly in-house: the client
  receives a complete working system with few or no external dependencies,
  not a stitched set of vendor products. ERP and CRM are custom-built.
- **Cloud-native, services-led, BYOC.** Systems are deployed into the client's
  own cloud account (bring your own cloud), so the data stays in the client's
  environment. Cloud providers are not named on the site.
- **Pilot, then deployment.** Every deployment is shaped to the client. A pilot
  of a few months comes first; full engagements run from one year to five or
  more, depending on the client.
- **Kaaldarshi keeps running it.** After deployment, Kaaldarshi operates the
  systems for the length of the contract, on terms set per deployment.
- **Remote by default**, on-site when the work requires it.
- **Delivery practice:** CI/CD, MLOps and LLMOps are part of how systems are
  built and run. The site describes them as practice applied where a
  deployment calls for them, never as guarantees (section 14).
- **Udant** can be used within Solutions deployments today.

## 4. Approaches

| | Approach | Trade-off |
| --- | --- | --- |
| A | Service-led: Solutions → pillars → services | Strongest for generic searches; a 3PL must translate services into their own problems. |
| B | Industry-led: lead with Logistics & 3PL, services nested | Converts the first clients best; weak for generic searches; awkward when a non-logistics client arrives. |
| **C** | **Both, cross-linked** | Service pages own generic searches, industry pages own vertical ones, each links to the other. Only option that serves both head terms and 3PL conversion. |

**Chosen: C** (owner, 2026-12-16).

## 5. Information architecture

```
/                                        Home: three arms, Solutions leads
/solutions                               Solutions hub
/solutions/data-engineering              pillar
  /data-modeling  /data-pipelines  /platform-modernization  /systems-integration
/solutions/business-systems              pillar
  /custom-erp-development  /custom-crm-development  /custom-software
/solutions/analytics-ai                  pillar
  /predictive-analytics  /demand-forecasting  /machine-learning  /business-intelligence
/solutions/operational-intelligence      pillar
  /real-time-monitoring  /kpi-systems  /anomaly-detection  /supply-chain-risk
/solutions/strategy                      pillar
  /data-audit  /data-roadmap
/solutions/platform-operations           pillar (proposed, see service menu)
  /mlops  /llmops  /managed-operations
/industries/logistics                    Logistics & 3PL
/industries                              301 → /industries/logistics (until a 2nd industry exists)
/udant                                   unchanged role; retuned copy and links
/k-research                              unchanged role; schema added
/insights                                hub
  /3pl-analytics  /demand-forecasting-in-logistics  /erp-vs-crm  /shipping-chokepoints
/about                                   new
/contact                                 new, with form
/privacy                                 new: what the contact forms collect and why
/thanks  /404                            existing
```

Wave-1 page count: 1 home + 1 hub + 6 pillars + 20 services + 1 industry +
1 insights hub + 4 insights + about + contact + privacy + Udant + K Research =
**39**.

**Service menu** (owner-approved):
- *Data Engineering*: data modelling, pipelines and warehousing, platform
  modernisation, systems integration
- *Business Systems*: custom ERP development, custom CRM development, custom
  internal tools. Built in-house, not vendor implementations (section 3a).
- *Analytics & AI*: predictive analytics, demand forecasting, ML models, BI and
  dashboards
- *Operational Intelligence*: real-time monitoring, KPI systems, anomaly
  detection (exception alerting), supply-chain risk (the Udant link)
- *Strategy & Advisory*: data audits, roadmaps
- *Platform & Operations* (**proposed 2026-12-16, needs owner approval**):
  MLOps, LLMOps, managed operations; the pillar page itself explains the
  cloud-native BYOC model and CI/CD. Follows from the delivery model in
  section 3a: Kaaldarshi deploys into the client's cloud and keeps running what
  it builds. It is where CI/CD, MLOps and LLMOps are described honestly, as
  practice, without binding promises. BYOC has no service searches of its own
  (keyword map, section 3), so it is not a separate page.

Slugs, titles and headings use US spelling. The markets are India first, then
the US and EU, and technical searches in all three mostly use US spelling
("data modeling services"). Existing owner-written prose on Udant and
K Research keeps its British spelling.

## 6. Page templates

**Solutions hub** — what Kaaldarshi Solutions is and who it serves (mid-sized
companies, logistics); the five pillars as a grid with one line each and their
services listed; how an engagement runs; the logistics spotlight; contact CTA.

**Pillar page** — H1 is the category in plain words. Sections: a genuine
definition of the category (the result sets reward it); what problems it
solves; the services under it, each with a two-line summary and link; how we
engage; related industry and insights; CTA. Target 900–1,400 words.

**Service page** — H1 is the service name in search language ("Predictive
analytics services"). Sections in order:
1. Opening: who it's for and the problem, in two or three sentences.
2. What it is (a concise definition where the result set is mixed-intent).
3. What we build / what's included (concrete deliverables).
4. How an engagement runs, from the real model in section 3a: a pilot of a
   few months, then deployment into the client's cloud, then Kaaldarshi
   operating it for the contract term. Told specifically for the service.
5. Where it fits: typical situations, including logistics examples.
6. Related services (2–4, cross-pillar allowed) and the logistics industry page.
7. A short visible FAQ (3–5 real questions) rendered with `<details>` (native,
   no JS).
8. CTA to `/contact` with the service pre-selected.
Target 600–1,000 words of substance. Breadcrumbs on every nested page.

**Industry page (logistics)** — written to an operations lead at a logistics
or 3PL business: the problems
(margin per order, dock and labour scheduling, carrier and SLA performance,
inventory accuracy, customer reporting, disruption), which services address
each, the Udant link (external route and chokepoint risk alongside internal
operational data), engagement model, CTA.

**Insight** — long-form, genuinely useful article, 1,500–2,500 words, bylined
to Kaaldarshi (no named person), published and updated dates, links into the
relevant service and pillar. No invented statistics; any figure cites a source.

**About** — what the company is, the three arms, how it works, research
credentials (the three papers), contact. The founder, Ariet Jha, is named
once, in a single line. The page is about the company, not the person.

**Contact** — Netlify Forms, honeypot, posts same-origin to `/thanks`. Fields:
name, work email, company, "What do you need?" (select: Solutions — with the
pillar list as options; Udant access; Research; Something else), message.
Service pages link with a query string that pre-selects the option via the
external site script (progressive enhancement; the form works without it).

## 7. Content model

Astro content collections, so pages are data-driven and adding one is a file:
- `services` (Markdown + frontmatter: `pillar`, `title`, `h1`, `seoTitle`,
  `description`, `primaryQuery`, `supportingQueries`, `related`, `industries`,
  `faqs`, `order`)
- `pillars` (same shape, plus `summary`)
- `industries`
- `insights` (adds `published`, `updated`, `author`, `relatedServices`)
- `caseStudies` (schema defined, empty in wave 1)

Dynamic routes generate pillar, service, industry and insight pages from the
collections. Navigation, breadcrumbs, related links, the sitemap and
structured data all derive from the same data, so they cannot drift apart.

## 8. Home page

Keeps the hero's H1, both sentences of the lede, and the kicker exactly as the
owner wrote them. The facts row changes, because "Arms 02" becomes false: it
reads **Arms 03** and names them (Solutions · Udant · K Research). First-screen
clarity comes from that row plus the "What we do" section directly below, not
from rewriting the owner's hero. (Builder call, section 19.)

Order below the hero:
1. **What we do** — three arms with Solutions first and largest: one line on
   each and a link. Udant and K Research shown as arms, not the headline.
2. **Solutions pillars** — the five pillars as a compact grid, each linking to
   its pillar page.
3. **Built for operations** — for operations-heavy businesses in general.
   Logistics appears as one worked example, not the headline. The Udant link:
   "We build your operational data systems; our own intelligence platform
   watches the outside world they depend on."
4. **About** — the current problem-solving copy, shortened, with the flat
   domain list kept intact.
5. **Approach** — kept.
6. **Research** — the three papers as credibility, linking to K Research.
7. Contact CTA.

The ticker stays; its items gain Solutions language.

## 9. Navigation

Desktop header: **Solutions** (disclosure panel listing the five pillars and
their services), **Industries** (links straight to Logistics), **Udant**,
**Research**, **Insights**, **About**, **Contact** (button).

The Solutions panel is a `<button aria-expanded>` controlling a panel, driven
by the external bundled script; without JS the button is a link to
`/solutions`. Keyboard: Enter/Space opens, Escape closes and returns focus,
Tab moves through links. No hover-only behaviour.

Mobile (< 860px): seven items no longer fit as a wrapped row. A **Menu**
button opens a full-height panel with the same structure; focus is trapped
while open and restored on close; body scroll locked. Without JS, the menu
button links to an anchor at the footer, where the full nav is repeated.

Footer gains the five pillars and Logistics, Insights, About, Contact.

## 10. Technical SEO

1. **Canonicals:** derive from the route, never the built file. `/` and clean
   paths only; strip `.html` and `index`. Canonical, `og:url`, sitemap and
   internal links must all use the identical form.
2. **Duplicates:** 301 `/*.html` → clean path on Netlify (forced rule). Verify
   on a deploy preview that `/udant` still serves and nothing loops.
3. **Sitemap:** generated from the collections plus static routes, with
   `lastmod`; excludes `/thanks` and `/404`.
4. **Titles:** `<Primary need> | Kaaldarshi`, ≤ 60 characters where possible;
   unique meta descriptions ≤ 155 characters, each one specific to the page.
5. **H1s:** search-language H1 on every page except the home page.
6. **Share image:** rasterise to `og.png` 1200×630 (Astro already depends on
   `sharp`, which reads SVG); reference the PNG everywhere.
7. **Internal links:** breadcrumbs on nested pages; pillar ↔ services; service
   ↔ industry; insights → services/pillars; descriptive anchor text, never
   "click here".
8. **`/industries` redirect** to `/industries/logistics` (301) until a second
   industry exists.
9. **Robots:** `/thanks` gets `noindex`.
10. **Owner actions:** Search Console and Bing Webmaster verification by DNS TXT
    record; submit the sitemap; replace the Semrush tracked keywords with the
    keyword map's primary needs.

## 11. Structured data (JSON-LD)

- Every page: `Organization` (name, url, logo PNG, email) and `WebSite`.
- Nested pages: `BreadcrumbList`.
- Service pages: `Service` (name, description, provider → Organization,
  `serviceType`, `areaServed`: India, United States, European Union).
- Insights: `Article` (headline, dates, author → Organization, publisher).
- About: `Person` for the founder, linked from `Organization.founder`.
- K Research papers: `ScholarlyArticle` with the DOI / OpenReview URL.
- Visible FAQs may carry `FAQPage`; rich-result display is not expected.
- All values must match visible content. No `aggregateRating`, no reviews.

## 12. Udant and K Research

- **Udant:** keeps its page and closed-access form. Copy retuned toward
  "intelligence analysis platform"; new links to the supply-chain-risk service
  and the logistics page; positioned as one arm of the company.
- **K Research:** keeps its page and paper index; gains `ScholarlyArticle`
  markup; linked from the home Research section, About, and any insight that
  draws on its work.

## 13. Proof policy

Proof at launch is what is true: a concrete description of what each service
delivers, a specific engagement model, the three published papers, and the
Udant capability. The `caseStudies` collection and a case-study block on
service pages exist from wave 1 but render **nothing** until an entry exists —
no "coming soon". Case studies, when added, are anonymised and metric-led, and
carry only figures the client has agreed to.

## 14. Copy and voice

**Describe practice, never promise outcomes.** CI/CD, MLOps, LLMOps and
ongoing operation are described as how Kaaldarshi works ("models are
versioned, monitored and retrained as part of running the system"). The site
carries no uptime figures, no SLA numbers, no response times, and no
"guarantee", "always", "zero downtime" or "100%". Operating terms are set per
contract, and the pages say so. This makes the capability visible without
making it binding.

Plain, specific, confident; written for an operations or engineering lead,
not a procurement checklist. No buzzwords ("synergy", "unlock", "leverage",
"cutting-edge", "seamless"). Short sentences. Every service page names what is
delivered. The existing mystique stays in the hero, the mark and the motion;
the words below the fold are clear. The owner reviews all copy before launch.

## 15. Visual design

New components, all in the existing system: breadcrumbs, pillar grid,
service list rows, engagement-steps strip (numbered hairline sequence),
`<details>` FAQ with a hairline and a rotating mono marker, related-links row,
CTA band, contact form, mega-panel and mobile menu. Pillar pages may carry a
small static schematic in the hairline style; no invented data in any visual.
Solutions pages are on the ink ground; K Research stays paper.

## 16. Waves

**Wave 1 (this build)**, shipped as two releases:
- **Release 1a — technical fixes, ships first.** Canonicals, `.html` redirects,
  generated sitemap, PNG share image, `Organization`/`WebSite` and
  `ScholarlyArticle` markup on existing pages. Independent of copy, low risk,
  and every day it waits is a day Google sees contradictory signals.
- **Release 1b — the content build.** Navigation; home rework; Solutions hub,
  6 pillars, 20 services; logistics page; insights hub and 4 insights; About;
  Contact; Privacy; remaining structured data. Ships after the owner's copy
  review. Within 1b, build order follows what the lined-up clients need first:
  logistics, contact, business systems, then the rest; insights last.

**Wave 2 (as material arrives):** case studies; further industry pages as
clients in those industries arrive; mid-market segment page; per-page share
images; more insights; platform-specific pages if Q3 confirms platforms.

## 17. Left to the builder

Component internals; collection schema details; the redirect rule syntax
(verified on a deploy preview); order of building within wave 1; exact
section headings within the templates above; copy drafting within the voice
rules (owner reviews).

## 18. Owner answers (2026-12-16)

- **Q1. Market:** India for the next few months; the US and EU alongside it;
  open to global. Semrush: pull the India database now, US next.
- **Q2. Named person:** the founder is named on About, briefly. Insights are
  bylined to Kaaldarshi.
- **Q3. Platforms and stack:** in-house; no third-party ERP/CRM platforms or
  tool brands are named. Platform-specific pages are dropped from wave 2.
- **Q4. Delivery:** recorded in section 3a.
- **Q5. Udant:** usable in Solutions deployments now; present tense is
  correct, and the supply-chain-risk service stands as its own page.
- **Positioning:** do not present 3PLs, or any one client type, as the main
  client.

## 19. Calls made after the builder check

A fresh reviewer read this document as a builder would. These were settled
without the owner; each can be overruled.

- **Hero:** H1, lede and kicker untouched; facts row corrected to three arms
  (section 8).
- **Client claims:** until engagements are delivered, copy never says "our
  clients" or "we work with". It describes who the systems are built for, in
  general terms ("operations-heavy businesses"), without naming a client type
  as the main one.
- **Spelling:** US spelling in slugs, titles and headings (section 5).
- **Cloud providers:** not named. "Your own cloud account" is true for any of
  them, and naming one would imply a partnership.
- **Releases:** technical fixes ship first as release 1a; content as 1b
  (section 16).
- **Semrush volumes do not block the build.** Slugs use the standard search
  phrasing already observed in live results; volumes later inform priority
  and title wording, not URLs. Slugs change only if Q1 changes the spelling.
- **Privacy page added.** The contact and Udant forms collect name, work email
  and company, so a plain-language privacy page states what is collected, why,
  where it is stored (Netlify Forms), how long, and who to contact. Drafted in
  plain language; the owner should have it checked against the jurisdiction
  from Q1 before launch.

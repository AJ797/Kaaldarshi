# Kaaldarshi site overhaul — SEO pass and keyword map

Companion to `2026-12-16-site-overhaul-design.md`. Status: **provisional** until
search volumes are pulled (see "Demand provenance").

## 1. Decision this serves

Which search needs Kaaldarshi's new pages should own, one primary need per
page, so that the site (a) becomes discoverable for its Solutions services,
(b) converts its first clients (mid-sized companies and 3PLs), and (c) builds
toward leadership on the big category searches without its own pages
competing with each other.

Owner direction, recorded verbatim in spirit: competition does not remove a
target. Every relevant high-volume category search gets a leadership decision;
difficulty changes the route, not the ambition.

## 2. Where the site stands (observed 2026-12-16)

| Observation | Source | Consequence |
| --- | --- | --- |
| Semrush tracks 10 keywords; Kaaldarshi has 0% visibility and no top-100 position. | Owner's Semrush Position Tracking, US Google, Dec 10–16 2026 | Baseline is zero. Every gain is new. |
| Semrush's suggested competitor set is 9 OSINT/intelligence firms (Palantir, ShadowDragon, Babel Street, DataWalk, Primer, TRSS, Intrace, Mapshock, frontintelex). | Same | Semrush classifies the site by what it says. Today it only says Udant. |
| 3 indexable pages, ~1,500 words total, no structured data. | Live crawl of kaaldarshi.systems | Thin footprint; nothing exists for Solutions searches to match. |
| Every page declares its `.html` twin canonical (`/udant.html`) while the sitemap lists `/udant`; both return 200. | Live crawl | Contradictory canonical signals on every URL. Fix before anything else. |
| Share image is `og.svg`. | Live `<head>` | LinkedIn, X, WhatsApp and Slack do not render SVG previews. |
| Tracked keyword set is OSINT-only; Palantir shows 0% visibility on it. | Semrush | The tracked set is niche. It must be replaced with this map's queries. |

## 3. Live result-set sample

**Collected:** 2026-12-16, DuckDuckGo HTML endpoint, region `us-en`, desktop,
top 10 organic.
**Limitation:** DuckDuckGo draws heavily on Bing's index; Google results can
differ. One snapshot per query. Treat as evidence of *page-type fit*, not as
rankings. Bing's own results page returned empty to the automated browser and
was not worked around.

| Query | What ranks | Who ranks | Implication |
| --- | --- | --- | --- |
| predictive analytics services | ~50% vendor service pages, ~50% definitions | Toptal, MoogleLabs, X-Byte, Itransition; IBM, SAS, HBS, Wikipedia, Google Cloud | Mixed intent. Service page must also carry a genuine "what it is" section. Mid-sized specialists rank. |
| erp implementation services | Vendor service pages + listicles + analyst reports | Itransition, Toptal, Innowise, Panorama, Cherry Bekaert, BerryDunn; KLAS, worldmetrics | Commercial. One deep page per service wins. |
| data engineering services | Almost all vendor service pages | Deloitte, RSM, HCLTech, **Tredence**, Sigmoid, Addepto, Innowise, Algoscale, Dotsquares | Commercial. Big 4 present but not exclusive; Tiger-class peers (Tredence) and small specialists share the page. |
| crm implementation services | Vendor service pages | Innowise, Toptal, Itransition, ScienceSoft, Velosio, Intwo, GRO3, exact-match domain | Commercial; specialist-friendly. |
| operational intelligence | Mostly definitions + two vendors | AWS, TechTarget, ScienceDirect, glossaries; Honeywell; op-int.com (a company literally named this) | Definitional. Pillar page must lead with a real definition. Brand-name collision with op-int.com noted. |
| 3pl analytics | Guides and blog posts | 3PL operators (Rush Order, Becker, G10, Group O) and WMS vendors (Linnworks, Cybership, Cleverence) | **No data or analytics consultancy ranks.** Open lane. Intent is a guide. |
| demand forecasting for logistics companies | Guides + academic papers | Throughput, GoFreight, Transmetrics, SAP; ScienceDirect, ResearchGate | Informational. Academic sources rank, which favours K Research-backed writing. |

**Recurring winners on commercial queries:** Itransition, Innowise, Toptal.
Their pattern is one deep, specific page per service — not a scale claim.
That is the pattern to match and beat; it is not gated on headcount.

## 4. Demand provenance

No search volumes or difficulty scores appear in this document, because none
were measured. The owner has Semrush; volumes, KD and intent tags should be
pulled for every query family below via Keyword Overview (US database, and the
India database if that market is confirmed), dated, and added as a column.
Vendor numbers are estimates and get re-pulled quarterly.

## 5. Page ownership map

One primary need per page. "Track" is **L** (head-term leadership: high value,
contested, earned through depth) or **N** (nearer-term capture: specific,
less contested, converts first clients). Both tracks start now; leadership
pages are built in wave 1 and earn rank as the pages beneath them accumulate.

### Brand and arms

| URL | Primary need | Supporting language | Track |
| --- | --- | --- | --- |
| `/` | Kaaldarshi (brand) | data systems and analytics company; data and intelligence company | N |
| `/udant` | intelligence analysis platform | geopolitical risk monitoring; OSINT analysis platform; scenario analysis software | N |
| `/k-research` | Kaaldarshi research | usable information theory; routing specialisation hybrid language model (paper titles as entity anchors) | N |
| `/about` | about Kaaldarshi | Kaaldarshi company; who runs Kaaldarshi | N |
| `/contact` | contact Kaaldarshi | data consulting enquiry | N |

### Solutions

| URL | Primary need | Supporting language | Track |
| --- | --- | --- | --- |
| `/solutions` | data and analytics services | data analytics consulting; data solutions company; data consulting firm | **L** |
| `/solutions/data-engineering` | data engineering services | data engineering consulting; data infrastructure services | **L** |
| `…/data-engineering/data-modeling` | data modeling services | custom data modeling; data model design; dimensional modeling consulting | N |
| `…/data-engineering/data-pipelines` | data pipeline development | ETL services; data warehouse development; ELT pipelines | N |
| `…/data-engineering/platform-modernization` | data platform modernization | legacy data migration; cloud data migration services | N |
| `…/data-engineering/systems-integration` | data integration services | system integration services; API integration for business systems | N |
| `/solutions/business-systems` | ERP and CRM services | business systems implementation; ERP CRM consulting | **L** |
| `…/business-systems/erp-implementation` | ERP implementation services | ERP integration; ERP consulting for mid-sized companies | **L** |
| `…/business-systems/crm-implementation` | CRM implementation services | CRM customization; CRM integration services | **L** |
| `…/business-systems/custom-software` | custom business software development | internal tools development; custom operations software | N |
| `/solutions/analytics-ai` | advanced analytics and AI services | AI and analytics consulting; data science services | **L** |
| `…/analytics-ai/predictive-analytics` | predictive analytics services | predictive modeling services; predictive analytics consulting | **L** |
| `…/analytics-ai/demand-forecasting` | demand forecasting services | demand forecasting solutions; forecasting models for operations | N |
| `…/analytics-ai/machine-learning` | machine learning development services | custom ML models; ML consulting | **L** |
| `…/analytics-ai/business-intelligence` | business intelligence services | BI dashboard development; BI consulting | **L** |
| `/solutions/operational-intelligence` | operational intelligence | operational intelligence solutions; what is operational intelligence | **L** |
| `…/operational-intelligence/real-time-monitoring` | real-time operations monitoring | operational dashboards; live operations visibility | N |
| `…/operational-intelligence/kpi-systems` | KPI dashboard development | KPI tracking system; operational KPI design | N |
| `…/operational-intelligence/anomaly-detection` | anomaly detection services | exception alerting; operational anomaly detection | N |
| `…/operational-intelligence/supply-chain-risk` | supply chain risk monitoring | supply chain disruption monitoring; shipping route risk | N (differentiator: the Udant bridge) |
| `/solutions/strategy` | data strategy consulting | data and AI strategy; analytics roadmap | **L** |
| `…/strategy/data-audit` | data audit services | data maturity assessment; data quality audit | N |
| `…/strategy/data-roadmap` | data and AI roadmap | analytics roadmap consulting; data transformation roadmap | N |

### Industries

| URL | Primary need | Supporting language | Track |
| --- | --- | --- | --- |
| `/industries/logistics` | logistics data analytics services | 3PL data consulting; warehouse analytics services; logistics analytics consulting | N |

### Insights (informational track)

| URL | Primary need | Why this page owns it | Track |
| --- | --- | --- | --- |
| `/insights/3pl-analytics` | 3PL analytics | Result set is guides; no consultancy ranks. A deep guide fits the intent the industry page cannot. | **L** (open lane) |
| `/insights/demand-forecasting-in-logistics` | demand forecasting in logistics | Guides + academic sources rank; a research-grounded guide fits. | N |
| `/insights/erp-vs-crm` | ERP vs CRM | Comparison intent a service page cannot serve without diluting itself. | N |
| `/insights/shipping-chokepoints` | shipping chokepoints | Evergreen explainer that bridges Udant to logistics buyers. | N |

## 6. Cannibalization decisions

| Overlap | Decision |
| --- | --- |
| "3PL analytics": industry page vs guide | The **guide** owns "3PL analytics" (the result set is guides). The industry page owns the commercial "logistics data analytics services". Each links to the other. |
| "demand forecasting": service vs guide | The **service page** owns "demand forecasting services" (commercial). The **guide** owns "demand forecasting in logistics" (informational). |
| "operational intelligence": pillar vs article | The **pillar** owns it outright, including the definition. No separate "what is" article. |
| "predictive analytics": pillar `analytics-ai` vs service | The **service** page owns "predictive analytics services". The pillar owns the umbrella "advanced analytics and AI services". |
| "supply chain risk": OI service vs Udant vs chokepoints guide | Service owns "supply chain risk monitoring" (buying intent); Udant owns "geopolitical risk monitoring" (platform intent); guide owns "shipping chokepoints" (learning intent). |

## 7. Head-term leadership track

How each **L** target is earned, since one page does not take a contested
category term:

1. The pillar page is the most complete answer on the site for its category:
   definition, scope, how we engage, what you get, and links to every service
   beneath it.
2. Every service, industry page and insight in that topic links up to the
   pillar with descriptive anchor text.
3. Supporting insights publish steadily into each pillar's topic.
4. Proof (anonymised case studies, metric-led, as engagements complete)
   attaches to service pages first, pillar pages second.
5. Position is measured monthly in Search Console; the L track is judged on
   impressions and average-position trend, not on a fixed rank target.

## 8. Measurement

- **Step zero:** verify Google Search Console and Bing Webmaster Tools by DNS
  TXT record, submit `sitemap.xml`. Semrush estimates; Search Console is the
  first-party record.
- **Replace the Semrush tracked keyword set** (currently 10 OSINT terms) with
  every primary need in section 5.
- Baseline 4 weeks after launch; review monthly. No traffic or rank promises.

## 9. Declined or deferred

| Idea | Status | Reason |
| --- | --- | --- |
| Separate "what is operational intelligence" article | Declined | Would cannibalize the pillar. |
| `/industries` hub page with one industry | Deferred | A one-item hub is a stub. `/industries` redirects to `/industries/logistics` until a second industry exists. |
| Mid-market segment page ("data analytics for mid-sized companies") | Deferred to wave 2 | Real demand likely; needs the core pages first. |
| Platform-specific pages (e.g. "Odoo implementation", "Zoho CRM implementation") | **Owner decision needed** | Large mid-market search families, but only if Kaaldarshi genuinely works on those platforms. |
| FAQ rich results | Not relied on | FAQ markup can ship where a visible FAQ exists, but rich-result display is not expected for this site type. |

## 10. Refresh trigger

Re-run the section 3 sample and re-pull volumes when: a pillar is
restructured, a new industry or platform is added, or quarterly — whichever
comes first.

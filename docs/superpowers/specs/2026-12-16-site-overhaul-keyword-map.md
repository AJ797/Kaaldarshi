# Kaaldarshi site overhaul — SEO pass and keyword map

Companion to `2026-12-16-site-overhaul-design.md`. Status: **provisional** until
search volumes are pulled (see "Demand provenance").

## 1. Decision this serves

Which search needs Kaaldarshi's new pages should own, one primary need per
page, so that the site (a) becomes discoverable for its Solutions services,
(b) converts operations-heavy businesses, mid-sized companies first, without
headlining any one client type, and (c) builds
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

**Second sample, 2026-12-16, region `in-en`** (added after the owner set India
as the first market):

| Query | What ranks | Who ranks | Implication |
| --- | --- | --- | --- |
| custom erp development | Vendor service pages, mostly Indian firms, plus one guide | Naapbooks, Zenflow, Arobit, Milestone, CG-VAK, CSD ERP; Itransition; DevSquad | Commercial and India-heavy. Titles of the form "Custom ERP Development Company in India" dominate (see section 6a). |
| mlops services | Service pages + one listicle + one vendor guide | Rapyder, Toptal, Mindpath, Azilen, Xongolab, Intellias, Nexuslink; worldmetrics; Databricks | Commercial; specialists rank. |
| byoc bring your own cloud data platform | Definitions and vendor docs only | Confluent, TrueFoundry, Redpanda, Aiven, Airbyte, Northflank, Vercel | **No service intent.** BYOC is a deployment-model term owned by platform vendors. It is explained on the Platform & Operations pillar, not given its own service page. |

**Recurring winners on commercial queries:** Itransition, Innowise, Toptal.
Their pattern is one deep, specific page per service — not a scale claim.
That is the pattern to match and beat; it is not gated on headcount.

## 4. Demand provenance

No search volumes or difficulty scores appear in this document, because none
were measured. The owner has Semrush; volumes, KD and intent tags should be
pulled for every query family below via Keyword Overview, **India database
first** (the first market), then US, dated, and added as a column.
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
| `/solutions/business-systems` | custom ERP and CRM development | business systems development; custom business software | **L** |
| `…/business-systems/custom-erp-development` | custom ERP development | ERP implementation services; ERP integration; ERP software development | **L** |
| `…/business-systems/custom-crm-development` | custom CRM development | CRM implementation services; CRM customization; CRM integration | **L** |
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
| `/solutions/platform-operations` | data platform services | cloud-native data platform; bring your own cloud (BYOC); managed data platform | **L** |
| `…/platform-operations/mlops` | MLOps services | MLOps consulting; ML model deployment and monitoring; ML CI/CD | **L** |
| `…/platform-operations/llmops` | LLMOps services | LLM deployment and monitoring; LLM evaluation | N |
| `…/platform-operations/managed-operations` | managed analytics services | managed data operations; data platform operations | N |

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
| `/insights/what-is-mlops` | what is mlops | Head term. Google Cloud, AWS, IBM, NVIDIA and Red Hat glossaries own it (SERP checked 2026-12-28); a deeper practical guide is the long route in. | **L** (leadership) |
| `/insights/llmops-vs-mlops` | llmops vs mlops | Comparison guides from mid-sized specialists rank (IBM, Oracle, Atlan, ZenML); winnable with a clearer page. Also carries "what is LLMOps". | N |
| `/insights/ml-model-monitoring` | ml model monitoring | Vendor guides rank (Evidently, Datadog, Snowflake, AWS ML lens). Carries model drift, data drift, concept drift. | N |
| `/insights/llm-evaluation` | llm evaluation | Practitioner guides and preprints rank; application evaluation (not model leaderboards) is the gap. | N |
| `/insights/etl-vs-elt` | etl vs elt | Broad informational demand; feeds the data pipelines service. | N |

## 6. Cannibalization decisions

| Overlap | Decision |
| --- | --- |
| "3PL analytics": industry page vs guide | The **guide** owns "3PL analytics" (the result set is guides). The industry page owns the commercial "logistics data analytics services". Each links to the other. |
| "demand forecasting": service vs guide | The **service page** owns "demand forecasting services" (commercial). The **guide** owns "demand forecasting in logistics" (informational). |
| "operational intelligence": pillar vs article | The **pillar** owns it outright, including the definition. No separate "what is" article. |
| "predictive analytics": pillar `analytics-ai` vs service | The **service** page owns "predictive analytics services". The pillar owns the umbrella "advanced analytics and AI services". |
| "supply chain risk": OI service vs Udant vs chokepoints guide | Service owns "supply chain risk monitoring" (buying intent); Udant owns "geopolitical risk monitoring" (platform intent); guide owns "shipping chokepoints" (learning intent). |
| Machine learning vs MLOps | `analytics-ai/machine-learning` owns building models ("machine learning development services"); `platform-operations/mlops` owns running them in production ("MLOps services"). |
| MLOps: service vs guides | `platform-operations/mlops` owns "MLOps services" (buying intent); `/insights/what-is-mlops` owns the definition and lifecycle; `/insights/ml-model-monitoring` owns drift and monitoring. The service keeps only a short definition and links to both. |
| LLMOps: service vs guides | `platform-operations/llmops` owns "LLMOps services"; `/insights/llmops-vs-mlops` owns the comparison and "what is LLMOps"; `/insights/llm-evaluation` owns evaluation. |
| Platform pillar vs managed operations | The pillar owns the umbrella "data platform services" and the BYOC definition; `managed-operations` owns "managed analytics services". |
| "ERP implementation" vs "custom ERP development" | One page. Kaaldarshi builds in-house, so `custom-erp-development` owns "custom ERP development" and carries "ERP implementation" as supporting language. Same for CRM. |

## 6a. Location in titles

Indian result sets for commercial queries reward titles ending "…Company in
India". The owner's direction is India first without limiting to India, so
titles and H1s stay **location-neutral**. India, the US and the EU are
signalled through body copy, the About page and `areaServed` in structured
data. Trade-off accepted: some India-specific ranking strength is given up to
keep the pages usable in every market. Revisit if Search Console shows India
impressions with weak click-through.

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
| Platform-specific pages (e.g. "Odoo implementation", "Zoho CRM implementation") | Declined | Owner: systems are built in-house; naming third-party platforms would be untrue. |
| Standalone BYOC service page | Declined | No service intent in the result set (section 3); explained on the pillar instead. |
| "…in India" in titles | Declined | Location-neutral titles by owner direction (section 6a). |
| FAQ rich results | Not relied on | FAQ markup can ship where a visible FAQ exists, but rich-result display is not expected for this site type. |

## 10. Refresh trigger

Re-run the section 3 sample and re-pull volumes when: a pillar is
restructured, a new industry or platform is added, or quarterly — whichever
comes first.

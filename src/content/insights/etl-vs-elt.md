---
name: "ETL vs ELT"
title: "ETL vs ELT: which data pipeline pattern to use"
seoTitle: "ETL vs ELT: Which Pipeline Pattern to Use | Kaaldarshi"
description: "ETL vs ELT explained: how each works, the trade-offs in cost, privacy, history and change, and a decision table for choosing between them."
primaryQuery: "etl vs elt"
published: 2026-12-28
relatedServices: [data-pipelines, platform-modernization, data-modeling]
faqs:
  - q: "Is ETL outdated?"
    a: "No. ETL is still the right choice where data must be masked or dropped before it is stored, where the destination cannot run transformations, or where volumes are too high to keep raw. What changed is that it stopped being the default for analytics on cloud warehouses. Most working systems still contain ETL steps."
  - q: "Can ELT handle real-time data?"
    a: "Yes, within limits. Raw events can be streamed into a warehouse within seconds or minutes, but modeled tables are only as fresh as the transformations that build them, and running those continuously costs compute. A sensible arrangement is to stream only the feeds someone acts on within minutes and run the rest in batches."
  - q: "Is a data lake the same thing as ELT?"
    a: "No. A data lake is a place to store raw files cheaply, usually in open file formats on cloud object storage. ELT is an order of work. You can run ELT with a lake as the raw landing area and a separate engine doing the transformation, or run it entirely inside a warehouse."
  - q: "What is change data capture, and does it matter for ETL or ELT?"
    a: "Change data capture reads the inserts, updates and deletes that a database records in its own log, so a pipeline can copy only what changed instead of whole tables. It works with either pattern. It reduces the load on the source system and makes deleted records visible, which a periodic full-table copy can miss."
  - q: "Do I need a special tool to do ELT?"
    a: "Not necessarily. ELT needs a way to extract and load data, a warehouse that can run SQL, and a way to run transformations in the right order with tests and version control. Open-source transformation frameworks exist for that last part, but a small setup can work well with SQL files in a repository and a scheduler."
---

ETL and ELT are two orderings of the same three steps in a data pipeline: extract data from source systems, transform it, and load it into a warehouse. ETL transforms the data before it is stored. ELT loads the raw data first and transforms it inside the warehouse. Most of the ETL vs ELT difference follows from where that transformation runs.

For most new analytics work on a cloud warehouse, ELT is the sensible default, because keeping the raw copy lets you correct a rule later and re-run it over old records. Use ETL, or at least an ETL step, when some data must never be stored, when the volume is too large to keep raw, or when the destination cannot run transformations. Most real systems end up doing some of each. The rest of this page is about deciding which parts belong where.

## What is ETL, and what is ELT?

**Extract** copies records out of the systems where work happens: an order database, an accounting package, a file a supplier drops each morning, a stream of sensor readings. Extraction is the same in both patterns. Where the source allows it, a pipeline reads only what changed since the last run.

**Transform** is everything that turns those records into something people can query. That covers fixing data types, removing duplicates, joining an order to its customer, converting currencies and applying business rules, such as what counts as a shipped order.

**Load** writes the result into the destination. That is usually a data warehouse, a database organized for analysis instead of transactions.

So the ETL meaning is extract, transform, load, in that order. Transformations run in a separate processing engine between the source and the warehouse, and the warehouse receives only finished tables. ELT means extract, load, transform. Raw records land in the warehouse first, usually in an area of their own, and the transformations run there as queries the warehouse executes.

| Aspect | ETL | ELT |
| --- | --- | --- |
| Step 1 | Extract from the source | Extract from the source |
| Step 2 | Transform in a separate engine | Load raw records into the warehouse |
| Step 3 | Load the finished tables | Transform inside the warehouse into modeled tables |
| What the warehouse holds | Finished tables only | A raw copy plus modeled tables |
| Where the logic lives | In the pipeline tool or its code | In the warehouse, usually as SQL |

Read as a flow, ETL runs source, then transformation engine, then warehouse. ELT runs source, then the warehouse's raw area, then the warehouse's modeled tables. The fourth row of the table explains most of ELT's advantages and most of its risks: with ELT, you keep the raw copy.

## Why ELT became common

ETL was the natural design while the warehouse was the expensive part of the system. If every gigabyte stored and every query run inside the warehouse came out of a fixed, costly machine, you cleaned and trimmed the data before it arrived and kept only what reports needed.

A 2021 paper by Armbrust and colleagues at the CIDR database conference gives a short history of how that changed. Its authors work at a data platform company, so read it as one well-informed account. It says the [first generation of warehouses typically coupled compute and storage in an on-premises appliance](https://www.cidrdb.org/cidr2021/papers/cidr2021_paper17.pdf), which forced companies to provision and pay for their peak load and data volume, and became very costly as datasets grew. Raw data moved to cheaper file storage, and from 2015 onward cloud object storage began replacing on-premises file systems for that role, at very low cost. Warehouses in the cloud then ran their compute separately from that storage.

Two things follow from separated storage and compute. Keeping raw records stops being a significant cost, so there is little reason to throw them away. And the warehouse, with compute that can be sized per job, becomes the most capable transformation engine the company owns. Since warehouse transformations are usually written in SQL, the people who understand the business rules can often read and change them, instead of waiting for specialists in a separate tool.

## ETL vs ELT: the trade-offs

| Concern | ETL | ELT |
| --- | --- | --- |
| Where transformation runs | A separate engine or service before the warehouse | Inside the warehouse, on its compute |
| Raw history | Usually not kept, or kept outside the warehouse | Kept, so corrected logic can be re-run over old records |
| Cost profile | You run and pay for the transformation engine; warehouse storage stays small | Storage grows with raw data; transformations are billed as warehouse compute, and careless models get expensive |
| Latency | Transformation sits in front of loading, so nothing is queryable until it finishes | Raw data is queryable as soon as it lands; modeled tables refresh on their own schedule |
| Data that must be masked or dropped | Handled before anything is stored | The raw copy holds whatever the source held, unless a step removes it first |
| Who can change the logic | Engineers who own the pipeline tool | Anyone who can write and review SQL in the warehouse project |
| Schema changes at the source | A renamed or new column can break the transform and stop the load | The load usually carries on; breakage appears later in models, and needs tests to catch it |

Four of those rows deserve more than a table cell.

### Raw history and re-running with corrected logic

Picture a team that converts sales into dollars using the exchange rate on the invoice date. In June they discover that one region's contracts are settled at the rate on the payment date. With ELT, they change one model and rebuild January to June from the raw tables in a single run. With ETL, the original records were never stored in a form that can be reprocessed. They have to extract again from the source, and that works only if the source still holds them. An application that keeps 90 days of change history cannot give you January back in June.

The same applies to any data that will feed machine learning. Retraining a model on corrected history is routine work in [MLOps](/insights/what-is-mlops), and it depends on that history still existing.

### Cost

In ELT, the bill that grows quietly is compute. Picture a source producing 3 million rows a day at about 500 bytes a row. That is 1.5 GB a day of raw data, or about 550 GB a year before compression. Storing that is cheap. Rebuilding a model over the whole year every hour means scanning about 13,200 GB a day (24 × 550). An incremental model that processes only new rows handles 1.5 GB a day, or about 62.5 MB an hour, and produces the same table. Full rebuilds of large tables are the easiest way to run up an ELT bill.

ETL moves the cost elsewhere: to the servers or service that run the transformation engine, and to the engineering time needed to change it.

### Privacy and data that must not land

Some data should not reach the warehouse at all. The EU's GDPR, for example, requires personal data to be [limited to what is necessary](https://eur-lex.europa.eu/eli/reg/2016/679/oj) for the purpose it is processed for (Article 5). Health records, payment card numbers and government identifiers often carry rules of their own as well.

Masking in a model after the raw copy has landed does not remove the raw copy. The unmasked values still sit in the raw area, in backups and in any table-history feature the warehouse keeps for deleted rows. Hashing an email address does not settle the question either. Under the same regulation, pseudonymized data that could be linked back to a person with extra information is [still treated as information about an identifiable person](https://eur-lex.europa.eu/eli/reg/2016/679/oj) (Recital 26). So decide field by field: drop it, mask or tokenize it before load, or land it in a restricted area with a stated reason and a retention period.

### Schema changes at the source

Sources change without notice. A column is renamed, a new status value appears, a number starts arriving as text. ETL tends to fail loudly at the transform step, and the load stops. ELT usually keeps loading, because the raw area accepts what arrives, and the problem shows up later as a broken model or, worse, a column of nulls that a report adds up as zero. ELT is the safer place to absorb change only if each source table has tests on the columns and values downstream models depend on.

## The hybrid pattern most systems end up with

Real pipelines rarely follow either pattern purely. The CIDR paper itself describes the common architecture of its time as data being loaded into a lake by ETL and then into a warehouse again by ELT. A sound design separates the work into layers:

1. **On the way in:** only light, mechanical steps. Drop fields you have no right or need to keep. Mask or tokenize identifiers. Standardize text encoding and time zones. Attach load details: the source, the extraction time and a batch identifier.
2. **Raw area:** records as the source sent them, after step 1. Append-only, with access restricted to the people who maintain the pipeline.
3. **Staging:** one cleaned table per source table, with consistent names, correct types and duplicates removed. No business rules yet.
4. **Modeled tables:** the business's entities and measures, joined across sources. Orders, customers, margin, on-time rate. This is [data modeling](/solutions/data-engineering/data-modeling), and it is where the definitions people argue about get settled and written down.
5. **Serving:** reports, extracts, feeds to forecasting models and reverse ETL.

A practical rule for the boundary: a transformation that removes something you may not keep goes before the load. A transformation that encodes a business judgment goes after it, where it can be changed, tested and re-run.

## Which to choose: a decision table

| Situation | Lean toward | Why |
| --- | --- | --- |
| New analytics on a cloud warehouse, moderate volumes | ELT | Raw history, logic in SQL, cheap storage |
| Sources contain health, card or other fields you must not store | ETL step for those fields, ELT for the rest | Masking has to happen before the data lands |
| Very high-volume events where only aggregates are used | Pre-aggregate before load; keep raw for a short period or a sample | Keeping and scanning every event may cost more than it returns |
| The destination cannot run transformations | ETL | There is nowhere to transform after loading |
| Business rules change often and analysts own them | ELT | Rules change and re-run without an engineering queue |
| Heavy non-SQL processing, such as parsing documents or images | A processing step before the warehouse | Warehouse SQL is the wrong tool for it |
| Stable, signed-off regulatory reports | Either | The logic rarely changes, so re-running matters less |
| An existing ETL estate that works | Keep it; move pieces when they need changing anyway | Rewriting working jobs carries risk for little gain |
| Data lives in one application with decent built-in reports | Neither, yet | A pipeline adds cost and upkeep before it adds value |

If you are replacing an older ETL estate, do it a source at a time and run old and new side by side until the numbers match. Moving everything at once leaves you nothing to compare against. That staged approach is the core of [platform modernization](/solutions/data-engineering/platform-modernization).

## What is reverse ETL?

Reverse ETL copies modeled data from the warehouse back into the operational tools people work in. A customer health score goes into the CRM, a list of overdue accounts goes to the collections team's system, and a reorder suggestion goes to purchasing. The direction is reversed: the warehouse becomes a source. It exists because, once modeling is done well, the warehouse often holds the most complete and agreed version of a customer or product, and people want it where they already work.

It also changes what the warehouse is. Once a sales team acts on a score that the warehouse computed, a late or broken model has operational consequences, so the warehouse needs the monitoring and ownership of a production system. Decide which system is the authority for each field, so a value written back is not overwritten by the next sync. If two systems need to exchange transactions as they happen, such as orders passing to a warehouse system, that is [systems integration](/solutions/data-engineering/systems-integration), with different failure modes from a scheduled copy.

## Common mistakes

- **Loading everything and modeling nothing.** The raw area fills up, people start querying raw tables directly, and each analyst writes a private definition of revenue. ELT makes loading easy, and modeling is still the part that makes the data usable. Load what a known question needs, and model it.
- **Transformations no one can test.** SQL pasted into a scheduler's interface, edited live, with no version history. Keep transformations in version control and test them on every change: keys are unique, required fields are filled, status values come from a known list, every order line has an order, and row counts sit within a normal range.
- **No reconciliation against the source.** The pipeline reports success while totals drift. For each important table, compare counts and sums by day with the source system: invoice totals against the accounting package, units shipped against the warehouse system. State the tolerance, and have a person look when it is exceeded.
- **Treating masking after load as masking.** As above, the raw copy is still there.
- **Rebuilding full history on every run.** Harmless on small tables, and expensive on large ones.
- **Letting schema drift pass silently.** A source that starts sending a new column, or stops sending an old one, should produce a warning someone reads.

## How Kaaldarshi approaches it

Kaaldarshi's [data pipelines](/solutions/data-engineering/data-pipelines) use ELT as the usual default where the data allows, with masking before load when it is needed. They are built mostly in-house and deployed into the client's own cloud account, starting with a pilot of a few months on one real report, and the team that builds them keeps running them for the length of the contract.

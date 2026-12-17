---
name: "Data pipelines"
title: "Data pipeline development"
seoTitle: "Data Pipeline Development | Kaaldarshi"
description: "Data pipeline development: ETL, ELT and warehousing that move data from your systems, check it on the way and tell you when something breaks."
primaryQuery: "data pipeline development"
supportingQueries: ["ETL services", "data warehouse development", "ELT pipelines"]
pillar: data-engineering
order: 2
summary: "Scheduled and streaming pipelines that bring data in, check it, and say so when something breaks."
related: [data-modeling, systems-integration, mlops]
industries: []
faqs:
  - q: "Can you take over the pipelines we already have?"
    a: "Yes, after reading them. We look at what each one feeds, how it fails and whether the logic is written down anywhere. Sound ones stay as they are. We would rather add checks to a working job than rewrite it."
  - q: "Will extracting data slow down our live systems?"
    a: "It can if it is done carelessly. We read changes instead of whole tables where possible, schedule heavy reads for quiet hours, and use a replica if you have one. The load on each source is measured during the pilot."
  - q: "Who is told when something breaks?"
    a: "A problem in the pipeline comes to us. A problem in the source, such as a missing file, also goes to the person on your side who can chase it. Hours of cover and response times are agreed with you and written into the contract."
  - q: "How much history can you load?"
    a: "As much as the source still holds and you have a use for. Older records often follow different rules, so we load recent years first and go further back only when a question calls for it."
---

A pipeline that crashes is a nuisance. A pipeline that carries on with half the data is worse, because the dashboard still loads and the total still looks like a total. Someone orders stock against it, and the mistake comes to light at the end of the month. We approach data pipeline development with that second failure in mind.

## What a data pipeline does

A data pipeline copies records out of the systems where work happens, puts them into a consistent form, and delivers them somewhere they can be used together. That is usually a data warehouse, which is a database organized for questions instead of transactions. Reports, forecasts and models read from there, and the order system is left to take orders.

Two abbreviations come up early. They describe the same work in a different sequence.

**ETL** means extract, transform, load. Data is cleaned and reshaped on the way, and only the finished version is stored. It suits cases where something must not arrive at all, such as patient names in a supplier’s sales analysis.

**ELT** means extract, load, transform. The raw copy is stored first and reshaped inside the warehouse. If a rule turns out to be wrong in June, the records from January are still there to be processed again. We use ELT pipelines by default for that reason, and ETL where privacy or volume calls for it. Many systems contain some of each.

## Batch or streaming

Batch pipelines run on a schedule: every night, every hour, every fifteen minutes. Streaming pipelines handle each event as it happens.

Streaming sounds better and costs more. There is more to run, and problems such as events arriving late or out of order need handling that a nightly job never has to think about. So the question to ask is what someone would do with the fresher number. A utility watching pressure across a network will act within minutes, and needs a stream. A finance team that reviews margin on Mondays does not, and a nightly batch will serve it well for years.

The two can share a warehouse. It is common for one or two feeds to deserve streaming and the rest to be perfectly happy overnight.

## What we build

- **Extraction** from databases, applications, files and devices, taking only what changed where the source allows it
- **A warehouse** in your own cloud account, with raw data kept apart from the cleaned version people query
- **Transformations** written as code, versioned and tested, so the logic behind a number can be read
- **Checks** at each stage, with a rule for what happens when one fails
- **Scheduling and recovery**, so a failed step can be run again without counting anything twice
- **A status page** that says how fresh each table is, in words a user of the report understands

Data warehouse development goes wrong when everything is loaded in case it is useful one day. We load what a known question needs, and the [data model](/solutions/data-engineering/data-modeling) decides how it is arranged.

## Checks, and what they are allowed to stop

Some checks are mechanical. Did the row count land in its normal range? Are there order lines without an order? Others take knowledge of the business: a unit cost should not triple overnight, and a closed site should not be receiving goods.

Each check needs a consequence, agreed in advance. A few are serious enough to hold the load, so that yesterday’s correct figures stay up in place of today’s wrong ones. Others set the suspect rows aside and let the rest through. The remainder only leave a note. If every check stops the line, people will soon ask for the checks to be turned off.

## When a feed goes quiet

Suppose a supplier’s price file arrives each morning at five. On Tuesday it arrives empty. Nothing has technically failed: the file was there, it was read, and zero rows were loaded. A simple pipeline reports success, and the purchasing team works from old prices until somebody notices.

We set an expectation for each feed, covering when it should arrive and roughly how much it should hold. When the expectation is missed, a person is told which feed it is, when it last looked right and which reports depend on it. Those reports carry the date of the last good data. When the missing records turn up two days later, they are loaded into the days they belong to.

## How an engagement runs

The pilot takes one report that somebody currently assembles by hand, and the handful of sources behind it. We build the pipeline end to end and run it beside the manual version for a few months, through at least one month-end, because that is when odd cases appear. The differences get traced, and some will be errors in the spreadsheet.

From there we add sources in the order the business needs them. We run the pipelines for the length of the contract. Sources change without notice, so this is work that continues, and [managed operations](/solutions/platform-operations/managed-operations) describes how it is organized.

## Where it fits

It fits when reporting depends on someone exporting files, when figures arrive too late to act on, or when a forecasting project has stalled for lack of history. A retailer combining tills, web orders and stock is a typical case.

It is too much if all your data lives in one application with decent built-in reports. It is also the wrong tool if two systems need to pass orders back and forth while people work. That is [systems integration](/solutions/data-engineering/systems-integration), which has different problems.

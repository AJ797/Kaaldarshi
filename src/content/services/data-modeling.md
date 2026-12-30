---
name: "Data modeling"
title: "Data modeling services"
seoTitle: "Data Modeling Services | Kaaldarshi"
description: "Data modeling services that give your company one agreed definition of its customers, orders and costs, in a structure built to last."
primaryQuery: "data modeling services"
supportingQueries: ["custom data modeling", "data model design", "dimensional modeling consulting"]
pillar: data-engineering
order: 1
summary: "One agreed definition of a customer, an order and a cost, in a structure every report and system can use."
related: [data-pipelines, business-intelligence, custom-erp-development]
industries: [logistics]
faqs:
  - q: "Who from our side needs to be involved?"
    a: "Someone who uses the numbers from each department in the pilot, and one person with the authority to settle a tie. Most of the time we need is for interviews and for reviewing real records, and we agree a schedule for it at the start."
  - q: "Do we need a data warehouse before you can start?"
    a: "No. The definitions can be agreed and tested against extracts from the systems you have. If the model then needs a permanent home, we build one in your own cloud account."
  - q: "Can we use the data model that came with our ERP?"
    a: "For what the ERP covers, often yes, and we would start from it. The gaps appear where other systems hold part of the story, or where your team has been using a field for something its designers did not intend."
  - q: "What happens to old reports when a definition changes?"
    a: "That is a decision we put to you for each change. History can be restated under the new definition, or kept as it was reported with the date of the change marked. Finance usually has a strong view, and it should be heard."
  - q: "Is this the same as data governance?"
    a: "It is the practical part of it: agreed terms, named owners and a record of changes. We do not set up committees or write policy manuals as part of this work."
---

Ask sales how many customers you have, then ask finance. If the answers differ, it is quite possible that nobody has made a mistake. They are counting different things under the same word, and every report built on that word inherits the disagreement. Our data modeling services settle what a customer, an order and a cost are before anyone designs a table.

## One contractor, counted two ways

Here is an invented case. A building supplies distributor sells to a contractor with a head office, six branches and a joint venture with another firm. Each of the eight has its own buyer, so sales opened eight accounts. Invoices for the head office and the branches are paid together in one transfer, and the joint venture pays its own. Finance counts two customers.

Both counts are correct, and both get used. For this contractor, revenue per customer is four times higher in the finance pack than in the sales deck. When one branch stops buying, sales reports a lost customer and finance reports nothing. An analyst asked to explain the gap will spend a week on it and may come back with a third number.

The way out is to stop asking one word to do several jobs. In the model, a legal entity is who owes the money, an account is who places the order, and a site is where the goods go. Revenue per customer is written down as revenue per legal entity. Active accounts becomes a separate measure with its own name. Each department gets the count it needs, from the same records.

## What a data model is

A data model is a description of the things a business keeps records about, how they relate, and the rules they follow. The first version is plain sentences and a diagram that a warehouse manager can correct. The tables come later and follow from the sentences.

Orders need the same care as customers. Does an order exist when it is quoted, or when it is confirmed? If it ships in three parts, is it late when the first part is late or the last? Cost is harder, because it changes after the event. The freight bill for a March sale may turn up in May, so the model has to say which cost it means and as of what date.

Then there is the technical half of data model design. For reporting we usually build a dimensional model. It keeps events, such as sales and shipments, in one kind of table, and the things that describe them, such as products, sites and dates, in another. Common questions become short to write and harder to get wrong. Systems that take orders need a different structure, where each fact is stored once and can be changed safely. We design both from the same definitions.

## What you get

- **A glossary** of agreed terms, each with a named owner on your side and its exceptions listed
- **A one- or two-page diagram** of how customers, orders and costs relate, for people who do not write code
- **The database itself**, built in your own cloud account, with rules for keeping history
- **A source map** showing where each field comes from, including the fields nobody should trust and why
- **Tests** that hold the records to the definitions, for example that every account belongs to exactly one legal entity
- **A way to change it**, so that a new definition is dated, approved and visible to everyone who uses the number

## How the work runs

The pilot takes one contested number, such as margin by customer, and follows it back to the records. We talk to each department separately first, because people in a shared meeting tend to agree with whoever is most senior. Then we bring them together over a short list of real orders that they would classify differently. Specific records settle arguments that abstract ones prolong.

Over the next few months we build the model for that area and produce the number from it. It is compared with each department’s own version until every difference has an explanation. People accept a new figure more readily when they can see why their old one was different.

After the pilot the model grows one subject at a time, and [data pipelines](/solutions/data-engineering/data-pipelines) keep it filled. We maintain it for the length of the contract, which matters when you acquire a company, add a product line or start billing in a new way.

## Where the trouble shows

A manufacturer with two part-numbering schemes, one of them inherited in an acquisition. A healthcare supplier that buys a product by the case, stocks it by the box and sells it by the unit. A services firm where utilization means one thing to delivery and another to finance. It is also the right groundwork for [business intelligence](/solutions/analytics-ai/business-intelligence), and for a [custom ERP](/solutions/business-systems/custom-erp-development), where a vague definition becomes a screen that people have to work around.

You can skip it if you run on a single system, one team uses the reports, and nobody disputes them. The model inside your software is doing its job.

There is also a kind of disagreement that modeling cannot resolve. If two teams define a sale differently because each is paid commission on its own version, the model will show the conflict clearly, and then someone in charge has to decide.

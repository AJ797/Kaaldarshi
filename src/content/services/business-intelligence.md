---
name: "Business intelligence"
title: "Business intelligence services"
seoTitle: "Business Intelligence Services | Kaaldarshi"
description: "Business intelligence services: dashboards and reporting built on one shared data model, so two people asking the same question get one answer."
primaryQuery: "business intelligence services"
supportingQueries: ["BI dashboard development", "BI consulting"]
pillar: analytics-ai
order: 4
summary: "Reporting people trust, because the numbers come from one model and say where they came from."
related: [kpi-systems, data-modeling, real-time-monitoring]
industries: []
faqs:
  - q: "Can we keep the reporting tool we already use?"
    a: "Often, yes. If it can read from a shared model and does not force calculations back into each report, there is little reason to replace it. The definitions matter more than the screen they appear on."
  - q: "How fresh will the data be?"
    a: "Overnight is enough for most management reporting, and some subjects are worth refreshing through the day. We set it by subject, based on how soon somebody would act, and the report shows the time of its last refresh."
  - q: "Our source data is messy. Should we clean it first?"
    a: "Start anyway, with one subject. Reporting on messy data in the open shows which errors matter and who can fix them at the source. Where a figure cannot be trusted yet, the report should say so."
  - q: "Can staff build their own reports?"
    a: "Yes, on the shared model. They can choose the filters, groupings and charts they like, while the definitions stay fixed. A personal report that others start relying on gets an owner and joins the main set."
---

Two managers bring last month’s revenue to the same meeting, and the figures are different. One counted orders, the other counted invoices. One left out credits. Both are right by their own definition, and the first twenty minutes go on working that out. A better-looking dashboard would have shown the disagreement in nicer colors.

Our business intelligence services fix the part underneath. Reports draw on one shared model of the business, so the same question gets the same answer whoever asks it.

## What business intelligence covers

Business intelligence is how a company looks at its own records: what was sold, what it cost, how that compares with last year, and which branch or product explains the change. It describes what has happened, up to the last time the data was refreshed. It is the least fashionable part of analytics, and often the part a company uses most.

It tends to grow by accident. Each department has its own extract and its own workbook, with the calculation buried in a cell. Every one of those is a small private definition of the business.

## One model, then the reports

In the shared model, “revenue” is defined once. So is “active customer,” and so is the date on which an order counts. Each report asks the model for the figure and does no arithmetic of its own. Change the definition in one place and every report follows.

Getting there means agreeing the definitions, which is a conversation between departments before it is a technical task. Sometimes the answer is that there are two legitimate figures. Sales needs booked revenue and finance needs invoiced revenue. Then both are kept, with different names, and nobody has to guess which one is on the screen. The design work behind this is described under [data modeling](/solutions/data-engineering/data-modeling).

## Fewer reports

Reports are easy to ask for and nobody’s job to remove. Somebody had a question once, a report was built to answer it, and it has run every Monday since for a reader who changed jobs.

We begin by finding out what is opened, by whom, and what they do next. Reports nobody opens are archived, and near-duplicates are merged. The aim is a short set: an overview for the people who run the company, one working report for each main function, and a place to explore for the few who like to dig.

A new request then has to pass a simple check. Can an existing report answer it with a filter? Is it a one-time question that an analyst could answer by email? If it needs a report of its own, it gets one, with a named owner and a date to look at whether it is still wanted.

## Where did this number come from?

Trust in a report can be lost over one odd figure that nobody could explain. So every figure should be traceable. From a total on the page, a reader can see its definition, when it was last refreshed, and the records that make it up. Further back, the path from the source system is recorded step by step. This is called lineage.

It is useful in both directions. Finance can follow a strange margin back to a mistyped cost. And before somebody changes a field in the order system, they can see which reports depend on it.

## What we build

- **The shared reporting model**, with definitions written in ordinary language
- **Scheduled loads** from your sales, finance and operational systems, with checks that flag a missing or incomplete feed on the report itself
- **A small set of dashboards and reports**, designed with the people who will read them
- **A space for analysts to explore** using the same definitions, with export to a spreadsheet when they want one
- **Access by role**, so a branch manager sees one branch and payroll stays private
- **Lineage and a usage log**

BI dashboard development is the quickest item on that list. Most of the time goes into the first two.

## How an engagement runs

The pilot takes one subject, often sales or margin, and a few months. We collect the existing reports on it, line up the versions that disagree, and trace each difference to its cause. Your finance lead or whoever owns the figure signs off the definition. The new reports run next to the old ones until the differences are explained, and then the old ones are switched off. That last step needs a manager to back it, because people are fond of their workbooks.

Other subjects follow the same way. The system sits in your own cloud account and we operate it for the length of the contract. New questions, changed source systems and the occasional cleanup are a normal part of that, and how much of each is included is agreed with you.

## BI or a KPI system?

They share data and do different jobs. Business intelligence lets you ask open questions: which products, which region, since when. A [KPI system](/solutions/operational-intelligence/kpi-systems) watches a short list of measures that have already been chosen, each with a target and a person answerable for it. If the trouble is that nobody can find out what happened, start here. If everyone knows the numbers and nobody acts on them, start there.

## Where it fits

A finance team that rebuilds the same board report by hand each month. A retailer whose stores and online shop report separately. A manufacturer that has bought another company and cannot yet produce one sales figure for both.

It is more than you need if everything you want to report on lives in a single system whose built-in reports are adequate. Use those. And if people need to see what is happening this minute, on a shop floor or in a control room, the right service is [real-time monitoring](/solutions/operational-intelligence/real-time-monitoring).

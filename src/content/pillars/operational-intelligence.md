---
name: "Operational Intelligence"
title: "Operational intelligence"
seoTitle: "Operational Intelligence | Kaaldarshi"
description: "Operational intelligence turns live data from your systems into a current picture of the business, with exceptions raised in time to act."
primaryQuery: "operational intelligence"
order: 4
summary: "A live view of the operation, with the exceptions raised while there is still time to act."
---

A cold room drifts out of range at two in the morning. The sensor records it, the record is correct, and the first person to look arrives at eight. By then the conversation is about what to throw away. The company had the data six hours before it had the news.

## What operational intelligence is

Operational intelligence is the use of live data, from the systems that run a business, to decide what to do in the next few minutes, hours or days. It joins records that sit apart, such as orders, stock, machine readings, jobs and payments. It compares what is happening with what should be happening. Then it puts the difference in front of somebody who can still change the result.

The last step is the one that gets skipped. A screen of current numbers with nobody assigned to them is a decoration. A useful test for anything in an operational system is whether you can name the person who acts on it, and how long they have.

## How it differs from business intelligence

The two are often sold under one heading, and they draw on many of the same records. They do different work.

- **The question.** Business intelligence asks which product lines lost margin last quarter. Operational intelligence asks which of today’s orders will miss the truck.
- **The level of detail.** One adds records up until a pattern shows. The other goes down to a single order, pump or technician, because that is what a person can act on.
- **The tolerance for error.** A quarterly margin figure can arrive a day late, and it has to be right. A warning that a job is running over can be roughly right, and is worthless tomorrow.
- **The reader.** One is read in a meeting. The other is read standing up, between two other things.

They should share definitions. If the live view and the monthly report count a late order differently, people will spend the meeting on that. When your questions are mostly of the first kind, [business intelligence](/solutions/analytics-ai/business-intelligence) is the better place to spend the money, and it is simpler to run.

## The problems it addresses

These are illustrations. If one of them sounds like last week, you are in the right place.

A distributor ships an order two cases short. The pick record showed it at noon. The customer reports it the next morning.

A utility has pump readings in one system and work orders in another. A crew drives past a station with a fault on its way to a routine inspection, because nothing connects the two.

A supplier of hospital consumables has stock expiring at one depot and a shortage of the same item at the next.

A finance team finds a duplicate payment at month end, three weeks after the money left.

In each case the fact was already recorded somewhere in the company. It was held by a system whose users had no reason to pass it on, and the people who needed it did not know to ask.

## The four services

**[Real-time monitoring](/solutions/operational-intelligence/real-time-monitoring)** answers what is going on now. It brings sites, orders and equipment into one current view, taken from the software and devices you already have. Much of the design is deciding how fresh each item needs to be, and what does not deserve a place on the screen.

**[KPI systems](/solutions/operational-intelligence/kpi-systems)** answer whether things are going well. That takes an agreed measure, and agreement is harder to come by than software. We settle what each number means, who owns it and how it is calculated, and build the dashboard after that.

**[Anomaly detection](/solutions/operational-intelligence/anomaly-detection)** covers what nobody is looking at. It learns how an order flow, a reading or a set of payments usually behaves and raises the exceptions. The difficulty is social as much as statistical: an alert has to be right often enough that people still open it in month six.

**[Supply chain risk](/solutions/operational-intelligence/supply-chain-risk)** looks past your own walls. It sets your shipments and suppliers beside [Udant](/udant), our own platform, which keeps a live, structured model of corridors, chokepoints, institutions and events. When something changes on a route you depend on, the question becomes which of your orders are on it.

You are unlikely to need all four at once. Monitoring is the usual first step when sites cannot see each other. Measures come first when every meeting starts with an argument about the numbers. Detection needs some history to learn from, so it tends to come later. Supply chain risk stands apart, and makes sense for companies whose worst weeks begin somewhere else.

## What has to be true underneath

Live systems are less forgiving than reports. A monthly report with a missing file can be noticed and fixed by somebody before it goes out. A live screen with a dead feed goes on showing yesterday’s calm.

So part of the work is plumbing. [Data pipelines](/solutions/data-engineering/data-pipelines) carry the records and report when one stops arriving. A shared model makes an order in the sales system the same order in the warehouse. If your systems have never been connected, expect this to take up a good share of the first few months, and be wary of anyone who leaves it out of the plan.

## How the work runs

We begin with a decision, and leave the data sources for later. Which call does somebody make every day with too little information, and what does it cost when they get it wrong? It might be which job to pull forward, or which late supplier to chase first. From there we work backward to the facts that would help, the systems that hold them, and how old those facts are by the time they arrive.

The pilot covers that one decision, for one team, over a few months. It runs on your real records and is used during real shifts, because a view that looks sensible in a meeting room can turn out to need three taps too many for somebody wearing gloves.

If it earns its place, we extend it to more sites and more decisions. Everything is deployed in your own cloud account. We build it in-house, and the same team keeps running it for the length of the contract, from one year to five or more. That matters more here than in most software, because an operation changes every month. Limits need resetting, a new line opens, a supplier is replaced. Support hours, response times and who gets called at night are agreed with you and written into the contract.

Most of it can be done remotely. We come to site when the work calls for it, and watching a shift handover is often a good reason.

## Who it is for

It suits mid-sized companies where conditions change faster than the reporting does: manufacturers with several plants, distributors, field service firms, utilities, healthcare suppliers, retailers with many branches, and [logistics](/industries/logistics) operators. It also suits finance teams with enough transactions that nobody can read them all.

It is a poor fit if one person can see the whole operation from where they stand. It is also the wrong purchase if you already know what is going wrong and the obstacle is staffing, authority or money. A better view of a problem nobody is free to fix mostly makes people miserable.

If you are unsure what your current systems could support, a [data audit](/solutions/strategy/data-audit) will tell you before you commit to anything larger.

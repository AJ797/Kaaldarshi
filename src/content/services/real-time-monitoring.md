---
name: "Real-time monitoring"
title: "Real-time operations monitoring"
seoTitle: "Real-Time Operations Monitoring | Kaaldarshi"
description: "Real-time operations monitoring: one current view across sites, orders and equipment, built from the systems you already run."
primaryQuery: "real-time operations monitoring"
supportingQueries: ["operational dashboards", "live operations visibility"]
pillar: operational-intelligence
order: 1
summary: "What is happening across sites, orders and equipment now, not in tomorrow’s report."
related: [anomaly-detection, kpi-systems, data-pipelines]
industries: [logistics]
faqs:
  - q: "Do we have to replace any of our systems?"
    a: "No. Live operations visibility comes from reading what you already run. If one system cannot share its records in any workable way, we will tell you what that costs you and let you decide."
  - q: "Our equipment is old. Can you still read from it?"
    a: "Often, though it depends on the machine. Some controllers can be read directly, some need a small sensor added, and some are better left to a person entering a status. We check this before promising any of it."
  - q: "What does the screen show when a connection drops?"
    a: "The last known figure, its age, and a clear mark that the feed has stopped. It should never look like a quiet day."
  - q: "Do we need a control room for this?"
    a: "No. Many teams are better served by a list on a phone or a screen by the supervisor’s desk. A wall of displays makes sense when people work in front of it all day."
  - q: "Will it be used to watch our staff?"
    a: "That is your decision, and it is worth making openly. We recommend showing work and equipment, with names only where someone needs them to act. People who feel watched find ways to keep the screen happy."
---

Phone three sites to ask how the day is going and you will get three honest answers, each true at a different time. By the third call the first is out of date. Real-time operations monitoring replaces the round of calls with one view that everybody can open, built from the systems you already run.

## What it is

The view covers the state of the operation at this moment: which orders are open and where they have got to, what each site is working on, which machines are running, and what is about to be late. It reads from your order system, your warehouse or job software, your equipment and whatever else holds a piece of the answer. Those systems stay where they are, and people go on working in them.

It is an observer. It reads from equipment and does not send commands to it, and it does not replace a control system or a safety trip.

## How current is current enough

“Real time” is a price as well as a speed. Moving a figure from hourly to every few seconds can mean a different kind of connection, more to run and more to go wrong. So we set the freshness of each item by the decision it serves.

- **A stopped filling line** matters within a minute or so, because people are standing beside it.
- **Orders at risk of missing today’s cutoff** can refresh every few minutes. Nobody can re-plan a shift faster than that.
- **Stock across branches** is usually fine by the hour, unless you promise it to customers online.
- **Supplier confirmations** might change twice a day, and checking more often only produces the same answer.

Your existing systems set a limit too. If one of them exports a file each night, its figures are last night’s, however modern the screen. We either find a better connection or accept the delay, and every figure carries its age. A number that is forty minutes old is useful when it says so and dangerous when it does not.

## What to leave off the screen

The first draft of any operations screen has too much on it, because every department was asked what it wanted. Designing it is mostly a matter of taking things away.

Trends come off first. How this month compares with last is a good question for a report, and nobody will act on it at ten past three. Totals that only ever go up come off too. So does the long list of everything that is fine, which can shrink to a single count.

What is left should be short: the items that need a person, in the order they need one, with enough detail to start. A dispatcher in a field service company does not need a map of forty vans on schedule. The useful view is the two that will not reach their next job, and who is nearby.

People do get nervous about hidden information, and they are right to. Everything removed from the first screen stays one step behind it, so anyone who doubts the summary can look.

## What we build

- **Connections** to your order, stock, job and finance systems, and to equipment or sensors where they can be read
- **A shared picture of status**, so that “in progress” means one thing at every site
- **Operational dashboards by role**: a wall screen for the floor, a working list for the dispatcher, a summary for whoever covers several sites
- **Age and health of each feed**, visible beside the data it supplies
- **A short history**, so the next shift can see what happened and what was done about it
- **Access rules**, because a contractor and a plant manager should not see the same things

Underneath are [data pipelines](/solutions/data-engineering/data-pipelines) that carry the changes. If your systems have never exchanged records, some [integration work](/solutions/data-engineering/systems-integration) comes first.

## How an engagement runs

We start with a shift. Who do people call, what do they write on the whiteboard, and which tab stays open all day? The whiteboard is particularly useful. It is a monitoring system somebody built by hand, and it shows what they needed.

The pilot puts a first view in one site or one control room for a few months, beside the old routine. During that time we compare the screen with the floor. When they disagree we find out why, and the cause may be a late scan or a status nobody uses the way the manual says. Staff stop believing a live screen after a few wrong answers, so this comparison is the main work of the pilot.

Then we add sites. Each one brings its own habits and its own name for the same thing, and those are settled as it joins. The system runs in your own cloud account, and we operate and adjust it for the length of the contract.

## Where it fits

It fits companies with several sites, or one site with several systems, where somebody’s day is spent finding out what is going on. Examples would be a food manufacturer with plants in two regions, a utility with unstaffed stations, a retailer moving stock between stores, or a warehouse group in [logistics](/industries/logistics).

It does not fit an operation that changes slowly. If the plan is made on Monday and holds until Friday, a good weekly report is cheaper and will be read more carefully. It is also premature if the underlying records are entered at the end of the shift, since a live view of late data is late. Fix the recording first.

Watching has a limit as well. Nobody can stare at a screen for eight hours and notice a slow drift. When there is too much to watch, [anomaly detection](/solutions/operational-intelligence/anomaly-detection) does the watching, and the screen becomes the place you go after it calls.

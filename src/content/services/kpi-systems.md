---
name: "KPI systems"
title: "KPI dashboard development"
seoTitle: "KPI Dashboard Development | Kaaldarshi"
description: "KPI dashboard development that starts with the measures themselves: what each one means, who owns it, and how it is calculated every day."
primaryQuery: "kpi dashboard development"
supportingQueries: ["KPI tracking system", "operational KPI design"]
pillar: operational-intelligence
order: 2
summary: "A small set of measures with owners, definitions and targets, calculated the same way every day."
related: [business-intelligence, real-time-monitoring, data-modeling]
industries: [logistics]
faqs:
  - q: "How many KPIs should we have?"
    a: "Probably fewer than you have now. A team can pay attention to perhaps five or six. A company can have more, as long as no one person is asked to watch them all."
  - q: "We already have a reporting tool. Can you use it?"
    a: "Usually. The definitions and calculations are the part that matters, and they can feed the tool your people already open. We would build a separate dashboard only if yours cannot show what is needed."
  - q: "What happens when we change a definition?"
    a: "The old version is kept, the change is dated, and history is recalculated under the new one where the records allow it. Both lines can be shown for a while, so a jump caused by the definition is not mistaken for performance."
  - q: "Who should own a KPI?"
    a: "One person who can influence the result and explain it. If the only candidate is the analyst who produces the number, the measure has no owner yet."
  - q: "Should front-line staff see the dashboard?"
    a: "We think so, at least for measures that describe their own work. They are likely to be the first to know when a number is wrong, and they can only tell you if they can see it."
---

On-time delivery sounds like one number. Does the clock stop when the truck arrives or when the pallet is signed for? Is the promised date the original one, or the one the customer was talked into last week? Two managers can answer differently, report figures fifteen points apart, and both be telling the truth.

That is why our KPI dashboard development leaves the dashboard until last. The measures come first. Once they are settled, drawing them is the easy part.

## What goes into a measure

A KPI system is a small set of measures, each defined in writing, each calculated the same way every day, each with a person attached. For every one we write down:

- **The meaning**, in a sentence a new employee would understand
- **The calculation**, including which records count and which are left out
- **The source**, meaning the system and field each part comes from
- **The cutoff**: when a day or month closes, and what happens to corrections that arrive afterward
- **The owner**, one named person who can explain the number and has some power over it
- **The target**, and where it came from
- **The response**: what happens when the number is off for a second week

The last line is the one that gets left blank. If no one can say what they would do about a measure, it is a statistic, and it can live in a report.

Take first-time fix rate in a field service company. The meaning is simple enough. The calculation has to decide how many days must pass without a return visit, whether a visit for a different fault on the same machine counts, and what to do when the technician was sent with the wrong part. The owner is probably the service manager. If wrong parts are the main cause, though, the number is partly the storeroom’s, and it is better to find that out while writing the definition than in a review meeting.

## When people start managing the number

Put a target on a measure and people will move it. Some will do it by improving the work. The rest are responding, quite sensibly, to what you said you cared about.

Reward short calls, and difficult customers get transferred. Measure shipping against the promised date, and the promised date starts to slip. Score inventory accuracy, and the easy bins get counted. Track first-time fixes, and the return visit is logged as a new job.

No definition is immune, but some are much harder to bend. We keep the original promised date as well as the current one. We pair measures that pull against each other, such as speed with returns, so that a gain in one at the expense of the other is visible. We look for results that cluster just on the right side of a target. And we suggest that somebody reads a handful of the underlying records each month, which is dull and works well.

If bonuses depend on any of these numbers, tell us at the start. It changes how we would define them, and it may change which ones you should use.

## What we build

- **A register of measures**, with the definitions above, kept where anyone can read it
- **The calculations**, written once in code, tested, versioned and run on a schedule
- **History recalculated** under the agreed definition, as far back as your records support, so that older months can be compared with this one
- **The dashboard**: each measure with its target, its owner and its recent past, and a way through to the records behind it
- **Notes on the chart**, so the week the plant flooded is explained a year later
- **A change log** showing when a definition was altered, by whom and why

The calculations sit on a shared [data model](/solutions/data-engineering/data-modeling), so the KPI tracking system and the rest of your reporting draw on the same orders and costs.

## How an engagement runs

Operational KPI design starts with the reports you have. We collect the versions of each number now in circulation and work out why they differ. Allow more time for this than seems reasonable, because it needs the people who own the numbers in the room. We bring the discrepancies. You make the decisions, because what counts as a late order is a business question.

The pilot takes one area, perhaps one plant or one service team, and a handful of measures. They run for a few months, beside whatever you use today, through at least one month end. That is long enough for somebody to object to a definition with a real case in hand, and those objections are what the pilot is for.

After that we extend to other areas. The whole thing runs in your own cloud account, and we operate it for the length of the contract. Measures get retired as well as added. One that has sat on target for a year has probably done its job.

## Where it fits

It suits companies where each department arrives with its own figures. It suits groups comparing sites that have never counted the same way, firms preparing to tie pay or contracts to performance, and [logistics](/industries/logistics) operators who report service levels to customers and would like the customer’s number to match.

It is the wrong tool for open-ended questions. If you want to explore why margin fell in one region, that is [business intelligence](/solutions/analytics-ai/business-intelligence). If you want to know which order to rescue this afternoon, look at [real-time monitoring](/solutions/operational-intelligence/real-time-monitoring). And if the leadership team does not agree on what the company is trying to do this year, a dashboard will display the disagreement in color. Settle that first. It costs nothing in software.

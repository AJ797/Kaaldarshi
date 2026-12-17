---
name: "Managed operations"
title: "Managed analytics services"
seoTitle: "Managed Analytics Services | Kaaldarshi"
description: "Managed analytics services: the team that built your pipelines, models and reports keeps running and improving them for the contract term."
primaryQuery: "managed analytics services"
supportingQueries: ["managed data operations", "data platform operations"]
pillar: platform-operations
order: 3
summary: "We keep running what we build: pipelines, models, reports and the platform under them."
related: [mlops, real-time-monitoring, platform-modernization]
industries: []
faqs:
  - q: "Will you run a system that somebody else built?"
    a: "Possibly. The service is designed around systems we build ourselves, so we would need to read the code, look at the data and understand how it fails before agreeing. We may suggest replacing parts of it first, or tell you to stay with the people who know it."
  - q: "What hours do you cover?"
    a: "That is agreed with you and written into the contract. A month-end finance report and a live order feed need different arrangements, so we start from what a late or wrong number would cost you."
  - q: "How much of our own time will it take?"
    a: "You need someone to set priorities, someone who can approve access, and people who can say what a figure is supposed to mean. The time involved depends on how much is changing. A company that is reorganizing will spend more of it than one that is not."
  - q: "Can our own staff make changes as well?"
    a: "Yes, if you want that. We would agree who can change what, and use the same version control and tests for everyone’s changes, so that neither side is surprised by the other."
---

Analytics tends to fail quietly. The report still opens, the chart still draws, and the figure underneath has been missing one warehouse since the ninth. Catching that takes somebody who knows what the figure ought to look like. Under our managed analytics services, the people who built your pipelines, models and reports stay on to run them for the length of the contract.

## Why the builders stay

Every working system contains decisions that look like mistakes. Returns are excluded from one total and included in another, because finance asked for that in the second month. One customer is loaded separately, for a reason that took a week to discover.

Documentation catches some of this. The rest is held by whoever was there, and it gets lost when a project is closed and passed to strangers. Keeping the same team also changes how the thing is built in the first place. People who will be answering for a pipeline next year write it differently from people who will not.

## What running it involves

Most of the work is small, and a good part of it is reading.

- **Following the checks**: which loads ran, which arrived short, which totals no longer match their source
- **Tracing faults upstream** to a renamed column, an expired password or a branch that closed its books late
- **Maintenance** of the software underneath, including security updates
- **Access** for people who join, move or leave
- **Cost**, in particular the query that was cheap when the table was small
- **Models**, which need their own kind of attention, described under [MLOps](/solutions/platform-operations/mlops)
- **Pruning**: finding the reports nobody opens and asking whether they can go

Telling people is part of it too. A note that says “stock is as of yesterday, and here is why” does more for trust in the numbers than a silent repair.

## Asking for a change

Requests come in three sizes, and it helps to handle them differently.

Something is wrong. You report it, we look into it and explain what we found, including when the figure turns out to be correct and unwelcome.

Something needs adjusting, like a new branch or an extra column. A sentence or two is enough to start. We come back with what the change touches, because that is often more than it appears.

Something new is wanted. That is scoped as its own piece of work and agreed before it begins, so it does not arrive disguised as an adjustment.

Suppose sales asks for “active customer” to mean an order in the last ninety days instead of the last year. The edit takes minutes. It also alters four reports and somebody’s bonus. Our part is to say so and ask who has agreed to it. Yours is to have a person who can answer. Requests go on one shared list, and that person decides the order, since a supplier should not be choosing between your finance and sales teams.

How requests are made, how much change is included and how quickly things are handled are terms we agree with you and write into the contract.

## What you get to see

The format is settled with each client. The contents are usually some version of these:

- the list of open faults and requests, and where each one stands
- a record of what was changed, at whose request
- a plain account of anything that broke: the cause, the effect on your numbers, and what was done
- cloud spending, which you can also check yourself because the account is yours
- decisions waiting on you, such as two departments using one word for different things

We would keep the report short. If it takes an hour to read, the important line is probably on page six.

## How it starts

There is no separate takeover phase, because operation grows out of the build. During a pilot of a few months the system is already running on your records, and we are already learning which alerts matter and which go off whenever a certain office is late. Deployment widens that to the rest of the scope. Operation then continues for the term, from one year to five or more.

Everything runs in your own cloud account. We work remotely by default and come on site when the work needs it.

## How it ends

Any contract like this should be easy to read on the subject of its own ending. We agree the handover terms at the beginning, when nobody is in a hurry.

A handover can cover the documentation, the open faults, the reasons behind the stranger decisions, and a period of working beside whoever is taking over, be that your staff or another firm. Your records are already in your account, so they do not have to be extracted from ours. Our access is removed. Rights to the software follow whatever the contract says about ownership.

This goes far better if the writing has been done along the way. A team trying to document several years in its final month will remember the interesting parts and forget the necessary ones.

## Where it fits

It suits companies whose decisions rest on data systems that nobody in-house is employed to look after. A finance team might close the month from a pipeline none of them can open. A retail group might have reports for every store and no one to ask when two of them disagree.

If you have a data team with time for this, let them run it, because that knowledge is worth having inside the company. If your main need is someone to answer questions about the numbers, hire an analyst. And if the system breaks because of how it was made, managed data operations will only make the breakages tidier. [Platform modernization](/solutions/data-engineering/platform-modernization) is the more useful conversation.

One common mix-up is worth clearing up. This service looks after the data systems. Watching the business itself, meaning its orders, sites and equipment, is [real-time monitoring](/solutions/operational-intelligence/real-time-monitoring). If we build that for you, it becomes one of the things we run.

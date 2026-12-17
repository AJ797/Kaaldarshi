---
name: "Platform modernization"
title: "Data platform modernization"
seoTitle: "Data Platform Modernization | Kaaldarshi"
description: "Data platform modernization in stages: move off legacy databases and overgrown warehouses while the business keeps running on what it has."
primaryQuery: "data platform modernization"
supportingQueries: ["legacy data migration", "cloud data migration services"]
pillar: data-engineering
order: 3
summary: "Moving off a legacy database or an overgrown warehouse in stages, with the business running throughout."
related: [data-audit, data-pipelines, managed-operations]
industries: []
faqs:
  - q: "How long do the old and new systems run together?"
    a: "Long enough to cover the reporting cycle that matters for each subject, which is often a month-end and sometimes a quarter. We set the period stage by stage, so you are not running two of everything for the whole project."
  - q: "The people who built our system have left. Can you still move it?"
    a: "Yes, though the inventory takes longer. The code, the logs and the people who use the output can usually explain most of it. Where nobody can say why a rule exists, we list it and ask you to decide before it is carried over or dropped."
  - q: "Do we have to move all our history?"
    a: "No. Recent years normally move in full. Older records can go to low-cost storage where they can still be read if an auditor asks. Your legal retention periods set the minimum, so your advisers should confirm those."
  - q: "Will our staff need to learn new reports?"
    a: "Not at the moment of the switch. We keep the first version of each report familiar, because it is easier to compare and easier to accept. Improvements come after people trust the numbers."
  - q: "Can new projects go ahead during the move?"
    a: "Some can. Anything that needs a subject already moved can be built on the new platform. We ask you to pause changes to the subject being moved, because comparing against a shifting target takes much longer."
---

Old databases are hard to leave because they work. Fifteen years of corrections are buried in them: the customer who is invoiced in arrears, the product code that means two things, the job that must run before the other job. Little of it is documented. Data platform modernization is the work of moving to something better without losing what the old system knows.

## What is being modernized

There are two common starting points, and they need different treatment.

The first is a **legacy database**. The software is out of support, or runs on a server nobody wants to restart, or depends on one person who is close to retiring. The data is often in fair condition. The risk is in what surrounds it.

The second is an **overgrown warehouse**. It may be only a few years old. Each new request added a table, nobody removed any, and there are now four versions of monthly sales. The overnight load finishes after people have started work, and the bill climbs. Moving this as it stands to a newer platform gives you the same confusion at a new address.

## Find out what is still used

We begin by reading the logs. They show which tables are queried, by whom, and when each report was last opened. We follow the jobs to see what feeds what, and ask the owners about anything that cannot be explained.

Each item then gets one of four labels: move it as it is, rebuild it, archive it, or turn it off. Turning things off is done gently. We disable a report for a while and wait to see who calls, since the annual regulatory return will not show up in ninety days of logs.

Business rules hidden in old code get written down in plain language at this stage. Some will be rules you still want. Others were a workaround for a problem that has since gone away.

## Moving in stages, with both running

We move one subject at a time, such as purchasing or receivables, with the reports and jobs that belong to it. For each stage:

1. **The new version is loaded** with history and then kept current from the same sources as the old one.
2. **Both run side by side.** The same reports come from each, and the results are compared automatically every day.
3. **Differences are logged and explained.** Some are faults in the new version, which we fix. Others are old errors that have been reported as fact for years, and you decide how to handle those.
4. **Users switch over** when the differences are closed and the comparison has covered a month-end, or whatever period matters to that subject.
5. **The old part stays available** to read for an agreed time, then is archived and shut down.

If a stage goes badly, people go back to the old reports, which are still running. This is the reason for paying to run two systems for a while. The cost is real, and we plan it with you so the overlap has an end date. An old platform that never gets shut down means the project has doubled your bill.

## What you get

- An inventory of tables, jobs and reports, with owners and the decision made on each
- A new platform in your own cloud account, with its setup held as code so it can be rebuilt
- The migrated data, with a record of how each stage was compared and who approved it
- Rewritten [pipelines](/solutions/data-engineering/data-pipelines) where the old jobs were not worth carrying across
- Access rules reviewed from the beginning, since old systems collect permissions nobody remembers granting
- A retirement plan for the old platform, with dates

Legacy data migration is the part people picture, and the copying is often the quick bit. Most of the effort goes into the inventory and the comparison.

## When to leave the old one alone

Age is a weak reason to move. If the system is supported, backed up, understood by more than one person and fast enough, it can stay where it is. Spend the money on something your staff will notice.

Wait, too, if you are about to replace the application that feeds it, or if a merger will settle the question for you within the year. Moving twice is expensive.

Sometimes the old platform is only blamed for the trouble. Slow reports may need three better queries. Figures that nobody trusts may come from unclear definitions, and those will be equally unclear on new hardware. A [data audit](/solutions/strategy/data-audit) can separate these cases before you commit to a migration.

There is also a middle course. The old database keeps running for the one function that depends on it, closed to new uses, with a copy of its data available elsewhere. It is less tidy on a diagram and can be the sensible choice for a long time.

## How an engagement runs

The pilot covers the inventory and one complete stage, from first load to switched-over users, over a few months. We pick a subject that matters and can be isolated. At the end you have one area working on the new platform, and a better basis for estimating the others than any plan made beforehand.

If the pilot says stop, the inventory is still useful. If it says continue, the remaining stages follow in an agreed order, and we operate the new platform for the length of the contract under [managed operations](/solutions/platform-operations/managed-operations).

## Where it fits

A manufacturer whose planning data sits on a server in a cupboard. A finance group whose warehouse load runs into the working day. A utility with decades of meter history in a format only one program can read. Companies looking for cloud data migration services because a data center lease is ending also belong here, though a fixed date changes the plan. With little time, we would move more as it stands and clean up afterward, and tell you what that postpones.

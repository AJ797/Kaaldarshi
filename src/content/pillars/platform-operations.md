---
name: "Platform & Operations"
title: "Data platform services"
seoTitle: "Data Platform Services | Kaaldarshi"
description: "Data platform services in your own cloud account: cloud-native deployment, CI/CD, MLOps, LLMOps and day-to-day operation by the team that built it."
primaryQuery: "data platform services"
order: 5
summary: "The running of it: deployed in your cloud, monitored, maintained and improved by the people who built it."
---

The cost most often left out of a proposal is the cost of an ordinary Tuesday in month fourteen. A supplier has changed the layout of a file, a certificate has expired, and the person who knew where the password was kept has taken another job. Our data platform services are about that Tuesday: where the system runs, how it gets changed, and who notices when part of it stops.

## What a data platform is

A data platform is the shared ground your data systems stand on. It includes the storage, the pipelines that fill it, the place where models and reports run, the permissions, and the tooling that takes a change from somebody’s laptop into daily use.

If you have an ERP export, a reporting database and a few scheduled scripts, you have a platform already. It may simply have no owner. The symptoms are familiar:

- Important jobs run on a server nobody dares to restart.
- Fixes are made directly in the live system, because there is nowhere else to make them.
- A feed stops on Friday and finance finds out on Wednesday.
- A supplier hosts the system, and getting your own records out means raising a ticket.
- The cloud bill goes up and no one can say which part of it is useful.

## Running in your own cloud account

A common way to buy a data system is to send your data to the company that sells it. They hold the account, the database and the backups. You hold a login.

We do it the other way round. The system is deployed into a cloud account that belongs to your company. In practice, that divides things as follows.

**What you hold.** The account itself, the records in it, the bill from the cloud provider, and the final say over who gets in. Your own administrators can look at what is running without going through us.

**What we hold.** The access you grant us, limited to the parts we need in order to build and operate the system. We also hold the working knowledge: how it is put together, how changes are released, and why the odd-looking parts are odd. Who owns the software is a separate question, and the contract answers it.

**What happens to access.** It is given to named people and roles, so you can see who has it. It can be narrowed when the work moves from building to running, and you can withdraw it. When a contract ends, our access is removed and your records are where they were, because they were in your account to begin with.

This arrangement asks something of you in return. Somebody on your side has to own the account, approve access and read the bill. We can help set that up, but the ownership should sit with you.

## What we mean by cloud-native

The term is used loosely. We mean that the system is designed for rented infrastructure from the start, instead of being lifted out of a server room with its habits intact.

Storage and computing are kept apart, so a heavy month-end calculation can borrow more machines for an hour and give them back. The parts are small enough to replace one at a time. The setup is written as code, which means an environment can be rebuilt from a file and does not depend on somebody’s memory of which boxes they ticked.

None of this makes a system cheap by itself. A careless design on rented machines can run up a bill faster than an old server ever could, so we treat cost as part of the design. Some things also belong close to the work. A machine on a factory floor with a poor connection should not wait on a distant data center to decide whether to stop.

## How a change gets out

CI/CD stands for continuous integration and continuous delivery. Changes are kept in version control, tested automatically when they are submitted, and released along a scripted path that does not rely on someone copying files by hand.

We treat it as ordinary working practice, much as an accountant treats double entry. Take a correction to the way margin is calculated. It is written as a proposed change, run against cases where the right answer is known, and reviewed. It is tried somewhere harmless before it goes live. The earlier version is kept, so there is something to go back to.

Testing only checks what somebody thought to check, and mistakes still get through. The benefit is that you can see what changed and when, which shortens the search. How much of this machinery a system needs depends on what it does. A weekly report for six people can live with less ceremony than the tool that sets your prices.

## Who is watching it

Software does the dull part. It can check whether a job ran, whether about as many rows arrived as usual, whether the totals agree with the source, and whether spending is climbing. Those checks are cheap to write and easy to write too many of.

People do the rest. An alert is only useful if it reaches somebody who knows the system and can tell a late file from a lost one. Deciding which events deserve to interrupt that person is a design job, and we do it with the people who depend on the result.

The hours covered, the way problems are reported and what happens next are agreed with each client and written into the contract. They differ too much from one system to another for this page to state them.

## The services under this heading

[MLOps](/solutions/platform-operations/mlops) is for predictive models. It covers the route from a data scientist’s notebook into daily use, and the less popular subject of what to do when a model has stopped earning its place.

[LLMOps](/solutions/platform-operations/llmops) is for systems built on language models, which fail in a different way: fluently. The work is in testing answers, tracing where they came from, and controlling what the model may read and spend.

[Managed analytics services](/solutions/platform-operations/managed-operations) cover the working relationship once things are live, including how you ask for a change, what you are shown, and how it ends.

If the platform you have is the source of the trouble, the first step may be [modernizing it](/solutions/data-engineering/platform-modernization), since careful operation of a failing system mostly produces careful records of its failures.

## How the work runs

These services are rarely bought alone. They come with something to run, such as a forecasting model or a new operational system, and the platform is built to the size of that first thing. We advise against building a large one in advance and waiting for uses to appear.

The pilot lasts a few months and runs in your account, so questions about access and cost come up while the system is still small. Deployment extends what the pilot proved and leaves out what it did not. After that, the team that built it operates it for the contract, which can be one year or more than five. Most of the work is remote, and we come on site when it calls for that.

## Who it is for

Mostly mid-sized companies that depend on their data and do not employ a platform team. A manufacturer may have a capable IT department that looks after networks and laptops, with nobody whose job is the pipeline behind the production report. A distributor may have one very good analyst who has become the platform by accident.

If you already have engineers who run this well, keep them on it. If a packaged product covers your reporting and you are content for its maker to host your data, that will be simpler than what we do. And if nobody on your side can take ownership of a cloud account, settle that first, because the rest of the arrangement depends on it.

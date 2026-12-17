---
name: "Analytics & AI"
title: "Advanced analytics and AI services"
seoTitle: "Advanced Analytics and AI Services | Kaaldarshi"
description: "Advanced analytics and AI services: prediction, forecasting, machine learning and reporting tied to the decisions your teams make."
primaryQuery: "advanced analytics and ai services"
order: 3
summary: "Forecasts, models and reporting that answer a decision someone has to make this week."
---

“We should be doing something with AI” is a common way for a project to start and a poor way to choose one. A more useful beginning is a question somebody in the company already asks and cannot answer well. How much should we order? Which of these invoices will be paid late? Why did margin fall in the north? Different questions need different methods, and some need very little technology at all.

Our advanced analytics and AI services are organized around that choice. There are four of them, and this page is mostly about telling them apart.

## What we mean by analytics and AI

Analytics is using recorded facts to answer a question. At the simple end it counts and compares: sales by branch, cost by job. “Advanced” is the usual label for the step beyond that, where the answer is an estimate about something not yet known, drawn from patterns in the history.

AI is a looser word. In a business setting it generally refers to machine learning, where a program learns a task from examples, and to language models, which are machine learning applied to text on a very large scale. They are useful tools with known habits. They tend to give an answer whether or not they have good grounds for one. They reflect whatever they were trained on. A language model can write a fluent paragraph that is wrong.

Those habits can be managed if the job is chosen with them in mind. Reading a delivery note and filling in a form, with a person checking the doubtful ones, is a sensible use. Setting credit limits unsupervised is a bad one.

## Why analytics projects disappoint

The modeling is seldom the only weak point. Look around it.

- **Nobody was waiting for the answer.** The work began with a dataset or a technique, and produced a finding that belonged to no one’s job.
- **The answer arrived in the wrong place.** It sits in a separate tool, and the person who needed it was on the phone with a customer, looking at a different screen.
- **The inputs do not agree.** Two systems count customers differently, so the result is argued over and then ignored.
- **The demonstration became the product.** It ran once, on a tidy extract, and there was never a plan for the second month.

All four can be spotted before any modeling starts, and we look for them first.

## Which service answers which question

### “What happened, and where?”

This is [business intelligence](/solutions/analytics-ai/business-intelligence). It gives a company one set of reports on one shared set of definitions, so sales and finance can discuss a result without first disputing the figure. If people do not yet trust basic numbers such as revenue or stock, begin here. The other three services draw on the same records, and a forecast built on disputed sales will be disputed too.

### “How much will we need, and when?”

This is [demand forecasting](/solutions/analytics-ai/demand-forecasting). It deals in quantities over time: units per week, calls per hour, beds per season. It suits a buyer, a workforce planner or anyone who has to commit to stock, people or space ahead of knowing. The output is a range they can plan with and overrule.

### “Which of these is likely to go wrong?”

This is [predictive analytics](/solutions/analytics-ai/predictive-analytics). It looks at individual cases, such as one order, one customer or one machine, and estimates the chance of a particular outcome. It helps when there are more cases than anyone has time to look at, and attention has to go somewhere first. Forecasting would tell a utility how many repair calls to expect in January. Predictive analytics would suggest which pumps to inspect in December.

### “Could a machine do this bit of judgment?”

This is [machine learning](/solutions/analytics-ai/machine-learning) in its own right: a custom model that reads, sorts, matches or recognizes things, at a volume that wears people out. The result is a task done, with the uncertain cases passed to a person. Forecasts and predictions may use machine learning too. We treat this as a separate service because the work is different, with much more of it spent on collecting and labeling examples.

### When it is none of these

Some questions belong elsewhere. “Tell me the moment something looks odd” is [anomaly detection](/solutions/operational-intelligence/anomaly-detection). “Are we on target this week?” is a [KPI system](/solutions/operational-intelligence/kpi-systems). “Why does it take four days to find out?” is most likely a [data engineering](/solutions/data-engineering) problem, and a model would only make the delay more elaborate.

## A worked example

Imagine a distributor of building supplies that keeps running out of some lines while others gather dust. Someone proposes an AI project.

The first question is whether anyone can see which lines, at which depots, and since when. If not, a single report on stockouts and slow stock comes before anything else. Suppose it shows that most of the trouble is in seasonal products. That is a forecasting problem. Suppose it shows instead that the shortages follow late deliveries from suppliers. Then better sales forecasts will not help much, and an estimate of which purchase orders will slip would. If it turns out that half the “shortages” are the same product listed under two codes, the useful model is one that matches duplicate items.

The complaint is the same in every case and the remedy is different. We would want to know which one applies before quoting for any of them.

## How the work runs

We begin with a question and a person who owns it. Then we look at whether the records can support an answer. Sometimes they cannot yet, and the first job is to start recording the right thing.

A pilot takes on that one question over a few months, on your own data. The aim is to have something in use by the people it was made for, and a plain view of whether it was worth doing. If it was not, stop there.

What goes forward is deployed in your own cloud account. We write nearly all of it ourselves, and it connects to the systems your staff already use, so an estimate appears on the order screen and a report opens where people look for reports. The team that built it then operates it for the length of the contract, which may be one year or more than five. Models do need that attention. They are trained on a past that keeps getting older, and the work of keeping them current is covered under [MLOps](/solutions/platform-operations/mlops) and, for language models, [LLMOps](/solutions/platform-operations/llmops).

Support, response times and ownership are agreed with each client and set down in the contract.

## Who this is for

Mid-sized companies, mostly, with a few years of records and a decision they make over and over. A wholesaler placing hundreds of purchase orders a week. A field service firm scheduling engineers. A finance team that closes the books by hand and has no time left to read them.

You do not need a data science department, and you do not need perfect data. You do need someone who wants the answer enough to change what they do when it arrives.

It is too early if your main systems are about to be replaced, since the history will change shape underneath the work. It is also too early if nobody can name the decision. A [data audit](/solutions/strategy/data-audit) is a better first step in both cases. It will show what your records can support, and it may show that a good report is all you need for now.

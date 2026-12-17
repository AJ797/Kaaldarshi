---
name: "LLMOps"
title: "LLMOps services"
seoTitle: "LLMOps Services | Kaaldarshi"
description: "LLMOps services: evaluation, tracing, access and cost control for systems built on large language models and used in real work."
primaryQuery: "llmops services"
supportingQueries: ["LLM deployment and monitoring", "LLM evaluation"]
pillar: platform-operations
order: 2
summary: "Evaluation, tracing and cost control for language models used in real work."
related: [mlops, custom-software, managed-operations]
industries: []
faqs:
  - q: "Will our data be used to train somebody else’s model?"
    a: "That depends on where the model runs and on what terms, so we settle it with you before any private records are involved. One option to consider is a model that runs inside your own cloud account. Whatever is decided goes into the contract."
  - q: "Can you stop it from making things up?"
    a: "Nobody can remove that risk entirely. The practical measures are to have it answer from your records, show the source, allow it to say it does not know, and test it on cases where it should. If even an occasional mistake is unacceptable, a person should check the output, or the task should not use a language model."
  - q: "Do we need all this for an internal assistant with a few users?"
    a: "A lighter version will do. A modest evaluation set, traces and a spending limit are a sensible start. The access rules are the part we would not trim, because a small tool can still read the wrong folder."
  - q: "Are we tied to one model once it is built?"
    a: "We design so that the model can be changed. A swap still takes work, since prompts that suit one model often need rewriting for another. Your evaluation set tells you whether the new one is better at your task."
---

A language model that has misread your question answers it in the same even tone as one that has understood. There is no error message, and in real work most people are reading quickly. Our LLMOps services deal with that problem: how to find out when the answers are wrong, why they were wrong, and what each one cost to produce.

## What LLMOps is

LLMOps is the practice of running systems built on large language models. It covers testing them, recording what they did, releasing changes to them, and controlling what they can read and spend.

It is related to [MLOps](/solutions/platform-operations/mlops), with some awkward differences. You probably did not train the model. The same question can come back worded differently each time. And the output is prose, which is much harder to mark than a number.

## Evaluation comes first

LLM evaluation starts with a set of real examples and the answers your own staff agree are right. For a system that reads supplier invoices, that means actual invoices, including the scanned ones with a coffee ring over the total. For an assistant that answers service questions, it means questions people have asked, and some that your records cannot answer, where the right response is to say so.

Some of the marking can be automatic. An invoice total is either correct or it is not. Judging whether a summary left out something important takes a person, or a second model whose marking has been checked against a person’s.

Building the set is tedious, and it can turn up something useful early: two experienced people who disagree about the right answer. That is worth settling before any software is involved.

## What gets built

- **The evaluation set**, and the means to run it whenever something changes
- **Tracing**, so that a given answer can be followed back through the question, the records fetched, the instructions in force and the model version used
- **Retrieval** over your own documents and data, with the source shown beside the answer
- **Access rules** that follow the permissions you already have
- **Cost records** by task and by team
- **Review screens** for the people who check the output
- **A fallback** for when the model is unavailable, or the question is outside what it should attempt

## A reworded prompt is a release

Somebody adds one sentence to the instructions so that invoices from a certain supplier are read correctly. It works, and it also changes how credit notes are read, which nobody notices until the end of the month.

For this reason we handle prompts as we handle code. They are kept in version control, a change is run against the evaluation set, and the result is compared with the version in use before anyone decides to release it. The old version is kept.

A change of model gets the same treatment. If the model is hosted by somebody else, that change may come on their schedule, which is a good reason to own your evaluation set. It lets you judge a new model on your work instead of on its announcement.

## Which records it may read

An assistant should see what the person asking is allowed to see. If the payroll folder is closed to a dispatcher, it should be closed to the dispatcher’s assistant. We enforce that at the point where records are fetched. A line in the prompt asking the model to be discreet is a request, and it can be talked out of it.

Documents can also carry instructions of their own. An incoming email that tells the assistant to forward a file should be treated as something to read, so the actions a model can take are kept few and narrow.

Where the model runs, and whether any text leaves your environment to reach it, is decided with you before private records are involved. Traces contain private text as well, so they need the same care and an agreed date for deletion.

## What it costs

Most models are priced by the amount of text they read and write. A long document sent in full, with a long conversation behind it, gets expensive in a way that is invisible on the screen.

We measure cost by task, because “what does it cost to read one invoice” can be compared with something. The remedies are mostly plain. Send less text, use a smaller model for the easy steps, and write ordinary code for anything ordinary code can do. Spending limits and alerts sit on top of that.

## Where a person decides

Drafting a reply that a colleague will read and send is one kind of task. Changing a customer’s credit limit is another. We place human review according to what a mistake would do, and show the reviewer the source next to the answer. An approve button with no evidence beside it teaches people to press the button.

Corrections are worth keeping. They are the best source of new examples for the evaluation set.

## When a language model is the wrong part

- The answer must be calculated, such as tax, a price or a payment. Use code.
- The answer is already in a database. Use a query, or a [report](/solutions/analytics-ai/business-intelligence).
- The question is how many you will sell next month. That is [forecasting](/solutions/analytics-ai/demand-forecasting), and it needs a different kind of model.
- Nobody can describe what a good answer looks like, so nobody could test one.
- A wrong answer would do serious harm and there will be no one checking.

Often the best design gives the language model one small job. It reads the messy form and fills in the fields, and conventional software takes over from there.

## How an engagement runs

The pilot takes one task and one team. The evaluation set is written before the assistant is, and the two are then worked on together for a few months with the people who will use the result. The pilot may show that the task is a poor fit, and that is a legitimate way for it to end.

If it goes further, the system is deployed in your own cloud account, frequently as part of a piece of [custom software](/solutions/business-systems/custom-software) your staff already have open. LLM deployment and monitoring then become part of operating it for the contract term: reading traces, adding hard cases to the evaluation set, and testing proposed changes. What is reviewed, by whom and how it is reported to you are set out in the contract.

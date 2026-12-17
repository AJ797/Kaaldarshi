---
name: "Machine learning"
title: "Machine learning development services"
seoTitle: "Machine Learning Development Services | Kaaldarshi"
description: "Machine learning development services: custom models for problems rules cannot cover, tested against simpler methods before they go live."
primaryQuery: "machine learning development services"
supportingQueries: ["custom ML models", "ML consulting"]
pillar: analytics-ai
order: 3
summary: "Custom models for problems that rules cannot cover, tested against the simplest thing that works."
related: [mlops, predictive-analytics, data-pipelines]
industries: []
faqs:
  - q: "How many labeled examples do we need?"
    a: "For sorting items into a few clear categories, some hundreds of each can be enough to find out whether it will work. Subtle or rare categories need more. Adapting a model that already understands text or images lowers the number. We label a small sample first and see how quickly results improve."
  - q: "Who owns the trained model?"
    a: "That is settled in the contract before work starts, along with the labeled examples and any limits on how either may be used. The data itself is yours and lives in your own cloud account."
  - q: "Can you take over a model somebody else built?"
    a: "Often. We need the training data or a way to rebuild it, and a test we both accept. If neither exists, starting again with a baseline is usually quicker than guessing at what the old model learned."
  - q: "Do we need data scientists on staff?"
    a: "No. We need regular time from the people who know the right answers, and one person who owns the process the model supports. We build it and run it."
  - q: "What happens when the model gets one wrong?"
    a: "The design assumes it will. Low-confidence cases go to a person, corrections are recorded, and the process around the model has a way to undo a bad answer. If a mistake could not be undone, the model should only advise."
---

There is usually a set of rules first. If the description contains “valve,” file it under fittings. If the supplier is on this list, skip the check. The rules work, then someone adds an exception, then an exception to that, and after a few years there are six hundred of them and nobody dares delete one. Meanwhile an experienced clerk glances at the same item and gets it right, and cannot tell you how.

That gap is what machine learning is for. Our machine learning development services build models for tasks people can do by judgment and nobody can write down as instructions.

## What a custom model does

A conventional program follows rules a person wrote. A machine learning model works out its own from examples: thousands of past items, each with the right answer attached. Given a new item, it returns its best answer and a measure of confidence.

“Custom” means it is trained on your examples, for your categories. That matters when the knowledge is local. A general model knows what a gasket is. It does not know that your company files two kinds of gasket under different buyers for reasons that go back to a merger.

## Jobs it can do

- Match a customer’s free-text order line to the right item in your catalog
- Read fields from supplier invoices that arrive in two hundred layouts
- Sort service requests by skill, so the right engineer is sent the first time
- Spot surface defects in photographs from a production line
- Tell a failing meter from a customer who has gone on vacation

Each has a narrow input, a clear output and a person who can say whether the answer was right. If nobody can say that, there is nothing to learn from and no way to test the result.

## The simplest thing gets the first try

We build a baseline before a model. It may be a lookup table, a dozen good rules, or a basic statistical method that trains in seconds. It is quick to make, and it sets the mark that anything more complicated has to clear.

Sometimes the baseline is good enough, and the project ends there with something cheap to run and easy to explain. If a more complex model wins by a little, we show you the margin next to what it adds: more computing, slower answers, and behavior that is harder to account for. You may reasonably choose the simpler one.

Custom ML models come in many sizes. We may train a small one from scratch or adapt a larger one that already understands language or images. The test is the same in either case, on your examples, with the results in front of you.

## What the data has to look like

Volume gets the attention. Three other things often decide more.

**Labels you can trust.** The model copies the answers it is given. If two of your experts would file the same item differently one time in five, that disagreement limits how well any model can score. We measure it early by having two people label the same sample.

**Examples of the hard cases.** A photo archive with nine thousand good parts and eleven cracked ones teaches mostly what good looks like. Rare cases may need to be collected on purpose, which takes time that belongs in the plan.

**The same conditions as real use.** Training photographs taken in an office will not prepare a model for a dusty line at night. The test set has to come from where the model will work.

Where records exist but arrive late or broken, [data pipelines](/solutions/data-engineering/data-pipelines) are the first job.

## What we deliver

You get the trained model and the service that runs it, inside your own cloud account. With it come the labeled examples, a fixed test set, and a written account of where the model is weak. There is a review screen for cases it is unsure of, so a person decides those and their answers become training data. Your existing software calls the model directly, and staff do not need another place to log in.

## From pilot to everyday use

The pilot addresses one task over a few months. We agree the test before we start: which examples, scored how, and what result would be worth having. Labeling comes next, with your experts, followed by the baseline and then the candidates. The model first makes suggestions that a person confirms. How much it may do alone is your decision, made category by category as the evidence comes in.

Launch is where a different kind of work begins. Suppliers change their forms, new products appear, a camera is moved, and a model that has not changed at all starts making more mistakes. Each version is kept, live results are compared with the test results, and a replacement has to pass the same test before it takes over. We run this as part of operating the system for the length of the contract. The page on [MLOps](/solutions/platform-operations/mlops) describes how.

## When to leave it alone

Do not use machine learning where the rule is known. Tax, contract prices and credit limits should be calculated, and the calculation should be readable.

Be careful where a decision must be justified to the person it affects, such as hiring or lending. A model may help gather the facts there, and a person should decide. Avoid it too when the task comes up a few times a week. The clerk is cheaper.

If you need a likelihood attached to a business decision, such as which accounts may not pay, our [predictive analytics](/solutions/analytics-ai/predictive-analytics) page deals with that case.

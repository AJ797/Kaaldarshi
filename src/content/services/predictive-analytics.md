---
name: "Predictive analytics"
title: "Predictive analytics services"
seoTitle: "Predictive Analytics Services | Kaaldarshi"
description: "Predictive analytics services: models that estimate what is likely to happen next, state how sure they are, and fit the decision being made."
primaryQuery: "predictive analytics services"
supportingQueries: ["predictive modeling services", "predictive analytics consulting"]
pillar: analytics-ai
order: 1
summary: "Models that estimate what is likely next, with the uncertainty stated and the decision in mind."
related: [demand-forecasting, machine-learning, data-modeling]
industries: [logistics]
faqs:
  - q: "How much history do we need?"
    a: "It depends on how often the outcome happens more than on how many years you have. Ten years of records with a dozen failures in them give a model very little to learn from, while one busy year of late payments may be plenty. We check this before proposing a model."
  - q: "How accurate will it be?"
    a: "Nobody can say before looking at your data, and we would be wary of anyone who does. The pilot measures it on records the model has not seen, and compares the result with how the decision is made today."
  - q: "Can we see why the model gave a particular score?"
    a: "Usually, yes. We show the factors that moved an estimate up or down, so the person using it can spot one that rests on a bad record. Those factors explain the model’s reasoning. They are not proof of what caused the outcome."
  - q: "Do we have to act on every prediction?"
    a: "No. The person who owns the decision keeps it. We ask that they record when they went another way, because those cases show what the model is missing."
---

A list of at-risk customers arrives on Monday. It has four hundred names on it, sorted by a score nobody can explain, and the account team has time to call twenty. By Wednesday the list is closed and everyone is back to calling the customers they were worried about anyway. The model may have been perfectly good. It was built without asking who would use it, for what, and how many calls they could make.

Our predictive analytics services start with that person and that decision. The modeling comes second.

## What a prediction is

Predictive analytics uses past records to estimate something you cannot know yet about a particular case: whether this order will ship late, whether this invoice will be paid on time, how long this repair will take. The answer is an estimate, and it should come with the uncertainty around it and the date it was made. A good estimate on Monday can be a poor one by Friday.

It says what is likely. It does not say why. A model may learn that customers who phone support twice in a month tend to leave, and discouraging the phone calls would not keep them. If you want to know what would change the outcome, that takes a trial or a separate piece of analysis, and we will tell you when your question is of that kind.

## Start from the decision

Before any predictive modeling, we write one sentence with you. It names who decides, what they can do, when they have to do it, and what they know at that moment. For a credit controller it might read: each morning, choose which thirty open invoices to chase by phone.

That sentence settles most of the design. It tells us to score invoices rather than customers, to refresh overnight, and to rank well at the top of the list, since nobody will reach the bottom. It also rules out any information that arrives after the decision is made. Models that accidentally use such information look excellent in testing and fail on the first day.

## What “70 percent likely” should mean

If a model gives a hundred orders a 70 percent chance of arriving on time, about seventy of them should. When the stated chances match what happens, the model is called calibrated. You can check it with a pencil: group past predictions by the chance they stated, count the outcomes, and compare.

This matters because people plan with the number. If “70 percent” comes true half the time, a planner who trusts it will be let down in a way that is hard to notice and expensive to correct.

Calibration alone is not enough. A model that gives every order the same average chance is calibrated and useless. It also has to separate the risky cases from the safe ones. We report both in plain terms, along with the kinds of case where the model does badly.

## Two ways to be wrong

Every prediction you act on can fail in two directions. You check an order that would have been fine, or you leave alone one that goes wrong. These rarely cost the same, and a single accuracy figure hides the difference.

Take an illustration with invented numbers. Checking an order by hand costs $40, and the check fixes the problem if there is one. A late order costs $800. Checking pays for itself once the chance of lateness passes 5 percent, so an order that will very probably be fine is still worth a look. Change the costs and the right cut-off moves with them.

We work those costs out with the people who bear them. A healthcare supplier will put a very different price on a missed delivery than a furniture retailer does, and the same model should then be used differently.

## What gets built

- **The decision sentence and the cost of each mistake**, written down and agreed
- **A training history** that records what was known at the time, kept separate from what was learned later
- **The model**, tested on a period it has never seen
- **A calibration report** your team can read without a statistician
- **Delivery into the place where the work happens**, such as a column in the order screen or a ranked call list in the [CRM](/solutions/business-systems/custom-crm-development)
- **A record of each prediction, what was done about it, and what happened**

The last item is the one people leave out. Once you act on predictions, you change the outcomes. A customer who was flagged, called and kept looks like a false alarm in the data. Without a note of the call, the next version of the model learns the wrong lesson.

## How an engagement runs

The pilot takes one decision and lasts a few months. First we run the model against past records and show you where it would have helped and where it would have misled. Then it runs quietly alongside the current way of working. Only after that does anyone act on it.

If the signal is not in the data, the pilot should show it, and you will have learned that from a small project. If it is there, we deploy in your own cloud account and keep operating the model for the length of the contract, rechecking its calibration as the business changes.

## Where it fits

It suits decisions made often, by people with limited time, where the result is recorded and arrives soon enough to learn from. A finance team choosing which accounts to chase. A field service firm judging which jobs will overrun. A distributor deciding which orders need a second look.

It suits one-off decisions badly. There is no useful history for whether to buy a competitor. It is also the wrong tool if nothing would be done differently whatever the model said, or if the outcome was never written down. If the question is how much of something you will need next month, look at [demand forecasting](/solutions/analytics-ai/demand-forecasting). If past records are scattered or contradictory, [data modeling](/solutions/data-engineering/data-modeling) comes first.

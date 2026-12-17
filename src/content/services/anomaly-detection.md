---
name: "Anomaly detection"
title: "Anomaly detection services"
seoTitle: "Anomaly Detection Services | Kaaldarshi"
description: "Anomaly detection services that raise the unusual order, reading or payment early, and are tuned so people keep trusting the alerts."
primaryQuery: "anomaly detection services"
supportingQueries: ["exception alerting", "operational anomaly detection"]
pillar: operational-intelligence
order: 3
summary: "Finding the unusual order, reading or payment early, without burying people in false alarms."
related: [real-time-monitoring, machine-learning, supply-chain-risk]
industries: [logistics]
faqs:
  - q: "Do we need examples of past failures?"
    a: "They help a great deal, mainly for testing. The system can learn usual behavior without them, but a list of known incidents is the best way to judge whether its alerts are worth having."
  - q: "How much history do we need?"
    a: "It depends on the rhythm of the thing being watched. A few weeks may be enough for a reading taken every minute. Anything with a yearly season is better with two years or more, because one year shows each season only once."
  - q: "Can it detect fraud?"
    a: "It can point to payments, refunds or account changes that do not fit the usual pattern, and a person then decides. It works alongside approvals and separation of duties, and does not replace them."
  - q: "Can we adjust the alerts ourselves?"
    a: "Yes. Recipients, quiet periods and sensitivity can be changed by people you nominate, and each change is recorded. We look at the effect together, so a check turned down on a bad day is not forgotten."
---

Plenty of companies have a mail folder where the alerts go. A rule puts them there, unread. Each one was set up for a good reason by somebody who wanted to be told, and then there were two hundred a week.

Our anomaly detection services are designed with that folder in mind. Finding unusual things in data is fairly easy. Choosing them so well that a busy person still opens the message six months later is the hard part.

## What it is

Anomaly detection compares what is happening with what would normally be happening, and raises the difference. The unusual thing might be an order ten times a customer’s usual size, a compressor drawing a little more current each week, a supplier whose bank details changed the day before a large invoice, or a store that has sold no milk since nine o’clock.

The last example is the sort that simple limits miss. No reading went too high. Something that should have happened did not.

## Deciding what normal means

A fixed limit says a freezer should stay below a certain temperature. That is simple, and where it works you should use it. Most business data needs a narrower question: normal for which item, at which site, at what time?

Seasonality does much of the damage here. Orders may be heavy on Monday and thin on Friday. Payments bunch at month end. Energy use jumps in the first cold week. Some holidays move from year to year, and a system that does not know this can raise an alarm about every store at once. Promotions, stocktakes and planned shutdowns look like faults to anything that has not been told about them. So we tell it, by connecting the calendars where those events are kept.

Two other problems need a person. If a meter has been faulty for as long as you have had records, the fault is part of the definition of normal. And normal moves: a new customer or a new product line changes the pattern for good, and the system has to accept that without also accepting a slow leak.

## What a false alarm costs

Here is an illustration, with invented figures. A check runs on 10,000 payments a day and is wrong about one in a hundred of the good ones. That sounds accurate. It is also about a hundred false alerts a day. If two payments really are bad, the person reviewing the pile will open some fifty alerts for each one that matters, and will probably stop before the end.

Where to set the threshold is a choice about cost, and it belongs to you. A missed failure on a vaccine fridge is far worse than an unnecessary phone call, so you accept more calls. A slightly odd stationery order can wait for a weekly list. We set the sensitivity of each check on those terms, with the people who carry the consequences, and we write the reasoning down.

## Who gets the message

Exception alerting can fail at delivery as easily as at detection. Before a check goes live it needs a named recipient who can do something about it and has time left to do it. If there is nobody, the check is not ready.

The message should say what is unusual, what was expected, when it began, and what else changed around then. One broken gateway that silences thirty sensors should produce one alert. A problem that nobody picks up should move to the next person. And every alert should take a quick reply: real, expected, or no use to me. Those replies are how the system gets better, and a run of the third kind is a reason to change the check or switch it off.

## What we build

- **Checks on the data you choose**, from simple rules to learned patterns, using the plainest method that does the job
- **Calendars and known events**, so planned work stays quiet
- **Routing and grouping** by site, shift and severity, through the channels people already use
- **A review screen** with the evidence for each alert and a place to answer it
- **A record of performance**: what was raised, what was real, what was missed and found another way

Where simple methods run out, we use [machine learning](/solutions/analytics-ai/machine-learning), and the alert still has to explain itself in plain terms.

## How an engagement runs

We ask for a list of things that went wrong in the past year or two and roughly when. Then we run candidate checks over your history and see which of those events they would have caught, how early, and how much noise would have come with them. You can judge that list before anybody has been interrupted.

Next the checks run silently on live data. After that they go to a small group, with the volume kept deliberately low. The pilot covers one kind of problem in one area and takes a few months, partly because a check should live through a few month ends before anyone believes it.

Once deployed in your own cloud account, it needs looking after. We operate it for the length of the contract, reviewing the replies, retiring checks that have gone stale and adjusting the rest as the business shifts.

## Where it fits

Operational anomaly detection is worth having when there is more data than people to read it and a late discovery is expensive. A manufacturer with hundreds of motors is one case. Others are a finance team paying thousands of invoices, a utility looking for losses between meters, and a [logistics](/industries/logistics) operator with pallets that stop moving.

It is a poor choice when a fixed limit would do, when there is too little history to say what usual looks like, or when the real trouble is that known problems go unfixed. It should never stand in for a safety system or a regulated control. If nobody yet has a current view of the operation, begin with [real-time monitoring](/solutions/operational-intelligence/real-time-monitoring), since an alert needs somewhere to send people.

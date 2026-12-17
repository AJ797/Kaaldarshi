---
name: "Supply chain risk"
title: "Supply chain risk monitoring"
seoTitle: "Supply Chain Risk Monitoring | Kaaldarshi"
description: "Supply chain risk monitoring that sets your shipments and suppliers beside a live model of the routes, ports and events they depend on."
primaryQuery: "supply chain risk monitoring"
supportingQueries: ["supply chain disruption monitoring", "shipping route risk"]
pillar: operational-intelligence
order: 4
summary: "Your own operational data beside a live view of the routes, ports and suppliers it depends on."
related: [anomaly-detection, demand-forecasting, real-time-monitoring]
industries: [logistics]
faqs:
  - q: "Can we use Udant without a project?"
    a: "Udant is in closed access, and you can ask for access on its own page. This service is separate: it uses Udant inside a system built around your own shipments and suppliers."
  - q: "How is this different from a news alert service?"
    a: "A news alert tells you that a port has closed and leaves you to work out whether you care. This starts from your open orders, so an event that touches none of them can stay quiet."
  - q: "Does it track our containers?"
    a: "It uses the positions and dates your forwarders or carriers supply, where they supply them. If all you want is a dot on a map, your forwarder may already offer that."
  - q: "Our supplier data is poor. Is it too early?"
    a: "Probably not. We start with a single product family, where the gaps can be filled by asking. If even that cannot be done, we will say so before you spend more."
  - q: "Will it tell us what to do?"
    a: "It sets out the options your records support, with their costs and dates where known. Which customer to disappoint, and which supplier to lean on, remains your decision."
---

A canal closes on a Tuesday. By Wednesday morning everyone in the company has read about it, and nobody can say which purchase orders are affected. The news was free. The answer takes a buyer, a forwarder and two spreadsheets most of a week.

Our supply chain risk monitoring is built to shorten that week. It connects what is happening outside to the orders you have open, and gives you the list.

## Two models, side by side

The first model is yours. It holds your shipments, purchase orders, suppliers and their sites, the routes goods take, the stock you are holding, and the customer orders waiting on it. A company may well have all of this already, spread across a purchasing system, forwarders’ emails and somebody’s memory.

The second is ours. Kaaldarshi builds and runs [Udant](/udant), an intelligence platform that keeps a live, structured model of corridors, chokepoints, institutions and events, and of how they connect. It treats energy, regulation, capital and security as one system, and its answers come with the evidence behind them.

This service joins the two. Each shipment is matched to the corridors and chokepoints on its way, and each supplier to the places and institutions it depends on. A change in Udant’s model can then be followed to the part of your business that rests on it. For background on why a few narrow passages matter so much, read our guide to [shipping chokepoints](/insights/shipping-chokepoints).

## From an event to a list

Here is how that works for an invented company, a pump manufacturer that buys castings overseas and ships them through a strait.

1. **The event.** Passage through the strait is restricted. Udant holds the event against that corridor, with its sources.
2. **The shipments.** The system finds every open shipment with a recorded leg through the strait: four at sea and two not yet loaded.
3. **The parts.** Those shipments carry three types of casting. Two are well stocked. The third runs out in nineteen days.
4. **The orders.** That casting goes into eleven customer orders, two of which have penalty clauses.
5. **The options.** The two shipments not yet loaded could be routed another way. A part quantity could come by air. A second supplier is approved for the casting, at a higher price. The customers with penalty clauses could be told today.

Each option is shown with the cost and time your own records can support, and gaps are marked as gaps. A person chooses. The gain is that the meeting starts at step five.

It works in the other direction as well. Before anything happens, you can ask what depends on a given port or passage. Two suppliers in different countries may turn out to share one, which is worth knowing while there is time to do something about it.

## What it will not do

It does not predict political decisions. It cannot tell you whether a government will close a border or impose a tariff next month, and you should be careful with anybody who says they can. You can put the question another way and ask what a closure would do to your orders if it came. That has a useful answer.

It can only follow links that are recorded. If a supplier will not say where its own materials come from, the exposure behind that supplier stays unknown, and we show it as unknown. Shipping route risk also depends on knowing the route, and a forwarder may be vague about it.

Udant is in closed access. There is no public sign-up. It can be used inside a system we build for you, and what that covers is agreed for each engagement. Your own records sit in your cloud account. Which of them, if any, are passed to Udant is settled with you before the pilot starts.

None of this is legal, insurance or sanctions advice.

## What we build

- **A map of dependencies** linking suppliers, sites, routes, parts and customer orders
- **Connections** to your purchasing, stock and order systems, and to forwarder or carrier updates where they are available
- **The link to Udant**, with monitors on the corridors and places your business relies on
- **An exposure view** that turns an event into affected shipments, stock cover, orders and options
- **What-if questions**, so a planner can close a route on paper and see what follows
- **A log** of events, decisions and what came of them, for the next time

## How an engagement runs

The pilot takes one product family or one trade lane. The first weeks are unexciting and need your buyers’ time: which supplier ships from which site, by which route, for which part. We collect it, check it against real shipments and show you where it is thin. We also check how well Udant’s model covers the places you depend on, and tell you where it falls short.

Then we take a past disruption that you remember well and run it through. You can compare the list with what your team pieced together at the time. The rest of the pilot runs on live events, over a few months.

In full deployment the map grows to cover more products and suppliers. Your operational system runs in your own cloud account, and we keep operating it for the length of the contract. Supplier records go stale quickly, so keeping the map current is a standing part of the job.

## Where it fits

Supply chain disruption monitoring suits companies that import parts or goods with long lead times and cannot easily switch source. That could be a manufacturer with single-source components, a healthcare supplier with products that cannot be substituted, a retailer buying a season ahead, or a [logistics](/industries/logistics) operator whose customers will call to ask.

It is more than you need if your suppliers are local, or if you hold enough stock to wait most things out. If your delays mostly start inside your own operation, with late picks or missed readings, [anomaly detection](/solutions/operational-intelligence/anomaly-detection) is the better first purchase. And if disruption mainly reaches you as a swing in orders, look at [demand forecasting](/solutions/analytics-ai/demand-forecasting).

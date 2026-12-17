---
name: "Systems integration"
title: "Data integration services"
seoTitle: "Data Integration Services | Kaaldarshi"
description: "Data integration services that connect the systems you already run, so records agree and nobody retypes an order from one screen to another."
primaryQuery: "data integration services"
supportingQueries: ["system integration services", "API integration for business systems"]
pillar: data-engineering
order: 4
summary: "Connecting the systems you already run, so nobody retypes an order from one screen into another."
related: [data-pipelines, custom-erp-development, real-time-monitoring]
industries: [logistics]
faqs:
  - q: "Do we need to buy an integration product?"
    a: "Usually not. We write the connections ourselves and run them in your cloud account. If you already own a tool that does the job and your team knows it, we will look at using it before replacing it."
  - q: "What if a software supplier refuses access?"
    a: "We read the contract and the documentation first, because there is often a permitted export or an interface nobody has asked about. If there is no legitimate way in, we say so, and you can weigh that when the license comes up for renewal."
  - q: "Can you connect to our customers’ and suppliers’ systems?"
    a: "Yes, in the formats they support. We test with one trading partner before adding others, and we check what they send before it reaches your own records."
  - q: "What happens when one of our applications is upgraded?"
    a: "Tell us before the upgrade if you can, and we will test the connection against the new version. If a change arrives unannounced, the reconciliation and the exceptions screen are there to show it."
---

A customer moves premises and tells their account manager. The CRM has the new address that afternoon. The order system still has the old one, so on Friday the truck goes there. Each system did what it was built to do. Our data integration services are for companies that intend to keep the software they have and need it to agree.

## What integration covers

Systems integration connects the applications a business runs on, so that a change made in one reaches the others that depend on it. An order entered on the web becomes an order in the warehouse. A payment recorded at the bank closes the invoice. A technician’s finished job becomes a line on a bill.

It differs from a reporting pipeline in one important way. A pipeline carries copies in one direction, for people to study later. Integration writes into systems that staff are using at that moment, and a wrong write is a real order for the wrong thing. It needs more caution and a clear rule about who is right.

## Which system owns the record

Before connecting anything, we make a list of the records that exist in more than one place and give each an owner. The owner is the only system where that record may be changed. Everywhere else holds a copy.

For a wholesaler it might read like this:

- **Customer name and delivery address**: owned by the CRM, copied to the order system
- **Credit limit and payment terms**: owned by accounting, shown in the CRM and locked there
- **Stock on hand**: owned by the warehouse system, and read by everyone else
- **Price**: owned by the order system, including the customer’s negotiated terms

Notice that the customer is split. One department knows where they are, another knows whether they pay, and ownership has to follow that line field by field. Where ownership is left vague, two systems will overwrite each other in turn, and the record will hold whichever value was saved last.

This list is usually the hardest part to agree and the cheapest to write down.

## The system that only exports a file at night

Modern applications offer an API, a defined way for other software to read and write their records. API integration for business systems is fairly predictable work when both sides have one.

Then there is the older application that has none. It writes a file to a folder at 2 a.m., and that is all it will ever do. It may also be the system the factory depends on, so it stays.

A nightly file can be a decent source if its habits are respected. We wait until it has finished being written before reading it. If it lists everything, we compare it with the previous night’s to find what changed, and treat a record that has vanished as a question, since it could be a deletion or a truncated file. We keep every file, so any day can be replayed.

What a file cannot do is tell you about this morning. Other screens that show its data should say it is from last night. If that is too old for the decision being made, we look for another way in, such as reading the application’s database directly. Where that is unsafe or the license forbids it, we will tell you that the delay is the price of keeping the system.

## What we build

- **The ownership list**, approved by the departments that have to live with it
- **Connectors** to each system, by API, database or file
- **Matching rules** that link the same customer or product across systems that number them differently
- **Queues and retries**, so a message waits when the receiving system is down and is not entered twice when it returns
- **An exceptions screen** where rejected records go, with the reason and a person responsible for clearing them
- **A daily reconciliation** that counts both sides and lists what does not match

The last two are what separate a connection that works in a demonstration from one you can leave running.

## How an engagement runs

The pilot connects two systems and one type of record, most often orders or customers. For the first weeks the connection runs in shadow: it works out what it would write, and staff compare that with what they typed. When the two agree and the exceptions make sense, it starts writing for real, and the retyping stops.

Over the following months we add records and systems. Everything runs in your own cloud account, with a small component on your premises if a system cannot be reached from outside. We may work on site for that part. We then operate the connections for the length of the contract, which includes adapting them when one of the applications changes.

## Where it fits, and where it does not

It fits a field service company whose scheduling, parts and billing came from three suppliers. It fits a healthcare distributor taking hospital orders in several formats, and a [logistics operator](/industries/logistics) whose customers each send their own. Live connections are also what make [real-time monitoring](/solutions/operational-intelligence/real-time-monitoring) possible.

It is a poor fit when one of the systems is the real trouble. Joining a bad order system to a good warehouse system spreads the bad orders faster. If you would be connecting five applications to imitate one, compare the cost with a [custom ERP](/solutions/business-systems/custom-erp-development) first. And for a few records a week, retyping is fine. Give someone a checklist and spend the money elsewhere.

---
name: "3PL analytics"
title: "3PL analytics: the metrics that move margin"
seoTitle: "3PL Analytics: The Metrics That Move Margin | Kaaldarshi"
description: "A practical guide to 3PL analytics: which numbers explain margin, how to calculate them from data you already have, and which to ignore at first."
primaryQuery: "3PL analytics"
published: 2026-12-17
relatedServices: [kpi-systems, data-modeling, real-time-monitoring]
---

Picture two customers who bring in almost the same revenue. One of them helps pay for the building and the other barely covers its own costs. The monthly accounts add them together and report a healthy average, and the rate review goes ahead on the strength of it.

The job of 3PL analytics is to pull that average apart. A third-party logistics operator’s margin is explained by a small set of numbers: what it costs to serve each customer, how much labor each activity uses, what the space costs, what errors and waiting cost, and how much finished work never reaches an invoice. You can calculate all of them from records you probably hold already. Start with unbilled work, because it is the quickest to find. Then build labor, space and cost to serve, in that order. Leave most of the dashboard until later.

## The sum underneath

For one customer, over one month:

**Margin = what you billed − (labor + space + materials and other direct costs + exceptions)**

That is contribution before overhead such as management, sales and software. Keep overhead out at first. Spreading it across customers by some formula starts an argument that hides the useful part.

Each metric below fills in one term. If a number cannot be traced to a term in that sum, it can wait.

## The metrics, and how to calculate each

### Revenue leakage in billing

Leakage is work you did, were entitled to charge for, and did not invoice. Relabeling, rush orders, extra pallets, after-hours receiving, storage past the free period. It happens because the floor records the work in one system and billing is typed up from another.

**Calculate it:** list every billable event in the month from the warehouse system, the paper forms and the supervisors’ emails. Price each with the customer’s rate card. Subtract what was invoiced. The difference is leakage, or a disagreement about the contract, and you want to know about both.

**Watch for:** services that are on no rate card. They look like goodwill. Count them anyway, so it is a choice.

### Labor productivity

Units per hour for the whole building is a poor guide, because it rises when a customer sends easy work. Measure by activity: pallets received per hour, lines picked per hour, returns processed per hour.

**Calculate it:** units completed ÷ hours spent on that activity, from scan records or a simple task log. Then work out what a productive hour costs: total paid labor cost ÷ hours recorded against tasks. If people cost $24 an hour with payroll taxes and benefits, and 75 percent of paid time is recorded on tasks, a productive hour costs $32.

**Watch for:** that 75 percent. Breaks, meetings, waiting and unrecorded work all sit in the remainder. Track it as a number in its own right. A pick rate that improves while recorded time falls is usually a recording problem.

### Space use

**Calculate it:** monthly building cost ÷ usable pallet positions gives a cost per position. Multiply by the positions each customer occupies on average. Take that average from daily or weekly counts, since a month-end snapshot misses the peak in the middle.

Report empty positions as a separate line that belongs to the building. If you spread them over the customers who remain, every account looks worse on the day one leaves, although nothing about serving them has changed.

**Watch for:** “usable.” Aisles, staging areas and bays blocked by slow stock are not for sale. Pallet positions also suit pallet storage. Shelving, floor stacks and cold rooms each need their own unit.

### Cost to serve by customer

This is the one the others feed.

**Calculate it:** for each customer, add hours by activity × the cost of a productive hour, positions × the cost per position, materials, freight you absorb, and the cost of exceptions. Compare the total with what was billed.

**Watch for:** the work outside the warehouse. An account that needs three hours of calls a day and a hand-built report every Friday is using someone’s salary. An estimate from the person doing it is good enough for a first version.

**Check it:** the labor cost given to all customers, plus anything you have left unassigned, has to equal payroll. The same goes for space and the rent. If it does not tie to the ledger, finance will be right to ignore it.

### Accuracy

Order accuracy is orders shipped without error ÷ orders shipped. The percentage is for the customer’s scorecard. For margin, use the cost: the number of errors × the average cost of putting one right, including the second pick, the freight, the credit and the time on the phone.

Keep inventory accuracy separate: locations that match the system when counted ÷ locations counted. It explains a lot of the picking errors, and most of the time spent searching.

### On-time performance

**Calculate it:** orders that left by the agreed time ÷ orders due to leave. The definition carries all the difficulty. Agreed with whom, measured at which moment, and what happens to an order that arrived after the cutoff? Write it down per contract, and store the reason for each miss from a short list. Late because the carrier did not come and late because nobody picked it are different problems with different payers.

Its route to margin is through penalties, expedited freight and renewal. Put a cost on the first two.

### Detention

Detention is what a carrier charges when its truck or trailer is held past the free time. For each visit, record arrival, door assignment, departure and the reason for the wait.

**Calculate it:** (time on site − free time) × the agreed rate, summed by customer and by cause. Then compare it with what carriers charged. Without gate times you have no way to dispute an invoice, or to pass the cost to the customer whose paperwork was missing.

## A worked example

These numbers are illustrative. They were made up to show the method, and they describe no real company or benchmark.

A warehouse has a productive labor hour costing $32, as above. The building costs $90,000 a month and has 10,000 usable positions, so each position costs $9. An error costs $30 to fix. Here are two of its customers over one month:

| | Customer A | Customer B |
| --- | --- | --- |
| Billed | $120,000 | $118,000 |
| Labor hours | 1,450 | 2,500 |
| Labor at $32 | $46,400 | $80,000 |
| Pallet positions | 3,000 | 1,200 |
| Space at $9 | $27,000 | $10,800 |
| Materials | $9,000 | $11,000 |
| Errors at $30 | $1,200 (40) | $5,700 (190) |
| Detention | $1,800 | $2,400 |
| **Cost to serve** | **$85,400** | **$109,900** |
| **Margin before overhead** | **$34,600** | **$8,100** |
| **Margin, percent of billed** | **28.8** | **6.9** |

Together they make $42,700 on $238,000, or 17.9 percent. A report that combined them would show that figure, and it describes neither customer.

Now look inside B’s 2,500 hours. Receiving took 250, picking and packing 1,700, returns 350, and special handling 200. The contract allows special handling to be charged at $38 an hour. It was never invoiced, because the supervisor logs it on a sheet that billing does not see.

That is 200 × $38 = $7,600 of finished work given away. Invoice it, and B’s revenue becomes $125,600 and its margin $15,700, or 12.5 percent. The cost is already in the table, so the whole $7,600 is margin. Nobody had to work faster.

B is still the weaker account, and the table says where to look next. Its errors cost $5,700 against A’s $1,200. Its returns take 350 hours, which at $32 is $11,200 a month. If the contract prices returns as though they were simple receipts, that is the subject of the next rate review, and you would arrive with the hours in hand.

The example also shows what a single metric would have missed. B uses less than half the space A does, so a report on space alone makes it look like the better customer.

## What order to build them in

1. **Billing leakage.** It needs billable events, the rate card and the invoices, and no cost model at all. What it finds can pay for the rest.
2. **Labor hours by activity and customer.** Labor is often the largest cost you control, and the hardest to reconstruct afterward. If you do not record activity against a customer today, start now, even roughly. History cannot be backfilled.
3. **Space by customer.** Usually simple once someone has agreed how many positions are usable.
4. **Cost to serve.** By now this is mostly addition. Do it first for your five largest customers and any account people complain about, for one month. Tie it to the ledger before showing anyone.
5. **Exceptions with a cost and a cause:** errors, late orders, detention. These explain why one account costs more than another that looks the same on paper.
6. **Then a regular report.** Once the definitions have survived a few month ends, automate them and put them somewhere people look.

The hard part in most of these steps is agreeing what a word means. “Order,” “line,” “customer” and “shipped” tend to have one meaning in the warehouse system and another in accounts. Settling that is [data modeling](/solutions/data-engineering/data-modeling), and it is worth doing before any dashboard. Keeping it settled, so the margin figure in March means what it meant in January, is the job of a [KPI system](/solutions/operational-intelligence/kpi-systems).

## What to ignore at first

These are reasonable measures that make poor starting points.

- **Units per hour for the whole building.** It mixes easy and hard work, so it changes when the customer mix does.
- **Total orders shipped.** Volume is pleasant to watch. Customer B would look fine on it.
- **Inventory turns.** The stock belongs to your customer, and so do most of the decisions behind it. It matters to you through space, which you are already measuring.
- **Occupancy on its own.** A full building at the wrong rate is worse than a building with room in it.
- **Benchmarks against other operators.** Definitions vary so much between companies that a gap may be nothing more than a different way of counting. Your own last quarter is a fairer comparison.
- **A live feed of everything.** Margin by customer changes slowly. Monthly is enough to begin with. Live screens are for the dock, where someone can act within the hour.
- **Predictive models.** They learn from history, and until hours and events are recorded against the right customer there is no history worth learning from.

## What to do with the answer

A weak margin is a question, and there are several possible answers. The rate may be wrong, or the work may have changed since the rate was set. The process may be slow, or the customer may be sending poor data that your people fix by hand every morning. Cost to serve tells you which conversation to have. It does not say that the customer should go: an account that covers its direct cost is still helping to pay for the building, and losing it would leave the rent where it is.

Be careful with precision, too. The first version will rest on estimates, and a margin of 6.9 percent may really be 4 or 10. That is close enough to separate A from B, and too loose to rank two customers a point apart. Say so on the report.

If you run one site with a handful of customers, a spreadsheet and two patient days each month will cover all of this. The case for something more permanent begins when the two days become ten, or when the person who understands the spreadsheet is about to take a holiday.

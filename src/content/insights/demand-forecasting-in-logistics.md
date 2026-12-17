---
name: "Demand forecasting"
title: "Demand forecasting in logistics"
seoTitle: "Demand Forecasting in Logistics | Kaaldarshi"
description: "How demand forecasting in logistics works in practice: choosing what to forecast, methods that hold up on messy data, and measuring the error honestly."
primaryQuery: "demand forecasting in logistics"
published: 2026-12-17
relatedServices: [demand-forecasting, predictive-analytics, data-pipelines]
---

A warehouse can have a forecast that is right on average and still be short of people every Friday. Demand forecasting in logistics is only useful when it is built around a decision somebody has to make: how many people to roster, whether to hire, how much space to take, how many trucks to book.

The short version is this. Pick the decision first, and let it set what you forecast, how far ahead and in how much detail. Start with a baseline simple enough to explain in one sentence. Add a more capable method only when it beats that baseline on data it has not seen. Publish a range with every number. Measure the error in units your planners recognize, and keep a record of what people changed by hand.

## Start from the decision

Every operational decision has a lead time. A forecast that arrives after the lead time has passed is a report. The table gives examples; your own lead times will differ, and they matter more than these.

| Decision | What to forecast | How far ahead | Level of detail |
| --- | --- | --- | --- |
| Roster | Order lines or pallets to handle | Days to two weeks | Site, day, sometimes shift |
| Hiring and training | Labor hours | Several weeks to a few months | Site, week |
| Storage space | Pallets or bins occupied | A season or more | Site, month, storage type |
| Transport | Loads, weight or volume by lane | Days for bookings, months for contracts | Lane, day or week |

The second column deserves an argument. Orders are the number most companies have, and often the wrong one to forecast. Five hundred single-line orders and five hundred forty-line orders are very different days in a warehouse. If the decision is about labor, forecast the thing that consumes labor, then convert it to hours with a rate you can check.

Watch what the history is measuring, too. Shipments record what you managed to send. If stock ran out or the dock was full, demand was higher than the shipment file says, and a model trained on that file will learn your past limits as though they were your customers’ wishes.

## Choose the level before the method

Detail has a price. Totals are smoother than their parts, because the ups and downs of individual customers partly cancel. The standard open textbook on the subject, by Rob Hyndman and George Athanasopoulos, notes that [the most detailed data can be noisy and harder to model](https://otexts.com/fpp3/single-level.html), while forecasting only the total throws information away.

So forecast at the level the decision is made, and go no finer out of habit. A roster for a building needs volume for the building. It does not need a forecast for each of nine thousand products. Replenishment does need product detail, and should be treated as a separate problem with its own method.

Where several levels are needed, make them [add up](https://otexts.com/fpp3/hierarchical.html). If the customer forecasts sum to one figure and the site forecast says another, two managers will plan for two different weeks.

## The baseline: same day last week

For daily volume with a weekly rhythm, the first forecast to build is the seasonal naive one. Next Tuesday will look like last Tuesday. For monthly data with a yearly pattern, next March will look like last March. The textbook defines it as [the last observed value from the same season](https://otexts.com/fpp3/simple-methods.html), and says a new method that cannot beat simple ones like it is not worth considering.

That test removes more contenders than you might expect. The M5 competition in 2020 asked teams to forecast daily unit sales for a very large retailer, across 42,840 series. According to the [organizers’ paper (preprint)](https://statmodeling.stat.columbia.edu/wp-content/uploads/2021/10/M5_accuracy_competition.pdf), only 35.8 percent of teams beat the seasonal naive benchmark with their final entry. Only 7.5 percent beat the best standard benchmark, a form of exponential smoothing.

Retail sales are not freight, so those percentages will not transfer to your operation. The habit of checking will.

## Methods that cope with messy data

Four families cover most of what a logistics team needs.

**Exponential smoothing** takes a weighted average of the past in which [recent observations count for more](https://otexts.com/fpp3/ses.html). Extended versions track a [level, a trend and a season](https://otexts.com/fpp3/holt-winters.html). It needs little data, runs quickly and is easy to explain. It knows nothing about the calendar beyond the repeating pattern, so a holiday that moves will surprise it.

**Regression with calendar effects** lets you state what you know. Public holidays, the days either side of them, month end, the number of working days, a customer’s promotion: each becomes [an input with its own estimated effect](https://otexts.com/fpp3/useful-predictors.html). It suits operations where the calendar drives the peaks, and the result can be read line by line by someone who knows the business. The limit is that each effect has to be thought of first.

**Gradient boosting** builds many small decision trees, each one correcting the errors of those before it. It can learn across hundreds of related series at once and pick up combinations nobody wrote down, such as a promotion that matters only in one region. It wants more history, more careful testing and more upkeep. It was the dominant approach among the M5 leaders, and the same paper reports where it helped: the top 50 teams improved on the exponential smoothing benchmark by 40 percent on average for the overall total, and by about 3 percent at the product and store level. The finest detail stayed hard for everyone.

**Intermittent demand methods** are for items that sell three units, then nothing for a month. Croston’s method, from 1972, [smooths the size of each demand and the gap between demands separately](https://otexts.com/fpp3/counts.html), then divides one by the other. The answer is a rate, such as 0.4 units a week, which helps with stocking and says nothing about which week. The textbook is candid that the method is biased and gives no natural range. Treat it as one candidate among several.

Averaging two or three reasonable methods is also worth testing. The evidence that [combining forecasts improves accuracy](https://otexts.com/fpp3/combinations.html) is long-standing, and M5 found it again.

Messy data usually costs more time than any of these. Missing days, a customer who changed codes, returns booked as negative orders: fix them where they enter, in the [pipeline](/solutions/data-engineering/data-pipelines), so the model and the monthly report are reading the same history.

## Why a range beats a single number

A forecast of 1,000 orders could mean “between 980 and 1,020” or “between 700 and 1,300”. Those call for different plans, and the single number hides which one you have. Hyndman and Athanasopoulos go as far as saying that point forecasts [can be of almost no value](https://otexts.com/fpp3/prediction-intervals.html) without the intervals that go with them.

A range also lets cost into the decision. Suppose, for illustration, that being one person short costs three times as much as having one person idle. The sensible plan then sits above the middle of the range, at the level you expect demand to exceed only one time in four. If idle time is the expensive side, plan lower. The forecast stays the same in both cases, and the cost of being wrong moves the plan.

Ranges need checking like anything else. If you publish an 80 percent range, about eight in ten actual results should land inside it. If nearly all of them do, the range is too wide to be useful. If half do, it is giving false comfort.

## Measuring the error honestly

The usual measure is MAPE, the mean absolute percentage error. It is easy to say in a meeting, and it behaves badly on low volumes. [It cannot be calculated when the actual value is zero, and it becomes extreme when the value is close to zero](https://otexts.com/fpp3/accuracy.html).

Take two customers on one day, with invented numbers. One ships 400 orders against a forecast of 380, an error of 5 percent. The other ships 2 against a forecast of 5, an error of 150 percent. The MAPE is 77.5 percent. The building was wrong by 23 orders out of 402, which is 5.7 percent, and nobody on the floor would have noticed.

MAPE has a second fault. A forecast that is too low can be wrong by 100 percent at most, while one that is too high has no ceiling. Choose models by MAPE and you lean toward the ones that forecast low.

Two measures do better:

- **Weighted error** adds up all the misses and divides by total volume. Large customers count for more, which is usually what an operation wants.
- **MASE**, the mean absolute scaled error, divides your error by the average error of a naive forecast on the training history, using the seasonal naive for seasonal data. Below 1, you are doing better than that yardstick. Above 1, you are doing worse. Hyndman and Koehler [proposed it](https://robjhyndman.com/papers/mase.pdf) partly because it still works when volumes are near zero.

### A worked example

These figures are invented for illustration. One site, one week, orders per day:

| Day | Same day last week | Model forecast | Actual | Baseline error | Model error |
| --- | --- | --- | --- | --- | --- |
| Monday | 820 | 850 | 900 | 80 | 50 |
| Tuesday | 760 | 800 | 790 | 30 | 10 |
| Wednesday | 790 | 800 | 830 | 40 | 30 |
| Thursday | 880 | 900 | 910 | 30 | 10 |
| Friday | 1,010 | 1,090 | 1,180 | 170 | 90 |
| **Total** | **4,260** | **4,440** | **4,610** | **350** | **190** |

The model misses by 190 orders across the week and the baseline by 350, so the model’s error is 54 percent of the baseline’s. (This compares the two over the same week. A full MASE would use the baseline’s error over the training history.) As a share of volume, the weighted error is 4.1 percent against 7.6 percent.

That looks like a good week for the model. Now read the signs. It was too low on four days out of five, and 170 orders too low over the week, with more than half of that on Friday. An average error will not show you this. Track bias, the sum of misses with their signs kept, beside every accuracy figure, and look at the peak days on their own.

### Test it the way you will use it

A model judged on the data it was fitted to will flatter itself. Use rolling-origin testing: stand at a date in the past, forecast forward using only what was known then, record the error, move the date and repeat. The textbook calls this [time series cross-validation](https://otexts.com/fpp3/tscv.html).

Be strict about “known then”. If the decision is made ten days ahead, test ten days ahead. If the model uses weather, feed it the weather forecast from that day, since the actual weather was not available. Include at least one peak season, or say plainly that the model has not been tested on one.

## Planner overrides

Planners will change the forecast, and sometimes they should. They know a customer is moving a launch before any file does. The evidence is mixed in a useful way. A study of [more than 60,000 forecasts at four supply-chain companies](https://eprints.lancs.ac.uk/id/eprint/45487/) found that larger adjustments tended to improve accuracy while small ones often damaged it. Upward changes were much less likely to help than downward ones, which the authors read as optimism.

The practical rules follow. Store the model’s number and the planner’s number separately. Ask for a short reason with each change. Discourage nudges of a percent or two. Once a quarter, compare both against what happened, and share the result with the people who made the changes. If a certain kind of override keeps winning, the model is missing an input, and the planner has just told you which one.

## When history breaks

A customer leaves, a site opens, a [shipping route closes](/insights/shipping-chokepoints), a pandemic arrives. The past stops describing the future, and the model does not know.

Begin by asking what kind of break it is. A one-off, such as a three-day system outage, can be marked as missing or as an exception. Do not delete it without a reason on file: the textbook calls replacing outliers without asking why they occurred [a dangerous practice](https://otexts.com/fpp3/missing-outliers.html). A lasting change of level, such as a lost account, should be told to the model directly. Hyndman and Rostami-Tabar, who [compared several ways of handling interrupted series](https://researchmgt.monash.edu/ws/portalfiles/portal/685294608/622348660-oa.pdf), suggest modeling the interruption explicitly when it is simple, and using a fast-adapting model when it is complex or its timing is unclear.

While things are unsettled, shorten the horizon, widen the ranges and reforecast more often. A new site with no history can borrow the shape of a similar one, scaled to its own first weeks. For a shock nobody can date, scenarios are more honest than a forecast: what we would do at 20 percent less volume, and what we would do at 20 percent more.

## Where to begin

Choose one decision at one site, probably the roster. Gather two years of daily volume if you have it, and write down the dates when something odd happened. Build the same-day-last-week baseline and measure it for a month. You will then know how wrong the simplest method is, what that costs, and whether a better one is worth paying for.

Sometimes it is not. If volume is steady, or the roster cannot change at short notice anyway, a better forecast will not alter what anyone does. If the gap is costing you money, our [demand forecasting](/solutions/analytics-ai/demand-forecasting) page describes how we approach the work.

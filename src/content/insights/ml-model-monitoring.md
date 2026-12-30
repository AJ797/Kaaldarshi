---
name: "ML model monitoring"
title: "ML model monitoring: drift, delayed outcomes and what to watch"
seoTitle: "ML Model Monitoring and Drift Detection | Kaaldarshi"
description: "A practical guide to ML model monitoring: data drift, concept drift, delayed ground truth, which checks to run, alert thresholds and when to retrain."
primaryQuery: "ml model monitoring"
published: 2026-12-28
relatedServices: [mlops, anomaly-detection, managed-operations]
faqs:
  - q: "What is the difference between model monitoring and observability?"
    a: "Monitoring is the set of checks you decided on in advance, each with a threshold and an owner. Observability is having enough logged detail, such as the inputs, the model version and the prediction for each request, to answer a question you did not think of in advance. Monitoring tells you something is wrong, and the logs let you find out why."
  - q: "How often should you check a model for drift?"
    a: "Match the check to how often the model makes decisions and how fast someone could act. A model scoring invoices once a day needs a daily input check and a weekly drift review. A model behind a live checkout needs health checks every few minutes, but its drift checks can still run daily, because drift statistics on a few minutes of data are mostly noise."
  - q: "Do you need a dedicated model monitoring tool?"
    a: "Not to start. The first layers are ordinary checks on job status, row counts and null rates, which the scheduler and alerting you already run can usually handle. Drift statistics are a few lines of code each. A dedicated tool starts to pay when you run many models and want the same dashboards and alert rules across all of them."
  - q: "Does monitoring a language model work the same way?"
    a: "The first layers carry over: is it running, how slow is it, what does it cost, are the inputs what you expected. Correctness is harder, because there is rarely a single right answer to compare against. Teams usually score a sample of outputs against written criteria, by people or by a second model, and track those scores over time."
---

ML model monitoring is the practice of checking a deployed machine learning model, continuously, to confirm that it is running, that its inputs still look like the data it learned from, and that its predictions are still accurate enough to act on. Its main targets are broken data, drift in inputs or outcomes, and slow decay in accuracy.

The short version: watch in layers, from cheap and certain checks to the ones that need real outcomes. The first two layers catch broken data, which is easier to find and fix than drift. Drift statistics tell you something has changed, and only outcomes tell you whether the model is now wrong. For many business models, outcomes arrive weeks later, so plan for that wait from the start.

## The six layers of model monitoring in production

Work down the list in order. Each layer is cheaper and faster than the one below it, and a failure higher up makes the lower ones meaningless.

### 1. Is it running?

The same checks you would put on any service or scheduled job:

- The scoring job finished on time and wrote output.
- Prediction count is in its usual range. A batch that scores 4,000 invoices when it usually scores 40,000 has failed, even if nothing crashed.
- Latency and error rate, for a live endpoint.
- The model version being served is the one you think is deployed.
- The share of requests that fell back to a default answer.

### 2. Are the inputs sane?

This is data quality, checked at the moment of scoring:

- Every expected column is present, with the right type.
- Null rate per feature, against its usual level.
- Values outside the training range, such as amounts in the wrong currency unit or dates in the future.
- Categories the model has never seen, such as a new region code.
- Freshness. A "payments in the last 30 days" feature that stopped refreshing a week ago will still look plausible.
- Training-serving skew. Google's production ML guidance lists causes including [a discrepancy between how the training and serving pipelines handle data](https://developers.google.com/machine-learning/guides/rules-of-ml), and recommends saving the features used at serving time so they can be compared.

Many of these belong upstream, in the [pipelines](/solutions/data-engineering/data-pipelines) that feed the model. The "Hidden Technical Debt in Machine Learning Systems" paper made the point in 2015: [up-stream producers should be thoroughly monitored](https://papers.nips.cc/paper_files/paper/2015/hash/86df7dcfd896fcaf2674f757a2463eba-Abstract.html), because the model inherits their faults.

### 3. Have the inputs shifted?

Compare the distribution of each important feature in a recent window with a reference window, usually the training data or a stable period after launch. Start with the features the model relies on most. A large shift in a feature that barely affects the score matters less than a small shift in the top one.

### 4. Have the outputs shifted?

You can see the model's outputs immediately, so watch them:

- The distribution of scores against the reference window.
- The share of cases above the decision threshold. If the model flags 6 percent of invoices for early collection calls and that becomes 15 percent, the collections team will notice before you do.
- Action limits. The same paper suggests [limits on the actions a model takes](https://papers.nips.cc/paper_files/paper/2015/hash/86df7dcfd896fcaf2674f757a2463eba-Abstract.html), broad enough not to trigger by accident, so that hitting one brings in a person.
- Prediction bias: the average predicted rate against the observed rate, once outcomes exist. The paper calls this a "surprisingly useful diagnostic", while noting that a model predicting the average for everyone would also pass it.

### 5. Is it still right once outcomes arrive?

This layer matters most and arrives last. Join each prediction to its eventual outcome and calculate the measures you used at training: precision and recall at your threshold, error in units, and calibration (do cases scored at 30 percent turn out positive about 30 percent of the time?). Slice by segment, because an overall figure can hold steady while one region falls apart.

### 6. Is the business decision still working?

For a late-payment model, that might be days sales outstanding, write-offs, or collector hours per recovered invoice. These move for many reasons besides the model, so they confirm more than they diagnose. They are also what the business owner will ask about, so review them together.

## Data drift, concept drift and label shift

"Drift" covers several different changes, with different fixes. A review by Lu and colleagues defines concept drift as a change over time in the joint distribution of inputs and outcomes, and splits it by source: [the inputs change, the relationship between inputs and outcome changes, or both](https://ar5iv.labs.arxiv.org/html/2004.05785). Label shift is studied as its own case: the outcome rate changes while each outcome [still produces the same kind of inputs](https://arxiv.org/abs/1802.03916).

Picture a distributor that scores each new invoice for the chance it will be paid more than 30 days late. The model was trained on two years of invoices, of which 8 percent were late.

**Data drift (the inputs change).** Sales signs a run of larger accounts, so invoice amounts move upward and more customers have short histories. The link between these inputs and lateness may be unchanged, but the model is now scoring many cases in a region where it saw little data. Input checks catch this at once. Accuracy may be fine, so treat it as a reason to watch layer 5 closely.

**Concept drift (the relationship changes).** Interest rates rise, and customers who used to pay promptly start stretching payables to protect cash. A customer with the same size, sector and history as last year is now more likely to pay late. The inputs look as they did, so layers 3 and 4 show nothing. Only outcomes reveal it, which is why concept drift is the expensive kind.

**Label shift (the outcome rate changes).** A downturn pushes the late share from 8 percent to 14 percent, and late payers look the way late payers did before. The ranking may still be sound, but the probabilities are now too low and a fixed threshold flags too few invoices. Recalibrating the scores or moving the threshold may be enough, without a full retrain.

Real events rarely arrive as one pure type. The rate rise would probably move the outcome rate and the relationship together. The labels still help you decide which check would have seen it and which fix to try first.

## Drift detection statistics, explained plainly

Three statistics do most of the work. Each measures how far apart two sets of numbers are, which is a separate question from whether the model is wrong.

### Population stability index (PSI)

PSI comes from credit scoring. Split the feature into bins using the reference data. For each bin, take the reference share (*e*) and the recent share (*a*), and add up (*a* − *e*) × ln(*a* / *e*) across the bins. Zero means identical shares.

A worked example with invented numbers: invoice amount, five bins set at the training quintiles, so each held 20 percent of training invoices.

| Bin | Training share | Recent share | ln(recent / training) | Contribution |
| --- | --- | --- | --- | --- |
| Smallest | 0.20 | 0.10 | −0.693 | 0.0693 |
| Second | 0.20 | 0.15 | −0.288 | 0.0144 |
| Middle | 0.20 | 0.20 | 0 | 0 |
| Fourth | 0.20 | 0.25 | 0.223 | 0.0112 |
| Largest | 0.20 | 0.30 | 0.405 | 0.0405 |
| **PSI** | | | | **0.135** |

The often-quoted reading is that below 0.10 means little change, 0.10 to 0.25 moderate change, and above 0.25 a significant change needing action. That is an industry convention. Yurdakul and Naranjo, in a [study of PSI's statistical properties](https://www.risk.net/journal-of-risk-model-validation/7725371/statistical-properties-of-the-population-stability-index), note that these benchmarks are used without reference to error rates, and that PSI's expected value depends on the number of bins and both sample sizes.

The example shows the bin problem. Put the same invoices into two bins, the smallest 40 percent of training invoices and the rest. Recent shares become 0.25 and 0.75 against 0.40 and 0.60, and PSI falls to 0.104, right on the line between "little" and "moderate". An empty bin also makes the logarithm undefined, so implementations add a small floor. Fix your bins at training time and keep them, so each month's figure is comparable with the last.

### Kolmogorov–Smirnov test

The two-sample KS statistic is [the largest gap between the two samples' cumulative distributions](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.ks_2samp.html). It needs no bins and assumes continuous data, so it is the wrong tool for categories. Its weakness in monitoring is the p-value. With tens of thousands of rows a day, almost any difference becomes "significant", including ones too small to matter. Use the statistic as the measure of size, with a threshold set from periods you know were healthy.

### Jensen–Shannon divergence

Jensen–Shannon compares two distributions by measuring each against their average. It is symmetric, bounded, and copes with a category present in one window and absent from the other, which PSI does not. One trap: some libraries return the Jensen–Shannon distance, [the square root of the divergence](https://docs.scipy.org/doc/scipy/reference/generated/scipy.spatial.distance.jensenshannon.html). Record which one you store, and the logarithm base, before copying a threshold from anywhere.

All three look at one feature at a time, and two features can each look stable while their combination moves. A simple check is to train a small classifier to tell reference rows from recent rows. If it succeeds easily, something has moved, and its most important features say what.

## Delayed ground truth: what to do while you wait

For the late-payment model, the outcome is known 30 days after the due date. With 60-day terms, that is three months after the prediction. Churn models are similar, and fraud labels arrive as chargebacks weeks after the purchase. For that whole stretch, layer 5 is blank. Meanwhile:

- **Log what you need to evaluate later**: the prediction, model version, features as served and the threshold in force.
- **Evaluate by cohort.** Group predictions by the week they were made and score each week once its outcomes mature. Show how complete each cohort is, so nobody reads a half-matured week as a collapse.
- **Use early proxies, labeled as proxies.** A sharp change in disputes raised in the first week, or in invoices with no reply to the first reminder, gives early warning. Report proxies apart from accuracy.
- **Lean harder on layers 2 to 4.** They show when the world the model scores has changed, before outcomes say whether it matters.
- **Keep a small control group if the model triggers an action.** If high-risk invoices get early collection calls, some will be paid on time because of the call, and the model's apparent accuracy is distorted. A small random sample scored but left untreated gives outcomes you can trust.

## Alert design: who gets it, how few, and what they do

Alerts that nobody acts on teach people to ignore the ones that matter. Before turning one on, decide who receives it, what they do first, and what happens if they do nothing.

| Layer | Who receives it | How urgently | First action |
| --- | --- | --- | --- |
| 1. Running | Engineer on call | Immediately | Restart, roll back or switch to the fallback |
| 2. Inputs sane | Engineer on call, copied to the data owner | Same day | Find the broken source; pause scoring if inputs are unusable |
| 3. Inputs shifted | Model owner | Next working day, as a ticket | Confirm the shift and which features moved |
| 4. Outputs shifted | Model owner and business owner | Same day if action volume moves | Decide whether to cap the action volume |
| 5. Accuracy | Model owner | Weekly or monthly review | Compare cohorts and decide on retraining |
| 6. Business result | Business owner | Monthly review | Ask whether the model or something else moved it |

Keep the count low. A sensible working rule is that only layers 1 and 2 wake anyone. Drift on its own should open a ticket, since nothing about it needs fixing at night. Require a shift to persist for two or three windows before alerting. If an alert fires twice and nobody acts, retune it or delete it. Spotting unusual movement in business measures without burying people in false alarms is its own discipline, covered on our [anomaly detection](/solutions/operational-intelligence/anomaly-detection) page.

## When to retrain a model, leave it alone or roll back

Retraining is the reflex, and often the wrong first move.

| What you see | Likely cause | Response |
| --- | --- | --- |
| Nulls, wrong units, stale features | A data fault | Fix the data. Retraining would teach the model the fault |
| Inputs shifted, matured accuracy holding | Data drift the model handles | Leave it alone and keep watching layer 5 |
| Outcome rate moved, ranking still sound | Label shift | Recalibrate or move the threshold |
| Accuracy falling over several cohorts, inputs stable | Concept drift | Retrain on recent data and compare with the current model on the newest period |
| Accuracy fell right after a release | A bad release | Roll back, then investigate |
| New product, new terms, a merger | History no longer describes the future | Revisit features and target; use simple rules until new history builds up |

Scheduled retraining is reasonable when it is cheap and each new version must beat the current one on recent held-out data before promotion. Without that gate, a schedule ships whatever the latest data produced. Keep the previous version deployable so a rollback takes minutes. These release mechanics are the core of [MLOps](/insights/what-is-mlops). Forecasts follow the same logic, and the [demand forecasting guide](/insights/demand-forecasting-in-logistics) covers measuring their error and handling breaks in history.

## How much monitoring you need

A model behind a monthly planning report, read by a person who would notice nonsense, needs layer 1 and a quarterly accuracy review. A model that acts at volume without a person reading each decision needs all six layers, with owners. Most sit between, and the right amount follows from what a bad week of predictions would cost and how soon anyone would notice.

At Kaaldarshi, monitoring is part of the [MLOps](/solutions/platform-operations/mlops) practice. Systems are deployed into the client's own cloud account, and the team that built a model keeps running it for the length of the contract, so the people receiving the alerts know how the model was made.

## ML model monitoring checklist

| Layer | Check | Starting threshold |
| --- | --- | --- |
| Running | Job finished on time with output | Any miss |
| Running | Prediction count and fallback share | Outside recent comparable periods |
| Inputs sane | Schema, types, null rates, out-of-range values | Any mismatch; nulls well above training |
| Inputs sane | Feature freshness | Older than its refresh interval |
| Inputs sane | Training-serving skew on a sample | Any feature that differs |
| Inputs shifted | PSI, KS or Jensen–Shannon on top features | Set from healthy periods; persists two or three windows |
| Outputs shifted | Score distribution, share above threshold | Beyond agreed action limits |
| Outputs shifted | Predicted rate against observed rate | Gap wider than in validation |
| Accuracy | Main metric and calibration, by matured cohort and segment | Below the level agreed at launch |
| Business result | The measure the model exists to move | Monthly review |
| Release | Previous version deployable; new versions gated on recent data | Before each release |

These thresholds are starting points to tune against your own healthy periods, and none is a standard. For keeping the whole system running after launch, see [managed operations](/solutions/platform-operations/managed-operations).

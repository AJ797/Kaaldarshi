---
name: "What is MLOps"
title: "What is MLOps? How machine learning models are run in production"
seoTitle: "What Is MLOps? A Practical Guide | Kaaldarshi"
description: "What MLOps is, what it adds to DevOps, the stages of a model's life in production, maturity levels, and how much of it a small team actually needs."
primaryQuery: "what is mlops"
published: 2026-12-28
relatedServices: [mlops, machine-learning, managed-operations]
faqs:
  - q: "What does an MLOps engineer do?"
    a: "An MLOps engineer builds and looks after the path a model takes from training to daily use: the pipelines, the tests, the release process and the monitoring. The role sits between data science and platform engineering. In a small team it is often a part of somebody's job and has no separate title."
  - q: "Is MLOps the same as AIOps?"
    a: "No. AIOps means using machine learning to help run IT systems, for example to group alerts or spot unusual server behavior. MLOps is the practice of running machine learning models themselves. A team could use both, and the two are easy to confuse because the names are so close."
  - q: "How is MLOps different from data engineering?"
    a: "Data engineering moves and shapes data so that reports, applications and models can use it. MLOps starts where a model consumes that data, and covers training, release, monitoring and retraining. The two share a lot of plumbing, and many MLOps problems turn out to be data pipeline problems underneath."
  - q: "Do we need a feature store?"
    a: "Probably not at first. A feature store keeps the definitions of model inputs in one place, so training and serving read the same values and several models can share them. It earns its keep when several models reuse the same inputs or when serving needs them quickly. With one or two models, shared code for building features does most of the same job."
---

What is MLOps? In short, it is the practice of putting machine learning models into production and keeping them useful. MLOps, short for machine learning operations, takes version control, automated tests and controlled releases from DevOps, and adds what models need: versioned data, model validation, monitoring of predictions, and retraining when the world changes.

It exists because a model can go wrong while its code stays exactly the same. This guide covers why that happens, the stages of a model's life in production, the maturity levels most people refer to, and how much of the machinery a team with one to three models needs. For many small teams, that is less than the vendor diagrams suggest.

## Why models need more than DevOps

Ordinary software does what its code says. If nothing changes in the code or its configuration, yesterday's behavior is a fair guide to today's. A model is different, because part of its behavior was learned from data. It learned from one stretch of the past, and it keeps answering after the present has stopped resembling that stretch. Nothing crashes and no error appears. The predictions get worse, and the screen looks the same.

The classic statement of the problem is a 2015 paper by engineers at Google, presented at NIPS (now NeurIPS), [Hidden Technical Debt in Machine Learning Systems](https://papers.nips.cc/paper_files/paper/2015/hash/86df7dcfd896fcaf2674f757a2463eba-Abstract.html). Its authors argue that ML systems have all the maintenance problems of ordinary code plus a set of their own. Four of their points explain most of what MLOps is for:

- **The model is a small part of the system.** The paper's best-known figure shows the ML code as a small box in the middle of everything needed to run it, and its caption calls that surrounding infrastructure "vast and complex."
- **Changing anything changes everything.** The paper calls this the CACE principle. Change the distribution of one input and the model's use of every other input may shift with it. You cannot test one change in isolation the way you test one function.
- **Data dependencies are harder to see than code dependencies.** A compiler can tell you which code depends on which. Nothing equivalent exists for data, so another team can "improve" a field your model reads and change its behavior without anyone noticing.
- **The world moves.** The authors write that the external world is rarely stable, and that in a changing world unit and end-to-end tests are not enough to show a system is working as intended. Live monitoring has to fill the gap.

Google Cloud's guide to [MLOps pipelines and automation](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning) puts the consequence in operational terms. Models can decay as the data they see changes, so production has to track data statistics and watch how the model performs online.

## The MLOps lifecycle, stage by stage

The MLOps lifecycle is usually drawn as a loop. It is easier to manage as a list of stages, each of which hands something concrete to the next.

| Stage | What happens | What it produces |
| --- | --- | --- |
| Data and features | Raw records are collected, checked against the expected shape, and turned into model inputs | A versioned training dataset, feature code, data checks |
| Training | The model is fitted, and the settings tried are recorded | A trained model, with the code version, data version, settings and scores behind it |
| Validation | The model is tested on data it has not seen, compared with the model in use and a simple baseline, and checked on the segments that matter | A pass or fail decision with evidence, and the name of whoever approved it |
| Packaging and release | Model and preprocessing are bundled together and released in stages: shadow, a small group, then everyone | A versioned artifact, an entry in the model register, a route back |
| Serving | Predictions are produced, as an overnight table or an answer inside an application | Predictions logged with the model version and inputs that produced them |
| Monitoring | Inputs, outputs and, later, real outcomes are compared with what the model saw in training | Alerts, drift reports, accuracy once outcomes are known |
| Retraining | A schedule, new data or a monitoring alert starts a new training run, which goes back through validation | A new candidate model, or a recorded decision to leave the current one alone |

Two details in that table do much of the work. The first is that the code turning raw records into inputs must be the same in training and in serving. When it is written twice, once in a notebook and once in the production service, the copies drift apart. Google's Rules of Machine Learning names the result [training-serving skew](https://developers.google.com/machine-learning/guides/rules-of-ml), a gap between how the model performed in training and how it performs in use. The second is that every prediction should be logged with the version of the model that made it. Without that, monitoring can tell you something went wrong and cannot tell you which model did it.

### What an MLOps pipeline automates

An MLOps pipeline is the first four stages written as code that runs without its author in the room. Google Cloud's guide makes a point here that is easy to miss: in an automated setup, what you deploy is the training pipeline itself, which then produces models on its own schedule. A model released by hand is a one-off. A pipeline can produce the next one, and the one after that, with the same checks each time.

## MLOps vs DevOps

The overlap is large. A team with sound DevOps habits already has much of what MLOps needs, and is better off extending those habits than building a separate stack. The differences are in what gets versioned, what gets tested and how failure shows up.

| Aspect | DevOps | MLOps |
| --- | --- | --- |
| What is versioned | Code and configuration | Code, configuration, training data and trained models |
| What starts a release | A code change | A code change, new data or a monitoring alert |
| What tests check | That the code does what it should | That too, plus data against its expected shape, model quality against a baseline, and known hard cases |
| What gets deployed | An application or service | A model, and in mature setups the pipeline that retrains it |
| How failure shows | Errors, crashes, slow responses | Those, and silent decline with no error at all |
| When you learn of it | Usually within minutes | Sometimes months later, when real outcomes arrive |
| Who builds it | Software engineers | Software engineers with data scientists, who may not be trained as software engineers |

Google Cloud's guide frames the difference as three practices. Continuous integration also tests data and models. Continuous delivery ships a training pipeline. The third, continuous training, means retraining and serving models automatically, and the guide describes it as unique to ML systems.

## The MLOps maturity model: levels 0, 1 and 2

The most cited MLOps maturity model is the one in [Google Cloud's guide](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning). It has three levels.

**Level 0: manual process.** Every step, from data analysis to validation, is done by hand, often in notebooks. The data scientist hands a trained model to whoever runs production, and only the prediction service is deployed. The guide describes new model versions going out only a couple of times a year, with no continuous integration or delivery and no active monitoring of how the model performs. Its plain verdict is that such models fail to adapt to changes in their environment.

**Level 1: ML pipeline automation.** The training pipeline is automated, so the model can be retrained in production without a person running each step. The pipeline validates incoming data and stops when its shape is wrong. It compares each new model with the current one before promoting it. A metadata store records every run, its settings, its outputs and its scores. Runs can be started on demand, on a schedule, by new data, or by a drop in performance. The same pipeline code runs in development and in production. A feature store is listed as optional.

**Level 2: CI/CD pipeline automation.** The pipeline itself now has automated build, test and release, so people can try new features or model designs and ship the changed pipeline quickly. The guide lists source control, test and build services, deployment services, a model registry, a feature store, a metadata store and a pipeline orchestrator. Even here, it notes, data analysis and model analysis stay manual.

Level 0 is where nearly every model starts, and the guide itself says the manual process might be sufficient when models are rarely changed or trained. Read the levels as a direction, taken one model at a time.

## Which level do you need?

Two questions settle most of it: how many models you run, and how fast the world they predict changes. A third question moves the answer up or down: how long you wait before learning whether a prediction was right.

| Your situation | Where to aim |
| --- | --- |
| One model, retrained a few times a year, slow-changing world | Level 0, done carefully: versioned data, a written runbook, basic monitoring |
| One to three models, at least one facing monthly or faster change | Level 1 for the fast-changing model, careful level 0 for the rest |
| Several models retrained weekly, several people changing pipeline code | Level 1 throughout, with automated tests on pipeline code borrowed from level 2 |
| Dozens of models and a team whose job is building pipelines | Level 2 |

Set the level model by model. A demand forecast retrained weekly and a risk score reviewed each quarter can sit at different levels in the same team without anything being wrong.

Feedback delay matters because it decides what monitoring can see. A delivery-time model learns whether it was right within days. A model that predicts which invoices will be paid late may wait months. The slower the outcomes, the more weight falls on watching the inputs, and the more cautious retraining should be.

Some teams need no MLOps at all. A model run once for a single analysis needs a tidy folder and a note on how it was made. And Google's Rules of Machine Learning opens with [a reminder](https://developers.google.com/machine-learning/guides/rules-of-ml) that launching without machine learning is fine: if a plain rule does nearly as well, keep the rule and skip the operations.

## Minimum viable MLOps for one to three models

For a small team, MLOps starts with this short list, done before anything else. None of it needs a platform.

1. **Code in version control,** including the feature code. Notebooks stay the right place to explore.
2. **A saved, named copy of the training data,** linked to the model it produced. A query against tables that keep changing does not count, because running it again gives different data.
3. **One training script** that runs from raw records to a scored model, and that somebody other than its author has run.
4. **A baseline to beat,** such as the rule the model replaces or the current model. A candidate that cannot beat it does not ship.
5. **A model register,** even a shared table: version, training data, scores, who approved it, when it went live.
6. **One preprocessing module** used by both training and serving.
7. **Prediction logs** that record the model version and inputs.
8. **Three monitors:** fresh, complete input data; the spread of predictions compared with what the model produced in validation; accuracy once outcomes arrive. Our guide to [ML model monitoring](/insights/ml-model-monitoring) covers these in detail.
9. **A way back** to the previous version or the old rule, tested at least once.
10. **A named owner and a review date** for each model.

What can wait: automatic retraining, a feature store, a full orchestration platform and automated deployment of the pipeline. Add each when a specific model needs it.

### A worked example

Picture a team with two models, a weekly volume forecast and a quarterly credit risk score. Both are retrained by hand. The forecast takes half a day each week, which is 26 working days a year. The risk score takes three days each quarter, which is 12. Together that is 38 working days, close to eight working weeks of one person's year.

The forecast is the one to automate first. It accounts for 26 of the 38 days. Once it runs on its own every week, it is also where a broken feed would reach production fastest, so the data checks go in with the automation. The risk score can stay manual with a checklist. Four releases a year, each checked by a person, is reasonable control, and automating it would save far fewer days.

## Common MLOps failure modes

- **Training data that cannot be found again.** The code is saved and the data was a live table. Nobody can rebuild the model or explain one of its decisions.
- **Training-serving skew.** Preprocessing was rewritten for production and handles one case differently. Scores in testing look fine and live results do not.
- **Monitoring the server and not the model.** Response times and error rates stay normal while predictions get steadily worse.
- **Pretending outcomes are known.** A dashboard shows accuracy from three months ago as if it were current. If outcomes are slow, say so on the screen.
- **Retraining on broken data.** An automated run trains on a week when a feed failed, learns the outage, and promotes itself. Data checks and a human approval step catch most of this.
- **Undeclared consumers.** The Sculley paper's term for other teams quietly using a model's output. A change that improves the model can break their work, and nobody knew to tell them.
- **Thresholds that outlive the model.** A cut-off chosen by hand for one version stays in place after retraining, where it no longer means what it did. The same paper flags this.
- **Feedback loops.** The model influences the data it later learns from. A model that picks which accounts get a follow-up call learns mostly about accounts that were called.
- **A platform before the first model.** Months go into tooling for many models while the one that matters stays in a notebook.

## Where MLOps stops and LLMOps starts

Language models bring different problems. Their output is text with no single right answer, so evaluation needs judgment as well as scores. Prompts become versioned artifacts, and cost per call matters in a way it rarely does for a classical model. Our guide to [LLMOps vs MLOps](/insights/llmops-vs-mlops) covers the differences.

## Getting one model into production

If the models do not exist yet, start with the problem and the data, which is the subject of our [machine learning](/solutions/analytics-ai/machine-learning) work. If they exist and are stuck short of daily use, our [MLOps services](/solutions/platform-operations/mlops) page describes how we approach it: a pilot of a few months on one real model, built and deployed in your own cloud account, then a deployment. The team that built it keeps [running it](/solutions/platform-operations/managed-operations) for the length of the contract.

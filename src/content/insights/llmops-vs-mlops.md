---
name: "LLMOps vs MLOps"
title: "LLMOps vs MLOps: what changes when the model is a language model"
seoTitle: "LLMOps vs MLOps: What Changes and What Doesn't | Kaaldarshi"
description: "LLMOps vs MLOps compared: what carries over, what is new with language models, and what it means for cost, testing, monitoring and who owns what."
primaryQuery: "llmops vs mlops"
published: 2026-12-28
relatedServices: [llmops, mlops, custom-software]
faqs:
  - q: "Is LLMOps a subset of MLOps?"
    a: "It is easiest to treat it as an extension. Microsoft's architecture guidance describes GenAIOps, which it says is sometimes known as LLMOps, as a way to extend existing MLOps investments. The shared foundation is real, and the additions (prompts, retrieval indexes, model graders, token budgets) are large enough to need their own owners."
  - q: "Does fine-tuning a model make LLMOps more like MLOps?"
    a: "Yes. Fine-tuning has training data, a training run, an evaluation and a deployment, so it fits the pipelines an MLOps team already runs. You also take on what MLOps teams already know: the training data needs versioning, and the tuned model needs retesting whenever the base model it was built on is retired."
  - q: "Can we reuse our MLOps tools for LLMOps?"
    a: "Often, for part of the work. An experiment tracker, a model registry and a CI system can hold prompt versions, evaluation results and release gates. What usually has to be added is request tracing, index pipelines and cost tracking per task, so check what your current tools support before buying anything new."
  - q: "How often should the evaluation set be run?"
    a: "On every change to the prompt, the retrieval setup, the checks or the model version, before that change is released. Run it on a schedule too, because a hosted model and the documents behind your index can both change without anyone on your team touching the code. Keep the results, so you can see a slow decline as well as a sudden one."
---

LLMOps, short for LLM operations, is the practice of releasing, testing and running software built on large language models. In the LLMOps vs MLOps comparison, most of the discipline is shared: versioning, automated release, monitoring and rollback. MLOps centers on a model you train. LLMOps centers on a model you usually rent, and on the prompts, retrieval and checks around it.

Put in one sentence: MLOps asks whether the model you trained still predicts well, and LLMOps asks whether a model you did not build, fed with text you assembled, still gives answers your own staff would sign off on. Some vendors call the same work GenAIOps. Microsoft's architecture guidance, for example, uses that name and notes it is [sometimes known as LLMOps](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/genaiops-for-mlops).

The rest of this guide covers what carries over, what is new, how the two compare side by side, and how much of it a given system needs.

## What carries over from MLOps

If your team already runs machine learning in production, most of its habits still apply. Our guide to [what MLOps is](/insights/what-is-mlops) covers them in full. In brief:

- **Versioning.** Every artifact that affects the output gets a version, and every output can be traced back to the versions that produced it.
- **CI/CD.** Changes go through automated tests before release. Google Cloud's widely cited MLOps guide treats [CI/CD pipeline automation as its highest maturity level](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning), above manual work and pipeline automation.
- **Staged release.** A change reaches a small share of traffic, or a shadow environment, before it reaches everyone.
- **Monitoring.** You watch the system in production, since a test suite only covers the cases someone thought of.
- **Rollback.** The previous version stays deployable, and going back to it is a routine step.
- **Ownership.** Each part of the system has a named person who is told when it breaks.

The deeper lesson carries over too. The same Google Cloud guide, adapting the 2015 paper [Hidden Technical Debt in Machine Learning Systems](https://papers.nips.cc/paper/5656-hidden-technical-debt-in-machine-learning-systems), points out that only a small fraction of a real-world ML system is the ML code. With a language model that fraction shrinks further, because you may write no model code at all. Nearly all of the system is the plumbing around the model, which is the part operations practice covers.

## How is LLMOps different from MLOps?

Six things change. Each one moves work to a place where an MLOps team might not be looking.

### The model belongs to someone else

In classic MLOps you train the model, and it changes when you retrain it. With a hosted language model, the provider decides when the model goes away. At the time of writing, Anthropic's documentation says it gives [at least 60 days' notice before retiring a publicly released model](https://platform.claude.com/docs/en/about-claude/model-deprecations), and that requests to a retired model fail. OpenAI's deprecation page states [at least six months for generally available models](https://developers.openai.com/api/docs/deprecations), says the period can be shorter for safety or compliance reasons, and gives preview models much shorter notice, such as two weeks.

So every LLM system carries a migration it did not schedule. The practical response is to name the exact model version in configuration, track the provider's retirement dates, and keep an evaluation set ready so a replacement can be judged on your own tasks well before the old model stops answering. A prompt tuned for one model often needs rewriting for the next, so budget engineering time for each migration.

### Prompts, indexes and guardrails become versioned artifacts

In MLOps the main artifact is the trained model. In an LLM system, the behavior also depends on the instructions in the prompt, the documents fetched into it, and the checks applied to the answer. Each of these can change the output as much as a model change, and each needs version control, review and testing.

Retrieval brings a data pipeline of its own. Microsoft's guidance notes that pipelines for [chunking documents aren't part of DataOps in traditional MLOps](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/genaiops-for-mlops), and that search indexes need maintenance to stay fresh and to honor deletion requests such as the right to be forgotten. An index built in March that still holds a withdrawn price list will give a confident, sourced, out-of-date answer.

### Testing needs evaluation sets and graders

A demand forecast can be scored against what actually happened. A paragraph of advice usually cannot be scored with a formula. Testing an LLM system means writing a set of real inputs with answers your own experts agree are right, then grading the system's outputs against them. Our guide to [LLM evaluation](/insights/llm-evaluation) covers how to build one.

Grading comes in three kinds. Code can check anything with a fixed answer, such as an extracted invoice total or valid JSON. A second model can grade open-ended answers at scale. People grade the cases that matter most, and the sample used to check the model grader. That check matters: in a widely cited 2023 paper on model graders, Zheng and colleagues found strong models [reached over 80% agreement with human preferences](https://arxiv.org/abs/2306.05685), about the level humans reach with each other, while also showing biases toward a particular answer position, toward longer answers, and toward their own outputs.

### Cost moves from training to every request

A classic model is expensive to train and cheap to run. A hosted language model has no training bill for you, and charges for every request by the number of tokens read and written. Output usually costs more: one provider's price list charges [five times as much per output token as per input token](https://platform.claude.com/docs/en/about-claude/pricing) for every model it listed at the time of writing.

Picture an internal assistant answering 2,000 questions a working day. The prices below are invented for illustration. Each request sends 1,000 tokens of instructions, five retrieved passages of 900 tokens each, and a 500-token question, for 6,000 input tokens. Each answer is 400 tokens.

| Per day, at $3 per million input tokens and $15 per million output | Five passages | Fifteen passages |
| --- | --- | --- |
| Input tokens per request | 6,000 | 15,000 |
| Input cost | $36 | $90 |
| Output cost | $12 | $12 |
| **Total per day** | **$48** | **$102** |
| **Per question** | **$0.024** | **$0.051** |
| Per month, 22 working days | $1,056 | $2,244 |

The right column is what happens when someone raises the number of retrieved passages from five to fifteen to fix one hard question. No code changed, and the bill more than doubled. This is why cost belongs in the release check beside quality, and why it should be reported per task, so the change shows up before the invoice does.

### New failure modes

The [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/), in its 2025 edition, is the standard list of what goes wrong. Several entries have no close equivalent in classic MLOps:

- **Prompt injection (LLM01).** Text the model reads can change what it does. OWASP notes that injected instructions can arrive [indirectly, from external sources such as websites or files](https://genai.owasp.org/llmrisk/llm01-prompt-injection/), and that retrieval and fine-tuning do not fully mitigate it.
- **Sensitive information disclosure (LLM02).** Private records placed in the context can come back out [through the model's output](https://owasp.github.io/www-project-top-10-for-large-language-model-applications/2_0_vulns/LLM02_SensitiveInformationDisclosure.html), to a user who should not see them.
- **Excessive agency (LLM06).** A model connected to tools can take damaging actions. OWASP traces this to [excessive functionality, permissions or autonomy](https://owasp.github.io/www-project-top-10-for-large-language-model-applications/2_0_vulns/LLM06_ExcessiveAgency.html).
- **Misinformation (LLM09).** OWASP describes [false or misleading information that appears credible](https://owasp.github.io/www-project-top-10-for-large-language-model-applications/2_0_vulns/LLM09_Misinformation.html), made worse by overreliance, when users trust the output without checking it.
- **Unbounded consumption (LLM10).** Uncontrolled use can cause [economic losses as well as service degradation](https://owasp.github.io/www-project-top-10-for-large-language-model-applications/2_0_vulns/LLM10_UnboundedConsumption.html), because each request has a price.

Each of these needs a test case in the evaluation set and a control outside the prompt, such as permission filters at retrieval and spending limits at the provider account.

### Latency and rate limits

A classic model served on your own hardware answers in milliseconds, and its capacity is the capacity you provisioned. A hosted model takes seconds to write a long answer, and the provider caps your usage. One provider measures its limits in [requests per minute, input tokens per minute and output tokens per minute](https://platform.claude.com/docs/en/api/rate-limits), returns an HTTP 429 error when any of them is exceeded, and can also reject a sharp increase in usage while you are still under those limits.

That changes how jobs are written. A nightly run over 50,000 documents needs to spread its requests, back off when told to, and resume where it stopped. A screen where a person waits needs a timeout and a fallback. Microsoft's guidance lists [latency, token usage and 429 errors](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/genaiops-for-mlops) among the operational metrics to track.

## LLMOps vs MLOps side by side

| Aspect | MLOps | LLMOps |
| --- | --- | --- |
| Main thing you ship | A model you trained | An application around a model you usually rent |
| When the model changes | When you retrain it | When you choose to, or when the provider retires it |
| What gets versioned | Data, features, code, model | Prompts, retrieval settings, index contents, checks, model version, code |
| How it is tested | Accuracy metrics on held-out data | Evaluation sets graded by code, by a second model and by people |
| What is monitored | Prediction drift, input data quality, latency | Answer quality, grounding, refusals, tokens, latency, 429 errors |
| Where cost sits | Training runs and serving hardware | Tokens on every request, at inference |
| Typical failure | A wrong number, often caught by a downstream check | A fluent wrong answer, or an action the model should not have taken |
| Main security concern | Access to training data and the model | Prompt injection, data leaking through context, tool permissions |
| Who is involved | Data scientists, ML engineers, platform engineers | Software engineers, data engineers, domain experts, a data scientist reviewing evaluation |

If you fine-tune or train a language model yourself, the left column applies to that part of the work as well. Microsoft's guidance makes the same point: fine-tuning [should use your existing MLOps investments](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/genaiops-for-mlops).

## The shape of an LLM system, part by part

Most LLM applications, from a document summarizer to an agent, are built from the same six parts. Each needs something different from operations.

| Part | What it does | What it needs |
| --- | --- | --- |
| Prompt | Instructions, examples and the slots where the question and context go | Source control, review, a run of the evaluation set before release, and the old version kept |
| Retrieval | Finds the documents or records to put in the context | A pipeline to build and refresh the index, deletions that actually delete, permission filters applied when records are fetched, and its own test: did the right passage come back? |
| Model call | Sends the assembled text to the model | A pinned model version, timeouts, retries with backoff, a token limit per request, and a fallback when the model is slow or unavailable |
| Tools | Lets the model look things up or take actions | The fewest tools that do the job, the narrowest permissions, a person's confirmation before anything irreversible, and a log of every call |
| Checks | Validates the answer before anyone sees it | Tests of their own, since a check that blocks good answers is also a failure, and a measured rate of how often each one fires |
| Logging | Records what happened on each request | The question, the passages fetched, the prompt and model versions, tokens, latency, the answer and any feedback, with access rules and a deletion date, because traces hold private text |

Retrieval quality deserves separate measurement. When an answer is wrong, the first question is whether the right passage was fetched. If it was not, no amount of prompt work will fix the answer, and the problem belongs to whoever owns the index.

## Who owns what

In a classic ML system, a data scientist usually owns the model and a platform team owns serving. An LLM system spreads the work more widely, and it helps to write the split down:

- A **software engineer** owns the application that assembles the prompt and calls the model.
- A **data engineer** owns the index pipeline, its freshness and its deletions.
- A **domain expert** owns the answers in the evaluation set, since they are the person who knows what correct looks like.
- **Someone with evaluation training**, often a data scientist, reviews how the grading is done. Microsoft's guidance warns that teams can run into trouble when they [omit data scientists from evaluating prompting and RAG work](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/genaiops-for-mlops).
- A **budget owner** holds the provider account, the spending limit and the retirement calendar.

In a small team, one person may hold three of these roles. That works if each role is still named, so it is clear who gets the alert when costs jump or an index stops refreshing.

## Do you need LLMOps?

How much you need depends on who reads the output, how many people use it, and what the system can do on its own. Here are three cases.

| Case | What is enough |
| --- | --- |
| An internal summarizer used by five people, who read each summary against the source | A pinned model version, the prompt in source control, 20 to 30 test documents re-run when the prompt or model changes, a monthly spending cap, and a basic log |
| An assistant answering staff or customer questions from your records | All of the above, plus an evaluation set of a few hundred real questions including ones it should decline, tracing per request, access rules at retrieval, cost per task, and a staged release for each change |
| An agent that can update records or send messages | All of the above, plus narrow tool permissions, human confirmation for irreversible steps, injection tests in the evaluation set, and someone reading traces every week |

The five-person summarizer does not need model graders, canary releases or a monitoring dashboard. Its users are the quality check, and the cost of a bad summary is a minute of someone's time. Spending heavily on operations there would be waste. Take it seriously again if the summaries start going to people who cannot see the source, or if usage grows from five people to five hundred.

The opposite mistake is easy to make without noticing: a system that started as the first case and became the third one feature at a time, with operations still sized for five readers.

## Where to start

Begin with the evaluation set, because every other practice depends on it. Fifty real examples with agreed answers will tell you whether a prompt change helped, whether a new model version is safe to adopt, and whether a cheaper model will do. Then add tracing, so you can see why a given answer went wrong, and cost per task, so you can see what it cost.

Kaaldarshi builds these systems mostly in-house and deploys them into the client's own cloud account. Work starts with a pilot of a few months on one real task, and the team that built the system keeps running it for the length of the contract, typically one to five years or more. Prompt versioning, evaluation and tracing are part of how that team works. Our [LLMOps services](/solutions/platform-operations/llmops) page describes the approach, and [MLOps](/solutions/platform-operations/mlops) covers the classic models that often sit beside a language model in the same system.

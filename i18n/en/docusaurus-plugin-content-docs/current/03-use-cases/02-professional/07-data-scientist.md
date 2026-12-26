---
title: Data Scientist
description: Use the Data Analyst agent to assist with user behavior analysis, predictive modeling, operational monitoring and experiment evaluation.
keywords: [Data Science, User Behavior Analysis, Predictive Models, Operational Monitoring, Visualization]
image: /img/use-cases/covers/cover-data-scientist.jpg
---

# Data Scientist

## Investigate a drop in active users

Define an active user and the time window. Compare cohorts, releases, and campaign dates, then ask for evidence and missing data for each hypothesis.

| Step | Details |
|-----------|----------------|
| When to use it | User churn rising, conversion declining, A/B experiment results unclear, operational strategy needs review |
| What to prepare | Behavior logs, user profiles, channel sources, version changes, experiment groups and business hypotheses |
| Common difficulties | Reasons behind metric changes unclear; different teams have different explanations; lack unified analysis framework |
| What to delegate | Ask an agent with appropriate tools to verify definitions, assist funnels, segmentation, anomaly detection, and conditional baseline modeling, and organize testable hypotheses |
| What to review | The team reviews samples, calculations, hypotheses, experiment suggestions and monitoring metrics before deciding product or operational actions |

## Before and After

| Step | Manual | With DesireCore |
|------|--------|-----------------|
| Hypothesis | Separate team explanations | Assess hypotheses using funnels, cohorts and comparisons; list missing evidence |
| Features | Construct and query manually | Propose features and check time cutoffs, permissions and leakage |
| Modeling | Train and evaluate baseline | Train in available environment and verify actual metrics; mark unrun work |
| Reporting | Prepare charts and conclusions separately | Organize evidence, hypotheses and recommendations for review |
| Experiment | Design groups and sample size | Estimate using baseline, minimum detectable effect, significance and power assumptions |

This describes workflow, not measured timing or accuracy.

## Recommended Agent

Choose an installed **Data Analyst**-type agent with appropriate computation, data and chart capabilities. Verify authorization, execution environment and available libraries. Models and monitoring require actual training, configuration or deployment and validation; they are not automatically active services.

## Complete Conversation Example

This fictional behavior analysis illustrates denominators and hypotheses, not actual user data, industry benchmarks or measured model results.

```
You: Use the fictional aggregates below to investigate app churn, separating observations from hypotheses.
    [Example inputs, not real logs]
    Total registered users 50,000; MAU 32,000 and flagged churn count 3,200 for one month.
    Separate registration cohort of 1,000; counts reaching each step in order within 30 days of registration:
    1,000, 780, 450, 320, 80.
    Separate feedback sample of 100 responses (multiple selections allowed):
    35 mention long onboarding, 28 entry, and 22 perceived value.
    Mean onboarding completion time for completers: 8 minutes.
    In a homepage sample of 100, 68 stayed over 30 seconds without action;
    in a first-use sample of 100, 72 left without using the core feature.
    Separate group summary for 1,000 users: 80 averaged 30+ daily minutes,
    240 used the app 3+ times per week without paying, and 180 had not logged in for 7 days.
    Groups may overlap; real observation windows and segment definitions would need verification.

Data Analyst: Conducting user behavior analysis...

        User Overview
        - Total users: 50,000
        - Monthly Active Users (MAU): 32,000, 64% of registered users (32,000/50,000)
        - Churn count this month: 3,200 (6.4% of total users; do not treat as churn rate until churn definition and eligible starting population are established)

        User Journey Funnel (same cohort of 1,000, each measured for 30 days after registration,
        sequential steps; percentages use registered cohort denominator)
        Registration → First Use → Activation → Retention → Payment
        100%    78%       45%    32%    8%

        Funnel Drop-Off (not monthly churn rate)
        Registration → First Use: 22% did not reach next step (1−78/100)
        First Use → Activation: about 42.3% did not reach next step (1−45/78); no industry benchmark supplied

        Churn Hypotheses to Verify
        1. Onboarding may be too long (35 of 100 fictional feedback responses mention it; verify real representativeness and response method)
           Example mean completion 8 minutes; 3–5 is a candidate experiment target, not proven optimum
        2. Core feature entry may be unclear (28 of 100 fictional feedback responses mention it)
           In the fictional homepage sample, 68 of 100 stay over 30 seconds without action; loading or tracking issues could also explain this
        3. Users may not perceive value on first use (22 of 100 fictional feedback responses mention it)
           72 of 100 in the fictional first-use sample leave without core-feature use; association is not causation

        User Segmentation
        High-duration group (80/1,000, 8%): 30+ minutes daily usage, not evidence of actual payment value
        Active non-paying group (240/1,000, 24%): 3+ times weekly without paying; not evidence of purchase intent
        Candidate risk group (180/1,000, 18%): not logged in for 7 days. Verify group denominators, overlap and window; do not infer personal intent

        Prediction: not run. No training/holdout data or tested model supplied;
        no basis for a next-month churn forecast or an improvement estimate.
        Use time-based splits, holdout validation, baseline comparison and randomized experiment to separate prediction and causal effect.

You: Can you give a priority-ranked improvement plan?

Data Analyst: Candidate improvement priorities (impact, cost, experiment and risk to verify):
        P0: Test hypothesis of shorter onboarding
        P1: Add core feature guidance on homepage
        P2: Design first-use reward mechanism
        P3: Design an authorized opt-out-capable re-engagement experiment; verify audience and outreach permission, do not send directly
        ...
```

## Key Steps

1. **Define Business Problem** — First clarify whether it's churn, conversion, retention, payment or activity problem
2. **Organize Event Definitions** — Use authorized, minimized or de-identified data; check event names, timestamps, channels, versions, experiment groups, and fix cohort/window definitions
3. **Build Funnels and Segmentation** — Break down changes by new/returning users, channels, devices, versions and behavior depth
4. **Form Testable Hypotheses** — Match hypotheses like "onboarding too long" or "entry not obvious" with data evidence
5. **Build Models and Monitoring** — Split training/validation by time, prevent future-data leakage, record baseline, observed metrics and coverage. Design randomized groups, primary metric, minimum detectable effect, sample-size assumptions and stopping criteria; verify actual experiment execution within authorization. For scheduled monitoring, check its real configuration, run results and metric period; registration is not execution
6. **Output Action Priority** — Sort by impact scope, implementation cost, verification cycle and risk

## Final Deliverable

A user behavior analysis report containing data definitions, funnel analysis, churn hypotheses to validate, user segmentation, conditional predictive model draft (mark untested work), monitoring metrics and prioritized experiment suggestions.

:::tip Best Practices
- Completeness alone does not assure accuracy. Use only authorized necessary events, times and device fields; check missingness, bias and denominators
- Start with global analysis to understand the overall situation, then dive deep into specific issues. Avoid getting into details from the start
- Analysis results should translate into executable product improvements—have the agent prioritize by impact scope, implementation cost and verification method
- User behavior analysis shouldn't jump directly to "reasons"—first confirm tracking definitions, version changes and sample composition are stable
:::

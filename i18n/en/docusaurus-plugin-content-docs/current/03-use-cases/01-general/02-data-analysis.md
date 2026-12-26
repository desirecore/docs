---
title: Data Analysis
description: Use the Data Analyst agent to clean spreadsheets, calculate metrics, generate charts and organize analysis conclusions.
keywords: [Data Analysis, Reports, Visualization, Trend Prediction, Data Analyst]
image: /img/use-cases/covers/cover-data-analysis.jpg
---

# Data Analysis

## Investigate a change in sales

Provide a sales table the agent can actually read, and specify the periods to compare. Check coverage, metric definitions, and cleaning results before breaking down results by region or product; separate measured changes from hypotheses.

| Step | Details |
|-----------|----------------|
| When to use it | Weekly meeting, business review, abnormal metrics review, boss suddenly asks about a business fluctuation |
| What to prepare | CSV/Excel data, metric definitions, target values, historical comparison periods, business context |
| Common difficulties | Data cleaning, metric definitions, chart selection and anomaly attribution all pile together, very time-pressured |
| What to delegate | Data Analyst first does data overview and definition confirmation, then generates charts, comparisons and preliminary explanations by question |
| What to review | User gets metric tables, charts and conclusion hypotheses that support discussion, then decides which ones go into the report |

## Recommended Agent

**Data Analyst** — Suitable for data cleaning, statistical analysis, trend comparison, anomaly detection and visual report generation. Provide files in commonly used formats such as CSV, Excel or JSON, and first check that the current instance can read the files, use the required analytical tools, and produce results.

## Teaching First: Master Your Business Metrics

> Every company calculates GMV, conversion rates and other metrics differently. Explain your definitions first. The following rules are fictional company conventions, not DesireCore default definitions.

### Teaching Rules

```
You: These are our team's reporting rules. Save them within the authorized
     scope for future use and tell me where they were saved.
     1. Net GMV = sales amount minus refunds; exclude cancelled orders
        and avoid deducting a refund twice.
     2. Conversion rate = Order UV / Visit UV; do not calculate when
        Visit UV is zero or missing.
     3. Day-over-day change = (current day - previous day) / previous day;
        do not calculate if the prior value is zero or missing.
        Flag absolute changes above 20% in red.
     4. Preferred sources: sales from Business Platform, users from Data Warehouse.

Data Analyst: My understanding is to clean valid orders first, then calculate
              net GMV, conversion rate and day-over-day changes. Mark results
              as unavailable when a comparison period or valid denominator is missing.
              I'll report the actual save location and result. Please check the rules.

You: Correct. Check the save result, then use my weekly report template.
     [Provide E-commerce_Weekly_Report_Template.xlsx]

Data Analyst: If I can read the template, I'll summarize the intended report
              structure and distinguish reusable formatting from example data.
              Check the format and definitions against a new sample before reuse.
```

Check the agent's understanding, actual save location and saved content, then use a new sample to check whether later tasks actually load the rules and template correctly. Restate important metric definitions for each analysis when needed.

## Complete Conversation Example

This is fictional calculation practice, not a real uploaded file or model execution. Assume the Q4 data has already been cleaned using the net GMV definition: 15,234 valid orders, CNY 25.8 million net GMV, with regional totals of 9.8, 7.2, 5.8 and 3.0 million. Assume net GMV on December 24 and 25 is CNY 120,000 and 80,000 respectively. No Q3 data, prior-year period, regional targets or customer details are supplied.

```
You: Help me analyze Q4 sales and understand regional performance and trends.
     Here are fictional cleaned aggregates, not an actual business file.

Data Analyst: Calculated from the supplied Q4 aggregates:
        - Net GMV: CNY 25.8 million
        - Valid orders: 15,234
        - Average order value: 25,800,000 / 15,234 ≈ CNY 1,693.58/order
        - Q3 growth, year-on-year growth, and regional target attainment:
          missing comparison data and targets; not calculated

        Regional net GMV (share of Q4 total)
        1. East China: 9.8M / 25.8M ≈ 37.98%
        2. South China: 7.2M ≈ 27.91%
        3. North China: 5.8M ≈ 22.48%
        4. West China: 3.0M ≈ 11.63%
        Regional amounts sum to CNY 25.8M; shares sum to 100.00% after rounding.

        Possible anomaly
        December 25 was CNY 40,000 lower than December 24.
        Day-over-day = (80,000 - 120,000) / 120,000 ≈ -33.33%,
        exceeding the example 20% threshold. Check date coverage, export
        scope and refund/cancellation handling before concluding a business anomaly.

You: West China has the smallest share. Does it mean it missed its target?
     How should we investigate?

Data Analyst: We cannot tell. West China's 11.63% share is not a target shortfall.
        Please supply:
        - West China Q4 target and comparable Q3/prior-year data: calculate
          target attainment and changes.
        - Orders, net GMV, prices and promotions by product/channel: break down changes.
        - Anonymous customer IDs, first/repeat purchase definitions and
          data for the relevant periods: analyze acquisition and repeat purchases.
        To test a competitor-promotion explanation, obtain verifiable market-event evidence.

        The supplied data only supports Q4 regional shares and the two-day
        change signal. Check calculation details, inputs actually read and rules
        actually loaded; if there is an execution receipt, inspect its inputs,
        tool results, status and outputs. This example is not a real receipt.
```

## Key Steps

1. **Define Business Question** — Specify the question, e.g., "which region dragged down sales targets", and provide comparable regional targets
2. **Confirm Metric Definitions** — Identify unique order IDs, amount/refund/cancellation status, date, region and product fields. Provide comparable baselines, targets and customer details before calculating related metrics
3. **Data Health Check** — Check columns, missing values, duplicate orders, anomalies, category and date coverage; preserve the original data and provide a before/after cleaning comparison
4. **Explore and Compare** — Break down using available fields, reconcile regional sums and order definitions against the total, and check rounding. Do not calculate changes without baselines
5. **Form Verifiable Conclusions** — Write conclusions as "phenomenon + data evidence + possible causes + next verification steps", avoid just giving subjective judgments

## Final Deliverable

A reviewable analysis report with coverage, cleaning comparison, formulas and calculations, charts, evidence-backed conclusions and hypotheses requiring verification. Check the actual saved report and calculation sheet before reporting.

:::tip Best Practices
- Ensure clear column names before uploading (e.g., "Sales Amount" instead of "col_1") so the agent can better understand data meaning
- The more specific your analysis requirements, the more precise the results. "Analyze sales trends" is less effective than "Compare Q3 and Q4 growth rates by region, identifying the fastest and slowest growing regions"
- If the data volume is large, have the agent do a data overview first, then dive deeper into directions of interest
- When batch analyzing multi-department data, first confirm all spreadsheets use the same metric definitions and time range, then have the agent process in parallel
- Don't skip data health checks. Many "business anomalies" actually come from empty values, duplicate orders, definition changes or export scope inconsistencies
:::

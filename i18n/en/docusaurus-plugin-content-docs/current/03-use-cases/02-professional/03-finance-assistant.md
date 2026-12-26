---
title: Finance Assistant
description: Use the Finance Assistant agent to assist with budget preparation, expense review, report organization, and cost analysis.
keywords: [Finance Assistant, Budget Preparation, Expense Review, Financial Reports, Cost Analysis]
image: /img/use-cases/covers/cover-finance-assistant.jpg
---

# Finance Assistant

## Check expenses against policy

Provide the applicable policy and claims. First verify the version, period and claims actually read, then ask for exceptions by category, including missing receipts, spending above limits, and items for finance to review.

| Step | Details |
|-----------|----------------|
| When to use it | Month-end expense review, quarterly budget preparation, expense overrun analysis, departmental cost analysis |
| What to prepare | Historical budgets, actual expenditures, business plans, expense policies, invoices, and approval records |
| Common difficulties | Policy details are intricate, documents are numerous, over-limit reasons and missing materials require line-by-line review |
| What to delegate | Finance Assistant checks expenses against policies, summarizes over-limit items, missing invoices, budget variances, and adjustment suggestions |
| What to review | Finance staff receives a budget draft or review report, then handles exceptions and approval opinions |

## Recommended Agent

**Finance Assistant** — Suited for budget estimation, expense policy compliance, report archiving, cost analysis, and anomaly flagging.

## Teaching First: Teaching the Agent Your Financial Policies

> Every company's reimbursement standards are different. Explain the company policies first, verify the actual version and rules in use, then test a sample. These amounts are fictional company rules in CNY, not DesireCore defaults or general reimbursement standards.

### Teach Rules

```
You: First confirm you can read our fictional reimbursement policy, then save the confirmed rules within the authorized scope.
     [Upload Company_Expense_Policy_2024.pdf]
     A few key points to note:
     1. Local transportation: Only accept e-receipts from ride-hailing apps, no paper taxi receipts (mandatory)
     2. Meals: Weekday limit CNY 80/person, client entertainment limit CNY 200/person (mandatory)
     3. Business travel accommodation: Beijing, Shanghai, Guangzhou and Shenzhen max CNY 500/night, other cities max CNY 350/night (mandatory)
     4. Over-limit expenses: Must include a written explanation and department manager approval (mandatory)

Finance Assistant: I'll first check whether the policy can be read, its effective period and version.
                    My understanding: accept only ride-hailing e-receipts for local transport;
                    weekday meals CNY 80/person, client entertainment CNY 200/person;
                    accommodation CNY 500/night in Beijing, Shanghai, Guangzhou and Shenzhen,
                    CNY 350/night elsewhere. Over-limit claims need written justification
                    and department manager approval. Please verify the rules; if saving succeeds,
                    I'll report the actual saved location and content.

You: That's correct. Check the save result and validate with a fictional sample.
```

This is a teaching example. Before preliminary review, confirm that the effective version was actually read, verify saved location and content, and check on a new sample whether the correct rules are actually loaded in later tasks. Supply the applicable policy again after updates or for exceptions.

## Complete Conversation Example

All amounts, policies, claims and business plans below are fictional example inputs in CNY, not actual customer accounts, approval records or financial advice. Budget figures use explicitly supplied historical details and assumptions; sales growth does not automatically determine expense growth.

```
You: Help me prepare next quarter's budget for the sales department. Last quarter's total budget was 1.8M,
    actual expenditure was 1.82M. Next quarter's sales target is 20% growth,
    planning to hire 2 new salespeople. Fictional historical amounts (budget/actual, CNY):
    Personnel 800k/780k, travel 250k/320k, entertainment 150k/180k,
    marketing 500k/450k, office 100k/90k.
    Draft assumptions: existing personnel 780k; two hires, each at 30k/month for two months;
    performance bonus 50k. Travel proposed at 400k (three planned trade shows, itinerary costs pending);
    entertainment 200k, marketing 600k, office 120k. All are proposed amounts, not approved values.

Finance Assistant: Calculate only from the supplied fictional figures and assumptions; don't invent actual expenses.

        Historical Data Reference (Last Quarter)
        | Expense Category | Budget | Actual | Execution Rate |
        |---------|------|------|---------|
        | Personnel Costs | 800k | 780k | 97.5% |
        | Travel | 250k | 320k | 128% |
        | Business Entertainment | 150k | 180k | 120% |
        | Marketing | 500k | 450k | 90% |
        | Office Expenses | 100k | 90k | 90% |

        Next Quarter Budget Draft:

        1. Personnel Costs: 950k
           - Existing team: 780k
           - 2 hires × 2 months × CNY 30k/month: CNY 120k
           - Performance bonus: 50k

        2. Travel: 400k
           - Last quarter actual 320k exceeded the 250k budget by 28%; trade show itinerary costs still pending

        3. Business Entertainment: 200k
        4. Marketing: 600k (proposed; verify event plans and quotations)
        5. Office Expenses: 120k

        Proposed total: 950k + 400k + 200k + 600k + 120k = CNY 2.27M.
        About 24.73% above last quarter's actual 1.82M and 26.11% above its budget 1.8M.

        Risk Alert
        Proposed travel 400k is 60% above last quarter's budget of 250k,
        and 25% above its actual 320k. Verify itinerary, unit costs and necessity before setting the amount.

        Should I organize this draft into a budget application form for review?

You: Recalculate with proposed travel at 350k. Also give a preliminary review of three fictional claims:
     A weekday meal CNY 95/person, receipt provided, over-limit explanation and manager approval missing;
     B local taxi CNY 30, only a paper taxi receipt; C weekday meal CNY 60/person, receipt provided.

Finance Assistant: Proposed travel is reduced from 400k to 350k, all else equal; total CNY 2.22M.
        About 21.98% above last quarter's actual 1.82M. The 50k difference is a budget change,
        not realized savings. Verify alternative itineraries, quotations and department input.

        Preliminary sample recommendations (not approvals):
        A: CNY 15/person above the CNY 80/person limit; written explanation and manager approval pending.
        B: Missing the required electronic receipt; recommend returning for supplementary material.
        C: No excess found for this criterion based on supplied amount and receipt; finance still needs to check.
        If an actual execution receipt is available, inspect inputs, tool results, status and outputs;
        don't treat this fictional example as an approval record.
```

## Key Steps

1. **Define Accounting Scope** — First clarify department, project, period, budget categories, and approval criteria
2. **Align Budget with Actuals** — Compare budget, actual, forecast, and same-period historical data; identify major variances
3. **Explain Variance Causes** — Break down variances into business growth, price changes, one-time expenses, over-limit costs, or accounting differences
4. **Review Policy Compliance** — Check expense documents for invoice types, amount limits, approval chains, and supplementary explanations
5. **Output Approval Recommendations** — Categorize into no issue found yet, materials pending, over-limit requiring approval, or recommended rejection, and list applicable policy clauses. Authorized staff make final decisions

## Final Deliverable

A budget draft or expense review report containing budget-actual variances, calculation basis, over-limit items, missing materials, and items pending confirmation. Check the actual saved report and calculation sheet before delivery; a preliminary review or report is not approval, posting or payment.

:::warning Disclaimer
The Finance Assistant provides supplementary organization and preliminary analysis, and does not constitute professional financial, audit, or tax advice. For major financial decisions, tax filings, and external disclosures, consult qualified professionals.
:::

:::tip Best Practices
- Provide as complete historical data as possible when preparing budgets — then verify key cost assumptions and calculation definitions
- Expense review can be configured with your company's reimbursement standards (such as travel standards, entertainment limits), then verify the effective policy actually loaded and review sample results
- At month-end and quarter-end, have the Finance Assistant compile financial reports with key metrics and anomaly alerts
- During month-end batch reviews, have the Finance Assistant first summarize over-limit items, missing invoices, and items needing supplementary explanations, then have finance staff make final decisions
- Financial analysis should not only look at variance amounts — use verifiable evidence to distinguish temporary expenses, structural changes, revenue growth-driven costs or budget planning bias; leave unconfirmed causes pending
:::

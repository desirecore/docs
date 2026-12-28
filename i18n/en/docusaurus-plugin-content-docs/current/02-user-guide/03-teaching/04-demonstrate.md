---
title: Giving Examples (Demonstrate)
description: Learn how to help your agent understand your intentions and standards more accurately by providing concrete examples and counter-examples.
keywords: [Demonstrate, examples, counter-examples, teaching, pattern recognition]
---

# Giving Examples (Demonstrate)

If "teaching rules" is telling the agent "what should be done," then "giving examples" is letting it refer to material actually available to it, to understand what an approved approach looks like.

## What Are Examples

Examples are specific cases you provide to the agent—work you've done, results you approve of, or negative examples you're dissatisfied with. The Agent can infer patterns from cases in its current context. Providing an example does not mean it has learned to judge every similar task correctly, or that the example will automatically load in every future turn.

You can paste text or provide files, images and references it is permitted to read for this task. Check whether the Agent actually has access to the corresponding content. A thumbnail, filename or path does not prove the model saw the original image pixels or full file. Image activity may also record only a reference or delegated analysis. See [Message Types](../02-conversations/02-message-types.md). Before using real business material, remove customer identities, credentials and other sensitive details unrelated to the demonstration.

:::tip Why Do Rules Need Examples?
For example, you might agree that “penalty fees cannot exceed 20%” for a particular business. This is an illustrative company rule, not a built-in DesireCore rule or general legal standard.

But if you want to teach it "what makes a good review report," it's hard to describe clearly with just rules. Show it a high-quality review report, and identify which format, tone and level of detail it should imitate, and which facts belong only to that case.

**Rules define the applicable boundaries; examples show the expected result. Combine them and test against a new sample.**
:::

## How to Give an Effective Example

### Positive Examples

Show the agent results you're satisfied with. The report, amounts, identifiers and assessment below are illustrative data, not a review or signing authorization for a real contract:

```
You: "This is a contract review report I wrote before. All future review reports should follow
    this format:

    -----
    [Contract Review Report]
    Contract Number: HC-2025-001
    Review Date: 2025-03-15

    I. Basic Information
    Party A: XX Technology Co., Ltd.
    Party B: YY Trading Co., Ltd.
    Contract Amount: 158,000 yuan

    II. Risk Points (2 total)
    1. [High Risk] Clause 8 penalty 30%, exceeds company standard (20%)
       Suggestion: Change to 'not exceeding 20% of contract amount'
    2. [Medium Risk] Clause 5 payment cycle 15 days, below company standard (30 days)
       Suggestion: Change to 'within 30 days after acceptance'

    III. Compliance Items (4 total)
    ✅ Warranty period 24 months (standard: ≥12 months)
    ✅ Confidentiality clause complete
    ✅ Intellectual property ownership clear
    ✅ Dispute resolution clause reasonable

    IV. Comprehensive Evaluation
    Overall risk level: Medium
    Suggestion: Submit for human review after revising 2 risk clauses
    -----"
```

Ask the Agent to infer the following requirements from this example, then check them with another sample:
- What sections the report should include
- Risk points and compliance items listed separately
- Each risk point should be labeled with level and specific suggestions
- The ending should give a comprehensive evaluation

### Negative Examples

Tell the agent what **should not** be done:

```
You: "This kind of review report is bad, don't learn from it:

    -----
    The contract is basically fine, just the penalty fee is a bit high, suggest negotiating.
    Everything else is okay.
    -----

    The problems with this report are:
    - No specific data
    - No risk level labels
    - 'Basically fine' is too vague
    - No specific revision suggestions"
```

:::warning When Giving Negative Examples, Always Explain Why
Giving negative examples without explaining why—the agent may not understand what you're dissatisfied with. Be sure to clearly point out "what's bad" and "how it should be changed."
:::

## Combining Examples with Rules

The most effective teaching method is the **rules + examples** combination:

```
Step 1 (Teach Rules):
You: "When writing weekly reports, use this structure: this week's accomplishments, next week's plans,
    support needed. No more than 5 items per section, each explained in one sentence."

Step 2 (Give Examples):
You: "For example, write it like this:

    [This Week's Accomplishments]
    1. Completed database design for Module A, passed code review
    2. Fixed login timeout issue reported by users (#1234)
    3. Aligned requirements for Feature B with product team, confirmed MVP scope

    [Next Week's Plans]
    1. Start backend development for Module A
    2. Prepare technical solution review for Feature B
    3. Optimize login module performance (target: response time < 200ms)

    [Support Needed]
    1. Design drafts for Feature B haven't come out yet, need to follow up with design team"
```

This way, the Agent can refer to both “what the structure is” (rules) and “what it looks like when written” (examples). Do not treat accomplishments in the sample as facts about the current project.

## Multiple Examples Help Understand Patterns

If one example isn't enough, give several examples from different scenarios to help the agent generalize more universal patterns:

```
You: "Let me show you a few more customer email replies with different styles.
    All of these are mock drafts; none has actually been sent.
    Notice how the tone adjusts based on the situation:

    Situation 1: Customer complaint (tone should be sincere, action should be quick)
    'We sincerely apologize for the inconvenience. We will first check the handling status,
     and the response timing will depend on the confirmed arrangements.'

    Situation 2: Customer inquiry (tone should be professional, information should be complete)
    'Thank you for your inquiry. Regarding XX product pricing, there are currently three options:
     Plan A... Plan B... Plan C...
     You can choose based on actual needs. If you need a detailed comparison, I can organize it for you.'

    Situation 3: Customer praise (tone should be humble, guide to next step)
    'Thank you for your recognition. This is the result of our team's joint efforts.
     If there are confirmed improvements, we will communicate through the agreed channel.'"
```

Use the three mock situations to check whether the Agent can infer the **pattern**: adjust reply tone to the situation instead of copying a fixed template. Actual sending, price or delivery commitments and staff arrangements still require factual grounding and actual authorization; examples are neither execution results nor approvals.

## Best Practices for Giving Examples

| Practice | Explanation |
|----------|-------------|
| **Combine positive and negative** | Give positive examples to show "what should be done," give negative examples to show "what should not be done" |
| **Label key points** | Clearly indicate in the example which parts are critical |
| **Cover boundaries** | Give examples of both routine and edge cases |
| **Progressive escalation** | Start with simple examples, then give complex ones |
| **Explain context** | Tell the agent what background this example was produced in |

If the example is only for the current task, say that it need not be retained long-term. For future reuse, specify the scope and what should be retained. Where memory writing is permitted, personal preferences can be summarized in the current user–Agent relationship memory; only nonprivate reusable knowledge belongs in shared memory. Project material belongs in the working directory; reusable procedures can also be organized into [skill packs](../09-capabilities/04-skill-packs.md). Do not substitute saving an entire customer document for a scoped summary.

For example, after checking the weekly reporting approach above with a fresh sample, make sure the examples and any necessary corrections have already been sent to the conversation before requesting a reusable skill. In the official v10.0.235 release, if the current conversation's **More** menu offers **Create Skill**, select it to send an extraction request to the current agent. Unsent examples or file references in the composer are not sent with this request. Check that the skill draft captures reusable formats, steps, and judgment criteria instead of copying specific project facts from the example. After explicitly confirming it, check the actual save result; sending the request or seeing a draft does not establish that the skill has been created. See [Skills Management — Adding Skills](../06-agents/07-skills-management.md#adding-skills).

:::info Next Step
After giving examples, ask the Agent to restate the reusable criteria, then verify them with a fresh nonsensitive sample. For long-term retention, check the actual write location and content; verify separately whether a new conversation loads and follows them. Prompt preview proves only assembly; inspect actual requests and results separately in [Audit Trail](../11-security/03-audit-trail.md). Go to [Learning Feedback](./05-learning-feedback.md) to learn how to check learning effectiveness.
:::

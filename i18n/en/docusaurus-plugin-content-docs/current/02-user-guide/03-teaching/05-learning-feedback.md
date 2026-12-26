---
title: Learning Feedback
description: Understand the agent's learning feedback mechanism—what it learned, whether it learned correctly, and how to confirm and correct.
keywords: [learning feedback, feedback card, confirm learning, correction, knowledge verification]
---

# Learning Feedback

Every time you teach the agent something new, it gives you feedback—telling you what it learned. This is the key step to ensure teaching quality.

## Learning Feedback Cards

When you teach a rule or give an example, the agent generates a **learning feedback card** summarizing what it understood:

![The agent learned a mandatory rule to flag procurement contract penalties above 20% as high risk.](/img/user-guide/teaching/feedback-card-new-en.svg)

### Information Included in the Card

| Field | Explanation |
|-------|-------------|
| **Type** | Rule / Example / Preference |
| **Topic** | Which domain this knowledge belongs to |
| **Level** | Mandatory / Recommended / Preference |
| **Understanding** | The agent restates what it understood in its own words |
| **Applicable Scope** | In what scenarios this knowledge will be used |
| **Source** | Which conversation it was learned from |

## How to Confirm Learning is Correct

After seeing the feedback card, you have three choices:

### Confirm Correct

If the agent's understanding matches your intention, click "Correct." This knowledge will be formally written into the agent's behavior manual.

```
You: [Click ✓ Correct]
Agent: "Okay, this rule has been recorded in the contract review standards. When reviewing contracts in the future,
        I will automatically check the penalty percentage."
```

### Modify Understanding

If the agent's understanding isn't quite right, you can modify it:

```
You: "The understanding is basically correct, but add one point: this rule only applies to procurement contracts.
    The penalty standard for sales contracts is 30%."
```

![The agent updated the penalty limits to 20% for procurement contracts and 30% for sales contracts.](/img/user-guide/teaching/feedback-card-updated-en.svg)

### Undo Learning

If the agent's understanding is completely off, or you changed your mind, you can undo:

```
You: [Click ✗ Undo]
Agent: "Okay, this learning content has been undone. This rule will not be applied."
```

## Correcting Misunderstandings

Sometimes the agent may demonstrate incorrect understanding in subsequent tasks. You can correct it directly:

```
Agent: "[In review report] Clause 5 payment cycle is 25 days,
        below 30-day standard, marked as high risk."

You: "This is wrong. Although 25 days is below the 30-day standard, the gap is small,
    it should be marked as 'medium risk' not 'high risk.' High risk is when the gap
    exceeds 50%, like a payment cycle of only 10 days."
```

![The agent corrected the payment rule to flag shortfalls up to 50% as medium risk and larger shortfalls as high risk.](/img/user-guide/teaching/feedback-card-corrected-en.svg)

## Viewing Learning History

You can view the agent's complete learning record at any time:

- In conversation: **"What have you learned recently?"** or **"List this week's learning record"**
- Browse in the **Behavioral Norms** page of agent settings

Each learning record contains:
- What was learned
- Learning time
- Source conversation
- Current status (Active / Undone / Modified)

:::tip Establish Regular Review Habits
We recommend spending a few minutes regularly (e.g., weekly) checking what the agent has newly learned to ensure everything is on track. Just like regular communication with an apprentice—the earlier you catch problems, the lower the cost of correction.
:::

:::info Next Step
What if you find the agent learned something wrong and need to undo or make it forget? Go to [Undo and Forget](./06-undo-forget.md) to learn the operations.
:::

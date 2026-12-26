---
title: Document Writing
description: Use the AI Copywriter agent to organize ideas, generate outlines, draft project reports and proposal documents.
keywords: [Document Writing, AI Copywriter, Reports, Writing Assistant, Content Creation]
image: /img/use-cases/covers/cover-document-writing.jpg
---

# Document Writing

## Turn notes into a report

Share the minutes, key figures, and intended audience. Review an outline first, then ask for a draft that distinguishes supplied facts from claims awaiting evidence, and leaves placeholders for missing details.

| Step | Details |
|-----------|----------------|
| When to use it | Project review, client report, quarterly summary, proposal review requiring formal materials |
| What to prepare | Project background, key data, meeting minutes, chat conclusions, existing PPTs or spreadsheets |
| Common difficulties | Information scattered, structure undecided, tone and audience unclear, repeated format changes time-consuming |
| What to delegate | AI Copywriter first organizes outline, then generates drafts by chapter; data or charts can be delegated to Data Analyst when needed |
| What to review | Person in charge receives a reviewable document draft, then supplements facts, sets conclusions, adjusts tone |

## Recommended Agent

**AI Copywriter** — Suitable for reports, proposals, announcements, marketing copy and other text tasks; generates drafts according to your specified audience, tone and template.

## Complete Conversation Example

This is a fictional project example. “40% performance improvement” and “two weeks early” are statements supplied by the example user, not results independently measured by the system. Their definitions, acceptance records, and module details still need verification.

```
You: I need to write a Q4 project summary report. The project is "Customer Management System Upgrade",
    mainly completed refactoring of three modules, performance improved by 40%, delivered 2 weeks ahead of schedule.

AI Copywriter: Okay, let me help you plan the structure of this report. Based on the information you provided,
        I suggest the following outline:

        I. Project Overview
        - Project background and objectives
        - Key metrics (40% performance improvement, 2 weeks early)

        II. Completed Work
        - Module A refactoring: specific improvements
        - Module B refactoring: specific improvements
        - Module C refactoring: specific improvements

        III. Key Achievements
        - Performance data comparison (before vs. after refactoring)
        - Delivery timeline analysis

        IV. Lessons Learned
        - What went well
        - Areas for improvement

        V. Next Steps

        Does this structure work for you? Which parts need adjustment?

You: The outline looks good. Please help me expand the "Completed Work" section,
    the three modules are User Management, Order System, and Data Reports.

AI Copywriter: Here is a reviewable draft of the "Completed Work" section:

        II. Completed Work

        2.1 User Management Module Refactoring
        The user management module was refactored this quarter.
        [To add: specific changes, before/after metrics and acceptance records]

        2.2 Order System Refactoring
        [To add: scope of changes and acceptance findings]

        2.3 Data Reports Refactoring
        [To add: delivery scope and acceptance findings]

        Overall results supplied by you: "40% performance improvement,
        delivered two weeks early" (definition and acceptance records pending).
        I won't assign an overall figure to a single module or invent the technical approach.
        Please provide test reports and change lists for the three modules.

You: Make the tone more formal. Keep the placeholders until I have the test report.

AI Copywriter: I've organized the draft in a formal reporting style and retained
        the pending facts. Review the changes first, then verify the figures,
        comparison baseline, acceptance records and related sections against the report.
```

## Key Steps

1. **Define Deliverable Audience** — First clarify who the document is for: client, boss, review committee, archiving system; different audiences mean different structure and tone
2. **Organize Fact Package** — List project scope, deliverables, timeline, budget, key data, outstanding issues and lessons learned
3. **Review Structure Before Writing** — Confirm chapters cover background, completed work, result comparison, issues and next steps before expanding each section
4. **Complete Evidence Chain** — For each conclusion, add data, screenshots, links or sources; leave unverified claims pending instead of guessing
5. **Review, Save, and Derive Versions** — Inspect each change in the actual document, resolve key evidence gaps, confirm the final text, then save and check the actual file. Derive formal reports, summaries, email or archive versions from verified facts

## Final Deliverable

A well-structured, reviewable draft with verified factual evidence, explicitly pending items, and clear sections. You can ask the AI Copywriter to incorporate new evidence, adjust the tone, shorten the draft, or prepare a presentation version. Check the actual saved or exported file before delivery.

## DesireCore Capabilities Used

- **Super Document**: Open the document that was actually written and view its diffs and review history. Confirming review only records that you saw a change. If necessary, use the available review controls or continue editing to adjust or undo changes, then confirm the final text, save and check the actual file
- **Natural Language Teaching**: Teach report templates, prohibited wording, and writing style to AI Copywriter; verify what was saved and is available for future reuse
- **Multi-Agent Collaboration**: Delegate data, charts, legal clauses and other topics to appropriate agents; confirm the actual outputs and evidence before AI Copywriter integrates them

:::tip Best Practices
- Provide background information, data, timeline and key people in your first communication; minimize having the agent fill in assumptions
- When dissatisfied with a paragraph, point out specific issues like "tone too casual", "lacks data support", "this section doesn't match facts"
- For charts, data conclusions or contract clauses, let corresponding agents process them first in Super Document mode, then have AI Copywriter integrate into the report
- Project summary documents should not just list "what was done"—also include whether scope was completed, timeline/budget deviations, outstanding issues and lessons learned
:::

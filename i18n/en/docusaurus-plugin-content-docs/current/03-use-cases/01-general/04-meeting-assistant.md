---
title: Meeting Assistant
description: Use the meeting assistant to prepare agendas, organize minutes, extract to-dos and follow-up checklists.
keywords: [Meeting Assistant, Meeting Minutes, Agenda, Action Items, Efficiency]
image: /img/use-cases/covers/cover-meeting-assistant.jpg
---

# Meeting Assistant

## Turn meeting notes into action items

Use the previous minutes to prepare an agenda. After the meeting, ask for a list of decisions, owners, and deadlines, with open questions listed separately.

| Step | Details |
|-----------|----------------|
| When to use it | Launch coordination meeting, requirement review, project retrospective, client meeting—any meeting needing pre-meeting preparation and post-meeting tracking |
| What to prepare | Meeting objectives, attendee roles, topics, handwritten notes, authorized audio transcripts, decisions made during meeting |
| Common difficulties | Pre-meeting topics not organized; post-meeting decisions and to-dos mixed together; responsible persons and deadlines easily missed |
| What to delegate | Pre-meeting: generate agenda and items to be decided; post-meeting: organize minutes, to-do list and follow-up checklist |
| What to review | Host gets draft minutes and a task list to confirm; after review, send or sync according to available integrations and authorization |

## Complete Conversation Example

```
You: There's a product launch coordination meeting tomorrow afternoon. Attendees include the product manager, development lead,
    test manager, and operations manager. We'll mainly discuss launch timing and grayscale plan.
    Help me prepare an agenda.

AI Assistant: Okay, here is a draft meeting agenda. The proposed times and options can be adjusted:

        Product Launch Coordination Meeting
        Proposed time: Tomorrow 14:00-15:30 (specific time to be confirmed)
        Location: [To be confirmed]

        Agenda:
        14:00-14:10  Opening: Project progress overview (Product Manager)
        14:10-14:30  Development completion status and outstanding issues (Development Lead)
        14:30-14:50  Testing progress and quality report (Test Manager)
        14:50-15:10  Launch plan and grayscale strategy (Operations Manager)
        15:10-15:25  Discussion: Confirm launch time and rollback plan
        15:25-15:30  Summary: Clarify action items for all parties and deadlines

        Items to be decided:
        1. Launch time choice (Friday afternoon or next Monday morning)
        2. Grayscale proportion (10% → 50% → 100%)
        3. Rollback trigger conditions

        Need any adjustments?

You: The agenda looks good. The meeting is over. I'll send you my notes to help organize the minutes.
    "Decided to launch next Monday. Start with 10% grayscale, observe for 2 hours, if no issues expand to 50%,
    full rollout the next day. Development still has 2 P1 bugs to fix by Friday,
    Testing will work overtime on the weekend for regression. Operations prepare rollback script, complete by Sunday."

AI Assistant: Here is a draft of the meeting minutes based on your notes:

        Meeting Minutes
        Meeting Topic: Product Launch Coordination Meeting
        Date: [Actual meeting date to be confirmed]

        I. Decisions
        1. Launch time: Next Monday (specific time to be confirmed)
        2. Grayscale strategy: 10% → observe 2 hours → 50% → 100% next day
        3. Rollback preparation: Operations prepares a rollback script; trigger conditions and specific plan to be confirmed

        II. Action Items
        | Item | Responsible | Deadline |
        |------|--------|---------|
        | Fix 2 P1 Bugs | Development Lead | Friday |
        | Regression Testing | Test Manager | Weekend |
        | Prepare Rollback Script | Operations Manager | Sunday |

        III. Next Follow-up
        Suggested final check before launch (specific time to be confirmed)

        Please confirm the date, owners, and open items. Would you like a version ready to send?
```

## Key Steps

1. **Pre-Meeting Goal Alignment** — Clarify what the meeting should produce: decisions, proposal review, risk sync or task assignment
2. **Carry Previous Action Items** — Include last meeting's action items, open issues and new topics in the agenda
3. **Distinguish Facts from Decisions** — In notes, separate discussion content, confirmed decisions, unconfirmed questions and risks
4. **Structure Action Items** — For each action item, include the task, one owner, deadline, completion criteria, and dependencies where known; mark missing information as to be confirmed
5. **Post-Meeting Follow-Up Queue** — After confirming the minutes and action items, carry them into the next meeting agenda. To actually send, sync to project tools, or set a reminder, first confirm the integration, destination, and authorization, then check the actual receipt or creation result. A created reminder does not mean a task was completed

## Final Deliverable

A clearly structured meeting minutes draft containing decisions, to-do checklist, responsible persons, deadlines, completion criteria and next follow-up arrangements. Can be further converted to email format, Feishu announcement or project task list.

:::tip Best Practices
- Meeting notes don't need to record every word, but key decisions, responsible persons and deadlines should be as clear as possible
- If you have a meeting transcript you are authorized to use and submit, provide it as source material. This example uses supplied records; it does not mean the Agent has recorded or transcribed the meeting
- Explicitly ask the Agent to remember your preferred minutes format (e.g., "always list to-dos in a table") and check the memory-write feedback. Next time, confirm the preference was actually loaded and used; remind the Agent if needed
- Meeting action items without a sole responsible person and completion criteria easily become "everyone knows but nobody pushes forward" items
:::

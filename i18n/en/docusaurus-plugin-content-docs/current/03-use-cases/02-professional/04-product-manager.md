---
title: Product Manager
description: Use the Product Manager agent to organize requirements, write PRDs, track iterations, and identify project risks.
keywords: [Product Manager, Requirements Document, Iteration Management, Sprint, Project Management]
image: /img/use-cases/covers/cover-product-manager.jpg
---

# Product Manager

## Prepare for a product review

Combine feedback and the current schedule into a requirements list. Ask the agent to flag duplicates, dependencies, and risks. Open a conversation with an agent you are authorized to use and provide selected requirements material. For work recorded on a DesireCore TaskBoard, specify the board, iteration scope, and cut-off time. For another team system, provide an authorized export or first confirm what its authorized connection can read. Let the team set priorities, and mark unreadable records as unknown.

| Step | Details |
|-----------|----------------|
| When to use it | PRD review, Sprint planning meeting, pre-standup progress summary, launch coordination |
| What to prepare | Requirements background, user feedback, PRD template, iteration list with task IDs, update times and statuses, confirmed blockers |
| Common difficulties | User stories unclear, acceptance criteria vague, multiple projects competing for resources, risks discovered too late |
| What to delegate | Product Manager agent generates PRD drafts, breaks down acceptance criteria, summarizes progress, and flags resource conflicts |
| What to review | PM receives review-ready documents and risk lists, then confirms priorities, scheduling, and trade-offs |

## Before and After

| Step | Manual work | With DesireCore |
|------|-------------|-----------------|
| Organize requirements | Gather requests from chats, email and meetings | Structure supplied information as user stories and acceptance criteria |
| Write PRDs | Organize each section using a template | Draft background, features and boundary conditions from supplied material, for review; time depends on complexity and inputs |
| Summarize progress | Ask each developer for updates | Summarize readable task versions, blockers and missing information |
| Identify risks | Discover dependencies late | Flag possible conflicts and risks based on recorded dependencies |
| Prepare review | Assemble the agenda and background manually | Draft topics, decisions and background for owner verification |

## Recommended Agent

**Product Manager role** — Suited for requirements documents, iteration planning, progress summaries, resource conflict analysis, and risk lists. Choose an agent with those capabilities or give your own agent a clear role, rules and permitted resources. A role name does not establish a project-system connection or permission to edit its TaskBoard.

## Teaching First: Teaching the Agent Your Product Workflow

> Every team's iteration process and documentation standards are different. Teach your templates, priority definitions, and acceptance criteria first. The following fictional conversation illustrates how to explain the work; it is not an actual UI receipt or performance test.

### Teach Rules

```
You: Let me teach you our team's product standards:
     [Upload PRD_Template_v3.docx]
     1. User story format: "As a [role], I want [feature], so that [value]" (mandatory)
     2. Priority definitions: P0 = must complete this iteration, P1 = try to complete, P2 = next iteration (mandatory)
     3. Iteration cadence: bi-weekly sprints, Monday planning meetings, Friday retrospectives (preference)
     4. Acceptance criteria: every requirement must have testable acceptance conditions — no vague descriptions like "improve experience" (mandatory)

Product Manager: My understanding:
                  Based on PRD_Template_v3.docx and your workflow notes,
                  Use the uploaded template format when writing PRDs. User stories
                  must follow the "As a... I want... so that..." pattern. Priorities
                  are split into P0/P1/P2 levels. Every requirement must include
                  testable acceptance criteria. Iterations follow a bi-weekly cadence.

You: Correct. Save these four rules for this agent's future PRD work,
     without sharing them with other agents yet. Tell me the write result
     and the scope after saving.
```

Confirming a correct restatement does not establish that the rules were saved. If the rules should be reused, explicitly request saving and check the actual write result, memory scope, and whether anything changed. In a new conversation, ask the agent to restate the saved rules or draft a short section. If it cannot read the template or rules, the write failed, or a later task did not retrieve them, supply the material again or check the saved record first.

## Complete Conversation Example

```
You: [Provide a fictional Sprint-7 task list as of June 10 at 18:00]
     Count tasks by status, name owners, and list blockers.
     Do not estimate the on-time completion probability without workload
     estimates or owner confirmation.

Product Manager: Sprint-7 Progress Report

        Cycle: June 3 to June 14 (Day 6)
        Cut-off: June 10, 18:00 (supplied task list)
        Time elapsed: 6/10 workdays (60%)
        Task completion: 18/24 = 75%, not workload progress or on-time probability

        Task Completion Status
        - Completed: 18/24 (75%)
        - In Progress: 4
        - Not Started: 2

        Individual Progress
        Zhang San (Frontend): All completed 6/6
        Li Si (Backend): 4/5 completed, 1 in progress (auth interface optimization)
        Wang Wu (Backend): 3/5 completed, 2 in progress (including order module refactoring)
        Zhao Liu (Testing): 5/8 completed, 1 in progress, 2 not started

        Check: 6+4+3+5 = 18 completed; 6+5+5+8 = 24 total tasks.

        Risk Warning
        - Order module refactoring is still in progress; owners must confirm assistance
        - Integration testing depends on backend tasks, needs to be prioritized

        On-time forecast: No estimate; remaining workload and confirmed durations are missing.
        Suggestion: Confirm with owners before deciding whether to move a low-priority task.

You: Help me write a requirements document for the "User Tag System".

Product Manager: User Tag System -- Requirements Document

        I. Background
        The operations team needs to perform refined segmentation of users. Currently only manual
        filtering is possible, which is inefficient and cannot update in real-time...

        II. Core Features
        1. Tag creation and management
        2. Automatic tag rule engine
        3. User segment query
        4. Tag data dashboard

        III. User Stories
        As an operations staff, I want to be able to create custom tags and set
        automatic tagging rules for automated user segmentation...

        IV. Acceptance Criteria (examples)
        - An authorized operator saves a valid tag name; the new tag appears in the list.
        - Saving an empty tag name does not report success and shows a validation message.
        - Filtering by a confirmed tag returns only matching user records.

        Decisions needed: duplicate names, automatic rule timing, permission boundaries.
        Draft rules: the supplied user story format, P0/P1/P2 definitions and acceptance criteria.
        Template basis: PRD_Template_v3 supplied in this conversation.
        Next: confirm boundaries and criteria in review before saving an official file.
```

The 75% in this example is calculated by task count, not by workload, schedule, or actual delivery. In a real project, count “completed” according to the status definitions of the selected board or source system. Separately report awaiting-review, blocked, canceled, and unverified tasks where present, and specify scope, cut-off, and denominator. If an agent only reported progress but the required human acceptance has not occurred, retain that status instead of marking the work completed.

In a DesireCore TaskBoard, inspect authorized task details and status; if you are the task delegator, you can set testable acceptance criteria for tasks that need deliverables. The executing agent's self-assessment and evidence are for human review, not proof that the system has judged the work acceptable. A PRD draft is pending review. When asking an agent to actually write a file or update a TaskBoard, check the tool results and actual file or task status. A proposed schedule change is not an applied update.

## Key Steps

1. **Define Problem and Goals** — Clarify user problems, business objectives, success metrics, and non-goals
2. **Break Down User Stories** — Decompose into user stories by role, behavior, and value — don't just pile up feature lists
3. **Define Acceptance Criteria** — Every requirement needs testable conditions, edge cases, and analytics/data requirements
4. **Sync Development Constraints** — Write confirmed dependencies, resource conflicts, technical risks and launch windows into the plan; mark unconfirmed items for decision
5. **Track Iteration Risks** — Review completed items, blockers, scope changes and delay risks using each report's source, scope and cut-off; the last report is not a live status

## Final Deliverable

Possible deliverables include progress reports, PRD drafts, user stories, acceptance criteria, resource allocation suggestions and risk lists. First check the report's sources, cut-off, calculation method and unknowns, and whether the PRD has testable conditions. Before final scheduling, updating task status or publishing externally, confirm team capacity, permissions and business priorities.

:::tip Best Practices
- Have the agent generate progress summaries before daily stand-ups to quickly see completed items, blockers, and pending decisions
- When writing requirements documents, first describe business scenarios and user pain points, then ask the agent to draft user stories and testable acceptance criteria, listing any boundaries you still need to confirm
- When multiple projects run in parallel, have the agent analyze resource conflicts and recommend alternative allocation plans
- During quarterly planning with multiple feature requests, have the Product Manager agent generate PRD drafts for each feature in parallel, then conduct a unified priority review; avoid mixing project materials unintentionally
- PRDs are not better when longer — the key is ensuring engineering, testing, design, and business have the same understanding of "done"
:::

---
title: Concept Map
description: Overview of DesireCore core concepts and how they work together
keywords: [concepts, architecture, overview, DesireCore]
sidebar_position: 0
---

# Concept Map

Use the table below to find out how agents store preferences, share work, and request approval.

## Concept Relationship Diagram

The diagram illustrates relationships between concepts. “Visible, controllable, reversible” describes design goals; the records you can see, runs you can stop, and changes you can recover depend on available evidence, permissions, and checkpoint coverage. Check completed external actions in the corresponding service.

![Digital companion, delegation, AgentFS and three-layer control](/img/concepts/concept-map-en.svg)

## Quick Navigation

| Concept | One-Sentence Explanation | When to Read |
|---------|------------------------|--------------|
| [Naming Philosophy](./naming-philosophy) | The origin and deeper meaning of the DesireCore name | Want to understand the brand |
| [Digital Companion](./digital-companion) | How agents use effective preferences and authorized tools | Choose tasks to delegate |
| [Delegation Model](./delegation-model) | Teaching with rules and examples | Set up recurring work |
| [AgentFS](./agentfs) | Storage for settings, skills, and memories | Locate agent files |
| [Step Types](./step-types) | Fixed steps, model judgments, and human approvals | Choose approval points |
| [Receipt System](./receipt-system) | Review available execution records and verify actual deliverables | Investigate a failure |
| [Self-Evolution](./self-evolution) | How feedback and actually adopted learning shape later work | Correct recurring mistakes |
| [Three Layers of Control](./three-layer-control) | Review records, intervene in runs, and recover some local changes within coverage | Check which changes can be undone |
| [Compute Model](./compute-model) | Models and service providers | Configure a model |
| [Task Orchestration](./task-orchestration) | Split tasks, arrange dependencies, and assign work within the chosen mechanism and permissions | Coordinate multiple agents |
| [Auto Dream](./auto-dream) | Organize related memories; distinguish previews, items awaiting review, and adopted results | Check whether consolidation results took effect |
| [Agent Permission Boundaries](./agent-permission-boundary) | Independent executors use their own effective permissions within the current run scope | Check permissions across agents |
| [Business Ontology](./business-ontology) | Business data, rules, and permissions | Test rules on actual cases |

## Reading Recommendations

- **Delegating your first task?** Start with the [Delegation Model](./delegation-model), then review [controls and recovery](./three-layer-control).
- **Investigating a problem?** Check the [receipt](./receipt-system) and [AgentFS settings](./agentfs), then verify actual files or external service results.
- **Setting up a business workflow?** See the bidding, drawing inspection, and contract examples in [Business Ontology](./business-ontology).

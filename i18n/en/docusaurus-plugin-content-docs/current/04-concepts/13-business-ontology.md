---
title: Defining agent rules with a business ontology
description: Learn how a business ontology unifies objects, relationships, rules, actions, and permissions with AgentFS, Skills, Workflows, multi-agent teams, and governance
keywords: [enterprise ontology, business ontology, ontology-driven AI, FDE, knowledge graph, RAG, AI deployment]
sidebar_position: 13
last-reviewed: 2026-08-23
---

# Defining agent rules with a business ontology

Which contract revision should an agent review? Who can approve edits? Which fields can change after signing? The answers determine which actions the agent can take.

An **enterprise business ontology** describes objects such as contracts and customers, their relationships, the rules that apply to them, and the permissions each action requires. Teams and agents can use these definitions together.

:::info Requirements
Use knowledge graphs, skills, workflows, and approvals to apply these rules. This is an implementation approach, not a claim that every ontology object, data interface, or rule is automatically configured and effective when DesireCore is installed. Available integrations and automated actions depend on supported features, project configuration, and permissions.
:::

## How to define business rules

Choose one task and answer these questions with the people responsible for it.

| Element | Question | Example |
|---|---|---|
| **Objects and state** | What exists in the business world, and what state is it in? | Asset A, contract v3, pending order |
| **Links and evidence** | How are objects related, and where did a conclusion come from? | Owner, upstream dependency, cited standard, source page |
| **Rules and logic** | How should a judgment be made, and which constraints apply? | Approval threshold, review rule, decision tree, calculation |
| **Actions and governance** | What may happen, who confirms it, and how is it recorded? | Generate report, submit review, write back, Human Gate |

A useful shorthand is:

> Semantics enables understanding, logic enables judgment, actions enable execution, and permissions plus evidence enable trust.

## How agents use business data to take action

The business ontology sits between data, knowledge, and execution. It does not replace databases, ERP, CRM, document repositories, or professional systems. It gives information from those systems a consistent meaning and connects it to business action within an authorized scope.

```mermaid
flowchart TD
    accTitle: From business data to actions and feedback
    A[Sources and live data<br/>Documents · Tables<br/>Systems · Events]:::info --> B[Business ontology context<br/>Objects · Links · Rules<br/>Actions · Permissions]:::accent
    B --> C[People and agent teams<br/>Understand · Plan<br/>Assign · Review]
    C --> D[Workflows and actions<br/>Tools · Approvals<br/>Delivery · Write-back]
    D --> E[Results and receipts<br/>Evidence · Exceptions<br/>Human input · Metrics]:::special
    E -. Feedback .-> B
```

Feedback in the diagram means verified feedback can inform a later improvement; it does not mean the ontology is automatically updated after each run. In the released v10.0.228, long-term memory must actually be written within authorized scope. After updating a rule, check its saved location, revision, and scope, then confirm in the next test whether it is actually loaded and followed.

Check two things before starting.

1. **The ontology must remain connected to real sources.** Object state, rules, and evidence need to trace to specific data, document revisions, or systems of record. Retrieved material is not necessarily verified fact. Distinguish original business evidence, confirmed applicable rules, and model-proposed judgments. Flag missing or conflicting evidence explicitly rather than letting the model fill it in.
2. **Actions remain governed.** Understanding an object does not grant permission to modify it. Execution still follows tool grants, file scopes, policy, Human Gates, and audit.

## Ontology, knowledge graphs, and RAG

Choose a tool for the question at hand, or combine them as needed.

| Capability | Core question | Typical output | Boundary when used alone |
|---|---|---|---|
| **RAG / Semantic Retrieval** | Which material is relevant now? | Chunks, citations, summaries | Finds information but does not inherently model complete business state or permitted action |
| **Knowledge Graph** | Which entities exist, and how are they linked? | Entities, relationships, paths, sources | Expresses relationships but may not include process, policy, or action semantics |
| **Business Ontology** | How is the business world defined, judged, and changed? | Objects, links, rules, actions, permissions | Must be maintained with real data, systems, and frontline workflows |
| **Agent Workflow** | How is a goal completed through tasks? | Plans, tool calls, deliverables, receipts | Without shared semantics, cross-system understanding and governance fragment easily |

In combination:

- RAG supplies relevant material;
- the knowledge graph supplies relationships and provenance;
- the business ontology supplies stable meaning, rules, and action boundaries;
- agents plan, collaborate, and execute toward a goal.

## Set up business rules in DesireCore

Use the following features to store rules, assign work, and review results.

| DesireCore capability | Role in an ontology implementation | Inspectable asset or evidence |
|---|---|---|
| [AgentFS](./agentfs) | Store identity, rules, sources, Skills, Workflows, versions, and receipts | Files, directories, Git versions, provenance |
| Memory and knowledge graphs | Connect terminology, object relationships, corrections, and task experience | Memory entries, scopes, links, sources |
| Skills / Decision Trees | Carry expert rules, examples, judgment paths, and acceptance criteria | `SKILL.md`, scripts, rules, test material |
| Workflow | Combine deterministic steps, agent judgment, tools, and exception handling | Node configuration, traces, retries, replay |
| Multi-Agent Runtime | Let research, execution, and review roles use shared meaning within their respective authorized scope and divide work | Delegation, member output, merge and review results |
| Hook / Policy / Human Gate | Constrain high-risk action and system write-back | Policy decisions, approvals, denial, temporary grants |
| [Receipt System](./receipt-system) | Check information, rules, and actions used in the task against actual available records | Inputs, outputs, tool calls, evidence, exceptions; verify external results separately |

:::info Confirm the capabilities your project needs
Files, memory, Skills, and Workflows can organize business context and connect information, rules, and execution steps. If your project needs a dedicated data model, editor, or query interface, specify those requirements in the project plan and check that your chosen tools provide them.
:::

## Test one workflow with your team

A forward deployed engineer (FDE) can work with staff to choose one task, such as checking bid qualifications. List the documents and reviewers together, then test the rules on a real example.

### 1. Work at the operational edge

**Core question:** Who makes which decision under what conditions?

- Shadow a real task instead of documenting only the ideal process;
- map roles, inputs, outputs, systems, exception paths, and risk boundaries;
- record current time, error types, human takeover, and business outcomes.

**Stage output:** workflow map, ownership, inputs and outputs, baseline metrics.

### 2. Model the minimum viable ontology

**Core question:** Which concepts are essential to complete this business chain?

- Define critical objects, relationships, and state;
- collect expert rules, priorities, exceptions, and acceptance criteria;
- list permitted actions, policy conditions, and evidence requirements.

**Stage output:** object dictionary, relationship map, rule inventory, action and policy table.

### 3. Configure the agent workflow

At which step does the agent consult each rule? When should it ask for approval?

- Organize sources, rules, and role boundaries in AgentFS;
- carry judgment and steps through Skills, decision trees, and Workflows;
- connect required tools and define Human Gates, exception handling, and write-back boundaries;
- define responsibilities, handoffs, and review relationships across agents.

**Stage output:** runnable scenario, role split, approval gates, delivery templates.

### 4. Evaluate, release, and iterate

**Core question:** How do we prove value and widen automation safely?

- Use real test sets, boundary cases, and failure categories;
- check object recognition, rule decisions, delivery quality, and reviewer variance;
- observe policy decisions, human takeover, cost, latency, and business results;
- review and update ontology assets using available replay records, receipts, and version comparisons; a receipt does not automatically prove external business success.

**Stage output:** acceptance report, evaluation baseline, operations dashboard, iteration plan.

## Scenario modeling examples

### AI proposal writing

| Dimension | Example |
|---|---|
| Objects | Tender requirements, qualifications, scoring criteria, corporate evidence, chapters, risks |
| Links | Scoring criterion to chapter, qualification to evidence, conclusion to source page |
| Rules | Coverage, qualification fit, format, prohibited claims |
| Actions | Decompose, match evidence, draft in parallel, review risk, deliver Word |
| Human boundary | Commitments, pricing, qualifications, and the final submission require accountable human confirmation |

When tender documents specify mandatory qualifications, check each requirement against valid original evidence. Flag missing or unverifiable evidence for review and explicitly identify confirmed noncompliance; other scoring items cannot make up for mandatory qualifications. This is a modeling example, not an actual eligibility determination.

### Engineering drawing review

| Dimension | Example |
|---|---|
| Objects | Equipment, lines, instruments, loops, sheets, coordinates, revisions, review rules |
| Links | Topology, loop ownership, cross-sheet references, objects to evidence locations |
| Rules | Identifier consistency, topology checks, professional rules, frozen baselines |
| Actions | Recognize, link, compare, produce issue lists and evidence locations |
| Human boundary | Baselines must be frozen first; qualified engineers review and sign off findings |

### Contract review and obligation tracking

| Dimension | Example |
|---|---|
| Objects | Contracts, clauses, parties, obligations, deadlines, amounts, risks, approvals |
| Links | Party to obligation, clause to regulation, risk to approver |
| Rules | Corporate templates, legal requirements, thresholds, missing and conflicting clauses |
| Actions | Review clauses, cite evidence, grade risk, route approval, generate reports |
| Human boundary | Legal judgment, material risk acceptance, and signature remain with authorized people |

## Governance and acceptance checklist

Before launch, run sample tasks and check the following four areas.

### Semantics and evidence

- [ ] Objects, relationships, and state definitions are confirmed by domain experts
- [ ] Ambiguous terminology, field conflicts, and revision differences have explicit handling
- [ ] Critical conclusions trace to a source, revision, page, or coordinate

### Task and quality

- [ ] Test sets include normal cases, boundary cases, and counterexamples
- [ ] Delivery format, business rules, and professional requirements can be checked
- [ ] Differences between AI output and professional review are recorded and classified

### Action and permission

- [ ] Tools, files, data, and write-back follow least privilege
- [ ] High-risk action enters a [Human Gate](./step-types)
- [ ] Dangerous operations can be denied, and sensitive information can be restricted or masked

### Operations and improvement

- [ ] Check the receipts, exceptions, and human takeover records actually available for the task; record missing evidence and external-result verification status
- [ ] Pass rate, failure rate, cost, latency, and business outcomes are monitored
- [ ] Ontology, Skill, and Workflow changes are controlled through versions and evaluation

## Common misconceptions

### “We have a knowledge base, so we already have an ontology”

A knowledge base supplies material. It does not necessarily define object state, business rules, or executable actions. A business ontology exists when people and agents can judge and act against the same governed meaning.

### “The larger the ontology, the better”

Start with one goal. For example, test whether the rules flag expired credentials in past bids. Review missed cases and false alarms before adding more document types.

### “Once we have an ontology, agents can decide everything automatically”

An ontology clarifies decision context. It does not remove risk, professional accountability, or permission constraints. High-risk engineering, legal, and financial conclusions still require qualified and authorized people.

## Industry references

- [W3C OWL 2 Overview](https://www.w3.org/TR/owl2-overview/): standards foundation for ontology languages, classes, properties, individuals, and relationships.
- [Palantir Ontology Overview](https://www.palantir.com/docs/foundry/ontology/overview): public explanation of connecting objects, links, actions, functions, and governance to operations.
- [Palantir AI FDE Overview](https://www.palantir.com/docs/foundry/ai-fde/overview): public workflow for using natural language across data integration, ontology editing, functions, governance, and validation.

These references explain industry methods and do not imply any product affiliation between DesireCore and the publishers.

## Related documentation

- [AgentFS](./agentfs)
- [Task Orchestration](./task-orchestration)
- [Agent Permission Boundaries](./agent-permission-boundary)
- [Hardened, Flexible, and Human-Gate Steps](./step-types)
- [Receipt System](./receipt-system)
- [Enterprise Service Coordination](/use-cases/solutions/enterprise-coordination)

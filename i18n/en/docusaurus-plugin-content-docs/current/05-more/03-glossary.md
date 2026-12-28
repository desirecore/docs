---
title: Glossary
description: Complete definitions of DesireCore core terms, sorted alphabetically
keywords: [terms, glossary, definitions, Glossary]
last-reviewed: 2026-07-22
---

# Glossary

This glossary contains core concepts and proprietary terms in DesireCore, arranged alphabetically.

## A

### AgentFS (Agent File System)
DesireCore's file system layer organizes Agent definitions, rules, skills, knowledge, and other assets as files. Agent and team repositories can be version-controlled with Git. Private user data, run records, credentials, and external working files are not necessarily in an Agent repository; version control is not a complete backup or authorization to read or write.

### Agent
The core entity in DesireCore—a cultivatable, delegatable, and governable digital companion. Not just a chatbot, but an anthropomorphic assistant that accepts delegation, executes tasks, and delivers receipts.

### ASR (Automatic Speech Recognition)
The technology for converting speech to text. DesireCore supports voice input through ASR models from multiple providers.

### Assign (Task Assignment)
An interaction in which the user assigns work to an Agent. Task registration, assignment, claiming, execution, and acceptance are different states; assignment does not mean work has started or finished. Complex work follows applicable planning and permission requirements.

## B

### Business Ontology
A shared definition of business objects, their relationships, rules, and permissions. For example, it can specify which contract fields may change after signing and who approves edits. See [Business Ontology](../04-concepts/13-business-ontology.md).

### BYOK (Bring Your Own Key)
Bring Your Own Key mode. Users supply their own AI provider API key, and model charges follow that provider and account’s billing rules. The BYOK label alone does not establish whether data leaves the device, which protocol proxy is used, or the actual charge.

## C

### Clarify (Ask)
One of the Six Primitives. The agent proactively asks the user when information is incomplete, filling in key conditions required for the task. Good agents confirm before acting, rather than guessing.

### Companion
Short for Digital Companion. Another term DesireCore uses for agents, emphasizing their trait of "long-term companionship and continuous growth."

### Compute
Computing resources needed to run AI models. DesireCore supports personal provider API keys (BYOK), official cloud compute within the supported account and edition scope, and connections to self-deployed model services. An available connection, a selected model, and a successful invocation are different things.

### Confirm
An explicit user decision about an operation. User-required tool approval and a workflow human-approval node are different entry points. Confirming a plan or answering a question does not itself approve an operation; approval does not mean successful execution or expanded permissions.

### Controllable
The second layer of Three-Layer Controllability. Limit operations according to tool permissions, file scope, approval mode, and actual run state; confirm or request a stop where needed. Allow, ask, and deny are outcomes, not three fixed approval-panel settings. Stopping cannot guarantee reversal of external actions that already occurred.

### Core Memory
Non-private knowledge and experience that an Agent can reuse for its users, belonging to that Agent under `agents/<agent_id>/memory/`. It is called shared memory in the Working Memory panel. Persona, standing responsibilities, and behavioral principles have their own files and are not core memory.

## D

### Delegation
Assigning specific work to an Agent to plan and execute within applicable permissions and task constraints, then checking the result and receipt. Acceptance of delegation, a child run starting, result reporting, and actual completion must be verified separately.

### Demonstrate (Show/Give Examples)
One of the Six Primitives. Users help agents learn through imitation and induction by providing examples, counter-examples, or historical materials.

### Diff
A record or display of differences between files or content, useful for reviewing changes individually. Deletions are typically red and additions green; binary, oversized, or inaccessible content may have no complete diff. A preview is not evidence of a successful write.

## E

### Embedding (Vectorization)
The process of converting text to numerical vectors for semantic search and similarity matching. DesireCore supports embedding models from multiple providers.

### Execute (Do)
One of the Six Primitives. The Agent invokes tools and advances work within actual authorization, following steps and requirements explicitly agreed with the user. Starting with the official v10.0.231 release, plans can be saved as needed; a missing plan file no longer blocks other authorized task operations. A Plan does not grant additional permissions.

## F

### FDE (Forward Deployed Engineer)
An engineer who works with domain experts to define decision rules, connect data and tools, and test workflows on real tasks.

### Feedback
User evaluation and correction of execution results. Feedback can guide improvements or proposed changes to rules, skills, and memory; a verbal response does not establish persistent storage or correct behavior in future turns.

### Flexible Step
One of three step types. Steps requiring AI model reasoning, generation, or induction, where the agent has autonomy within the behavioral guidelines framework.

### Forget
Requesting that an Agent forget or remove particular knowledge, memories, or learning outcomes. Check the correct scope, original file, permission, and result. Deleting memory does not delete the original conversation, other copies, or content already sent to external services.

## H

### Hardened Step
One of three step concepts. Work follows defined rules, decision trees, formulas, or templates. Results are generally repeatable when the rules, inputs, and execution environment match, but changes in external data or environment, failures, and side effects can still alter results.

### Heartbeat
A lightweight model check of supplied context and a checklist, reporting an outcome. In released v10.0.228, heartbeat rounds only call the result tool HeartbeatRespond. Actual external inspection, commands, or report generation need appropriately authorized scheduled tasks. A silent heartbeat does not establish that external data was checked.

### Human Gate
One of three step concepts. When a workflow actually has a human-approval node, reaching it waits for a human response. Ordinary tool or command requests determine whether personal confirmation is needed from permissions, approval mode, and run conditions. Rejection, timeout, or skipping does not establish that the user approved.

## I

### Instructions (Standing Instructions)

:::info Effective version
`v10.0.179+` (standing instructions in `instructions.md`).
:::

Optional `instructions.md` at the agent root stores agent-specific stable responsibilities, default work strategies, and delivery standards. It uses ordinary Markdown and loads in full when allowed, without L0/L1/L2 parsing, summarization, or truncation. It grants no permissions. See [File Format Reference](./06-file-formats.md).

## M

### MCP (Model Context Protocol)
Model Context Protocol, an open standard for connecting external tools and data sources. Connection, authentication, tool discovery, authorized invocation, and successful execution are separate states. MCP does not grant extra permissions or make source content trustworthy.

## P

### Persona
The agent's role and expression file (`persona.md`), including communication style, tone, and answer structure. Stable responsibilities and delivery standards belong in `instructions.md`; boundaries and priorities belong in `principles.md`.

### Plan
One of the Six Primitives. Save a versioned plan file as needed to record goals, constraints, steps, risks, and verification. The official v10.0.235 release continues the workflow introduced in v10.0.231: a persistent plan is not mandatory before every task. Plans can be revised through conversation and are not a mode, an actual claim, or execution authorization.

### Principles
The Agent’s behavioral rules file (`principles.md`), recording boundaries, priorities, and when to seek confirmation. Saving a rule does not ensure correct use every turn or expand actual tool or file permissions.

## R

### RAG (Retrieval-Augmented Generation)
A method that retrieves material relevant to the current question and supplies it as context to a generative model. RAG is effective for sources and citations, but it does not inherently define complete business state, rule priority, executable actions, or permission boundaries.

### Receipt
A record of one execution turn; a long task may produce multiple receipts. It can include result status, tool calls, and available summaries, but does not guarantee complete inputs and outputs, retrieval traces, or step classifications. It is not proof that an entire task has been accepted or that external actions can be undone.

### Reflect
One of the Six Primitives. Check results and actual receipts, review deviations, and suggest improvements. Whether an experience should be saved long term, the appropriate scope, the actual write, and subsequent use need separate verification.

### Relational Memory
Private knowledge, agreements, preferences, and experience between the current user and current Agent, under `users/<user_id>/agents/<agent_id>/memory/` relative to the actual AgentFS root. This differs from raw chat history; retrieval depends on scope, validity, authorization, and budget.

### Reversible
The third layer of control. Restore conversations and local files covered by a checkpoint or return to a saved version. Handle external actions such as sent mail and payments in the relevant service.

## S

### Self-Evolution
The ability to update knowledge memories, rules, skills, and other work assets through interaction. Implicit learning, explicit teaching, reflection, and collaboration explain ways of evolving; they are not four separate product modes. This is not retraining the model or a guarantee of automatic accuracy improvements.

### Shared Memory
Shared memory in the Working Memory panel is core memory that the same Agent can reuse for its users. A separate reserved team or workspace `shared` path exists underneath. This does not automatically share all knowledge across a team or multiple Agents; reads and writes still depend on actual permissions.

### Six Primitives
Six interaction patterns for understanding how people and Agents collaborate in DesireCore: Teach, Demonstrate, Clarify, Plan, Execute, Reflect. Combine them as needed; they are not six mandatory steps or product modes.

### Skill
A reusable capability asset with methods, instructions, and optional scripts or reference materials, typically including `SKILL.md`. Installation, enabling, discovery, loading, and actual invocation are distinct states. A skill declaration cannot bypass tool authorization or automatically execute scripts.

### Super Document
DesireCore's collaborative writing feature. Based on a Markdown editor, supporting AI-assisted writing, Diff visualization, item-by-item review, and version history—like Code Review for documents.

## T

### Teach
One of the Six Primitives. The user explains how to do something, why it is done, and exceptions. You can ask for proposed changes before confirming long-term saving. Verify actual rule, skill, or memory writes rather than treating a verbal promise as permanent storage.

### Team Member Lock
The team member lock file `members.lock.json` records observed or verified member commits and versions for checking and diagnostics; it is not a pinned delivery version. Members install and update independently according to their own source declarations. The lock file does not guarantee an identical combination on reinstallation.

### Team Release
Recording a version of the team repository, such as v0.1.1, with release notes and remote synchronization when actually performed. Check local commits, the released version, and the remote push result separately; a successful local release does not guarantee remote publication or installation of all members.

### Team Version Management
Managing the team repository’s organizational configuration, shared rules, and versions separately from individual Agent repositories. A team repository can be synchronized, released, and installed as an independent team copy, but it does not contain all member private data, instance authorizations, or working files, nor guarantee every member sync succeeds.

### Tool
A capability the Agent can invoke, including built-in, MCP, and custom tools. A definition, discoverability within the current scope, loading, authorization, and actual execution are different states. A request or successful load is not proof of completion.

### Tool Registry
A component that loads and manages declared Agent tool definitions. The tools available in the current run are assembled and filtered with built-ins, MCP, plugins, user capabilities, and session constraints. Registration, discovery, and loading do not authorize execution.

### TTS (Text-to-Speech)
Text-to-Speech, the technology for converting text to voice.

## V

### Visible
The first layer of control. Check task status, file changes, and tool calls. Available details depend on the action and recording settings.

## W

### Workflow
A reusable execution unit that organizes multiple steps logically. Supports describing intent in natural language, with agents autonomously orchestrating (Vibe Workflow).

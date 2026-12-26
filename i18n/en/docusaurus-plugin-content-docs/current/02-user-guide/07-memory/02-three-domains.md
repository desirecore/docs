---
title: Three-Domain Memory Explained
description: Understand agent-owned knowledge, user-agent private memory, user profiles and the reserved shared-space scope to identify ownership and permissions.
keywords: [three-domain memory, core memory, relationship memory, shared memory, memory scope]
---

# Three-Domain Memory Explained

Where information belongs depends on who needs it and who may read or modify it. Do not infer visibility from the word "shared" alone.

In v10.0.228, ordinary memory writes use three destinations: **user profile, private memory between a user and an agent, and the agent's own core memory**. Working Memory primarily displays two scopes: Shared (the underlying `core` scope) and Private (the underlying `relationship` scope). The code also recognizes a team or workspace `shared` memory path as a reserved extension, not the same as Shared in this panel.

## Understanding the Three Domains at a Glance

Use the current ownership table below. Do not treat the old diagram's team handbook as an existing general memory feature.

| Ownership | Examples | Current scope |
|------|------|------|
| Stable, objective personal identity information | Name, identity, occupation | User profile |
| Collaboration between this user and agent | Report format preferences, project context, agreements | Private |
| Non-private knowledge reusable by this agent across users | General review knowledge, public coding experience | Shared (underlying core memory) |

<details>
<summary>Older design illustration (historical reference only, not current scope)</summary>

The old diagram's "Core = factory personality" and "Shared = team knowledge across agents" are not the current implementation. Core memory is the agent's own knowledge and can be updated. Shared in the current interface is not automatically shared across agents and does not mean the reserved workspace scope is enabled.

![Older three-domain design illustration, historical reference only](/img/user-guide/memory/three-domains-en.svg)

</details>

## Core Memory

In Working Memory this scope is labelled **Shared**. It belongs to one agent and can hold non-private knowledge and general lessons suitable for reuse across that agent's users, such as:

- Public methods for reviewing a particular type of professional document;
- Experience addressing common technical problems;
- Reusable, non-private domain knowledge.

It is not factory-only data that only a developer may change. When writes are permitted, the agent can learn general lessons and update its own memory. Persona, behavioral principles, standing instructions and skills have their own files or settings; they are not all memory just because they belong to an agent.

For example, a contract review agent can save publicly applicable review knowledge. A particular client's contract arrangements or internal data must not become shared knowledge merely because someone else might find them helpful.

## Relationship Memory

This scope is labelled **Private** in Working Memory. Ownership includes both the current user and current agent. Do not confuse it with private memory belonging to another user or agent.

It can hold collaboration experience that you allow to be saved for future use, such as report format preferences, project context, decisions, commitments and lessons. Eligible conversation content may be automatically retained as knowledge, but not every interaction or entire chat becomes private knowledge files, nor will every conversation necessarily load these memories.

:::tip Memory Types
These are possible information types, not access permissions or mandatory attributes of every memory:

| Type | Meaning | Example |
|------|------|------|
| **preference** | Preferences and habits | I like Markdown reports |
| **fact** | Objective fact | This project uses React |
| **decision** | Decision | Chose option B |
| **commitment** | Commitment | Complete design review by Friday |
| **milestone** | Event | Product v2.0 released |
| **lesson** | Lesson | Check environment configuration before deployment |
:::

Private scope means files are owned by a particular user-agent pairing. It does not guarantee that all local administrators, backups or external model services cannot access data. Actual reads and writes remain subject to identity, accessible directories and operation permissions.

## Shared Memory

This name has two different meanings:

- **Shared in Working Memory**: the agent's own core memory described above, providing reusable knowledge to this agent's users.
- **Underlying `shared` scope**: a reserved team or workspace memory path. The ordinary memory selection and Working Memory panel in v10.0.228 do not display it as a third general scope.

Do not infer from the reserved path that all team members or multiple agents already have access, or assume an explicit confirmation dialog always appears. Other agents' memory, other users' scopes and underlying `shared` memory do not receive the ownership-specific learning-write confirmation exemption. If a write is otherwise allowed, ordinary permissions and approval policy still apply. An exemption check alone grants no read or write permission.

Team materials can be shared through actual configured team or project resources. Before sharing private information, check the target, specific access recipients and authorization rather than relying on the Shared label.

## Three-Domain Comparison Overview

The table lists the three ordinary learning-write destinations in this version and their interface labels. Example paths are relative to the actual AgentFS data root, not a fixed default installation directory.

| Dimension | User profile (profile) | Relationship memory (relationship) | Core memory (core) |
|------|------|------|------|
| Ownership | Current user | Current user + current agent | Current agent |
| File location | `users/<userId>/profile.md` | `users/<userId>/agents/<agentId>/memory/` | `agents/<agentId>/memory/` |
| Working Memory panel | Not a separate third scope | Private | Shared |
| Example | Stable objective identity attributes | Collaboration preferences, project context, agreements | Reusable non-private knowledge across this agent's users |
| Writing | Check user ownership and permissions | Check user and agent ownership and permissions | Check agent ownership, private-content boundary and permissions |
| Lifecycle | Verify accuracy and actual persistence | May change with eligible learning | May change with permitted general learning |

Chat history and knowledge files are different. The conversation system maintains `memory/conversations/`; it is not an ordinary knowledge-memory destination. Saving or deleting a knowledge file does not rewrite the entire chat history.

## Domain Assignment Rules

Ordinary learning first checks profile ownership, then relationship memory, then whether core memory is appropriate.

1. A stable objective attribute of the user? Check the user profile.
2. Experience or preferences about this user working with this agent? Choose private memory belonging to that user-agent pairing.
3. General knowledge without private information that applies to other users of this agent? Check core memory.

When you explicitly say something is for this task only or forbid saving, do not turn it into long-term memory. Plans, project descriptions and deliverables belong in work files. Even when content is suitable for memory, check the actual write instead of relying on a verbal "I remembered it."

:::tip About Memory Migration
Working Memory has no general one-click migration from relationship memory to a cross-agent shared scope. To organize or share particular knowledge, first check the actual destination, ownership, content and specific permissions. Saving elsewhere does not delete all original copies. See [Viewing and Managing Memory](./03-view-manage.md) for ordinary access and search.
:::

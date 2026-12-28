---
title: Agent Types
description: Learn about Agent types in DesireCore—the difference between General Agents and Specialized Agents, and how to choose the right Agent for your needs.
keywords: [Agent, General Agent, Specialized Agent, Pre-built Agent]
---

# Agent Types

Agents are the core of DesireCore. Agents can be configured with personalities, principles, skills and tools, and can accumulate work memory when the applicable memory settings and authorization permit it. Choose or create an Agent for different kinds of work.

## General Agents vs. Specialized Agents

Two common groups in the sidebar and Agent picker are **General Agents** and **Specialist Agents**. They help organize Agents by use; a group does not determine actual capability or automatically grant a model, tools, professional knowledge or permissions.

### General Agents

General Agents are suited to cross-domain everyday tasks, for example:

- Answering questions, organizing materials
- Writing and polishing documents
- Code assistance and technical Q&A
- Schedule planning and information retrieval

- **General Assistant (通用助手)**: “General Assistant” is a descriptive translation of the seed’s default name, 通用助手, not a fixed English UI label. It is suited to everyday questions, writing, analysis and programming. Organize conversations by topic.
- **DesireCore Core Agent**: the system hub for finding or creating Agents, dispatching and coordinating tasks. It is also in the General Agents group by default.

The standard edition treats these as two distinct system-managed built-in Agents. Completing a particular task still depends on the availability of its model, required tools and authorization.

### Specialized Agents

Specialist Agents are suited to configuring a personality, principles, knowledge resources and skills for a particular field. The following are role examples you can look for or create, not a default installation list or a guarantee of the listed capabilities:

| Domain | Example | Possible task areas |
|---|---|---|
| Legal | Legal Advisor | Organizing legal materials, careful wording and assisting with risk flags |
| Real Estate | Property Consultant | Organizing market information, assisting with contract review and analysis |
| Translation | Translator | Multilingual translation, context and terminology checks |
| Writing | AI Scribe | Document structuring, style adaptation, version management |
| Data | Data Analyst | Python computation, visualization and analysis when the required tools are available |

## Pre-built Agents Overview

The standard DesireCore edition includes the built-in Core Agent and the general assistant (seed name 通用助手). The Core Agent may have a different display name in other editions; use the names shown in your current client’s sidebar. Both built-ins are system-managed and cannot be deleted.

To add other roles, look for them in the marketplace or create them yourself. Installation success does not prove the required model, skills, tools or data access permissions are available. The following are use-case examples, not a current marketplace or pre-installed inventory:

| Category | Role Examples | Use Cases |
|---|---|---|
| Productivity | Project Assistant, Schedule Manager | Project management, task tracking |
| Development | Programmer, Code Reviewer | Coding assistance, bug troubleshooting |
| Communication | Translator, Business Writer | Translation, email writing |
| Learning | Learning Coach, Knowledge Organizer | Learning planning, note organization |
| Creative | Copywriter, Brainstorming | Copywriting, inspiration generation |

:::info Agents Grow
Preferences and experience from conversations can become memories. Review and manage actually saved memories where the applicable learning settings, memory scope and permissions allow it, but not every chat automatically becomes a memory, and an Agent's name alone does not establish that it has learned a skill.
:::

## How to Choose the Right Agent

Simple principles for choosing an Agent:

1. **Everyday tasks** → Choose the general assistant (通用助手, as named in the seed) in your current sidebar and start conversations by topic.
2. **Cross-Agent coordination, management or task dispatch** → Use DesireCore Core Agent.
3. **Domain-specific tasks or workflows** → Install or create an Agent and check its required skills, knowledge resources, model and permissions.

In official v10.0.235, after selecting an Agent, open All features at the top of its Agent profile, then Skill Management or Available Tools to inspect the lists. Filter skills by name, ID, or description; filter tools by name, ID, or type (for example, Built-in), not by tool description. Search ignores letter case and surrounding whitespace. When a non-blank search term is present, the matching count / total list count is displayed; clearing search restores the list. When the list contains four or fewer items and no search term, the search box is hidden and you can browse directly. If nothing matches, try another term or clear the filter; if loading fails, follow the retry prompt. Filtering only helps you inspect the current list. It neither installs a skill nor calls a tool, and does not establish that the selected Agent has completed a task successfully.

To rearrange the sidebar, where the current instance and management permissions allow it, use **Move to General Agents** or **Move to Specialist Agents** in the Agent menu. The Core Agent stays in General Agents. Moving an Agent changes its list grouping, not its capabilities.

:::tip Not sure which one to use?
Ask DesireCore Core Agent: "I need an assistant to help me review contracts," and request help finding or creating one. After installation or creation, check the scope, skills and permissions; professional outputs still need your review.
:::

## Next Steps

- [Agent Marketplace](./02-marketplace.md) — Discover and install Agents from the marketplace
- [Create Custom Agent](./03-create-agent.md) — Build your own exclusive Agent from scratch

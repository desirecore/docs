---
title: Auto Dream memory consolidation
description: Learn how the agent groups related memories and how to review the results.
keywords: [Auto Dream, Lossless Forgetting, memory consolidation, memory compression, knowledge distillation]
---

# Auto Dream memory consolidation

If you ask for short sentences, fewer exclamation marks, and active verbs in different conversations, Auto Dream can combine these preferences into a single writing style entry.

## How memories are organized

Auto Dream periodically runs these steps in the background.

1. Identifies thematically related scattered memories
2. Extracts common patterns and core information
3. Restructures multiple fragmented memories into organized knowledge

The new entry summarizes several memories. Check the originals in version history for exceptions or exact wording. Routine cleanup can remove expired entries, and compressed summaries may omit details.

## How Auto Dream Works

### The Consolidation Process

Auto Dream's work proceeds in four phases:

**Scan** — The system periodically scans memories in "archived" status, identifying groups of thematically similar memories that can be merged. For example, 20 scattered memories about your writing habits would be grouped together.

**Associate** — Within each group, the system analyzes semantic relationships between memories: which are complementary? Which are duplicates? Which contain contradictions where the newer one should take precedence? This step is similar to how the brain builds associations between memories during dreaming.

**Distill** — The system extracts core patterns and key information from the associated memory group, removing redundancy and noise. It doesn't delete details — it concentrates information scattered across multiple memories into a more refined expression.

**Reorganize** — The distilled information is reorganized into a structured knowledge entry and written to the memory library. The original scattered memories are not deleted — they're marked as "consolidated" and retained in version history for future reference.

### Memory Lifecycle (Including the Dream Phase)

In [Auto-Learning and Forgetting](../user-guide/memory/auto-learning), we introduced the five-stage memory lifecycle. With Auto Dream, the complete lifecycle becomes:

```mermaid
flowchart TD
    accTitle: Memory lifecycle including the Dream phase
    A["Active"]:::accent --> B["Recent"]:::info
    B --> C["Archived"]
    C --> D["Dream"]:::special
    D --> E["Compressed"]
    E --> F["Pruned"]:::caution
    D -. New knowledge .-> B
```

The Dream phase is inserted **between Archived and Compressed**. When a group of archived memories meets the Dream criteria, the system attempts consolidation first, rather than compressing directly. After successful consolidation, the resulting structured knowledge re-enters the lifecycle as "Recent" status — because it's newly generated, valuable knowledge that deserves higher priority.

## Dream Output Example

Suppose your writing advisor agent has accumulated these scattered memories from conversations over the past month:

> - "User wants articles to get straight to the point, no preamble"
> - "User prefers short paragraphs, no more than 3 sentences each"
> - "User doesn't like passive voice"
> - "User requires headings to start with verbs"
> - "User mentioned the target audience is technical managers"
> - "User wants a call-to-action at the end"
> - ... along with a dozen other similar fragments

After Auto Dream consolidation, these memories are distilled into a structured **Writing Style Profile**:

> **User Writing Style Profile**
>
> - **Target audience**: Technical managers
> - **Overall style**: Concise and direct, conclusions over preambles
> - **Paragraph structure**: Short paragraphs (≤3 sentences), headings use verbs
> - **Voice preference**: Active voice preferred, avoid passive constructions
> - **Article structure**: Straight to the point at the start, call-to-action at the end

20 scattered memories become 1 clear profile. The information volume hasn't decreased, but retrieval efficiency and usability are dramatically improved — the agent only needs to reference this one profile next time it helps you write, instead of sifting through 20 sticky notes.

## Relationship with Self-Evolution

Auto Dream isn't just a memory management tool — it's also essential nourishment for the agent's [Self-Evolution](./self-evolution).

When Dream consolidates scattered experiences into structured knowledge, the evolution mechanism can further leverage these results:

- **Rule extraction** — If a pattern in the profile is stable enough (e.g., "user consistently requires short paragraphs"), the evolution mechanism may suggest elevating it to a formal behavioral rule
- **Skill optimization** — Consolidated knowledge helps the agent adjust existing skill execution strategies
- **Contradiction discovery** — If Dream finds contradictions between memories (e.g., the user early on said "be detailed" but later said "be concise"), it flags them for the evolution mechanism to handle

You could say Auto Dream is the "preprocessor" for evolution — it processes raw materials into semi-finished products, allowing the evolution mechanism to more efficiently transform them into genuine capability improvements.

## User Control

You can adjust the following settings.

| What You Want to Do | How to Do It |
|---------------------|-------------|
| View Dream logs | Switch to the "Dream Records" tab in memory management |
| Manually trigger Dream | Click "Organize Memories" and select "Deep Consolidation" mode |
| Protect memories from consolidation | Mark memories as "Pinned" — pinned memories don't participate in Dream |
| Adjust Dream frequency | Modify the automatic consolidation trigger interval in settings |
| Trace back to original memories | Click "View Sources" in Dream-produced knowledge entries to expand all original memories |

:::tip Let It Dream Freely
Auto Dream never deletes any original memory. Even if you're not satisfied with the consolidation result, you can always view and restore the original scattered memories.
:::

## Next Steps

- Want to understand how memory works end-to-end? Read [How the Agent Remembers You](../user-guide/memory/how-memory-works) in the User Guide
- Want to understand the ordinary forgetting mechanism? Read [Auto-Learning and Forgetting](../user-guide/memory/auto-learning)
- Want to understand the evolution mechanism? Read [Self-Evolution](./self-evolution)

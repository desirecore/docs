---
title: Auto Dream memory consolidation
description: Learn how the agent compares related memories, how to review the results, and how undo differs from deletion.
keywords: [Auto Dream, Lossless Forgetting, memory consolidation, memory compression, knowledge distillation]
---

# Auto Dream memory consolidation

If you ask for short sentences, fewer exclamation marks, and active verbs in different conversations, Auto Dream can compare the knowledge memories that have already been saved and help the agent identify consistent preferences, repeated rules, and exceptions. It does not reread every chat transcript or guarantee that a summary includes every detail of the originals.

## How memories are organized

The released v10.0.228 provides two types of background processing:

1. **Background refinement**: automatically adds information such as categories and topics to knowledge memories.
2. **Organize after writes**: compares multiple memories within an authorized scope and produces decisions about duplicates, conflicts, updates, validity, conditional rules, or knowledge synthesis. You can also generate an organization preview manually.

Organization changes how currently valid memories are presented and used; it does not rewrite every original file into one new file. Open the relevant original file to check exact wording, sources, or exceptions. Memories in the current scope can have statuses such as current, expired, superseded, or merged.

## How Auto Dream Works

### The Consolidation Process

This is a conceptual explanation of comparison and organization:

**Scan** — The system reads eligible knowledge memories in the current shared or private scope. Automatic organization can be queued after a memory write; it does not scan only memories in an "archived" status.

**Associate** — The system compares related content and analyzes duplicates, conflicts, validity, updates, and applicable conditions. A conflict is not always resolved in favor of the newest record.

**Distill** — The model may suggest knowledge synthesis or lessons; summaries can still omit details of the originals. Conflicts, independent events identified as duplicates, and certain non-identical decisions involving pinned or explicitly user-provided originals require confirmation. Pinned memories are not excluded from all analysis. Under **Needs review**, accept or keep the originals, or choose a source for a conflict.

**Reorganize** — Applied decisions affect the presentation and retrieval of currently valid memories and record their source files and revisions. Original knowledge files and derived organization records are distinct. If an original changes, results based on its old revision no longer apply.

### Memory Lifecycle (Including the Dream Phase)

[Auto-Learning and Forgetting](../user-guide/memory/auto-learning) introduces the conceptual memory lifecycle. The current Auto Dream is not a fixed stage inserted between archiving and compression. This diagram illustrates the main paths of the actual organization process:

```mermaid
flowchart TD
    accTitle: Auto Dream memory organization process
    A["Write knowledge memory"]:::accent --> B["Background refinement (when enabled)"]:::info
    A --> C["Compare memories (when auto-organize is authorized)"]:::special
    D["Manual organization preview"]:::info --> E{"Apply preview?"}
    E -->|Apply| F["Record organization decisions"]
    E -->|Discard| G["Do not apply preview"]:::caution
    C --> F
    F --> H["Pending or applied decisions"]
    H --> I["Current valid memory view"]:::accent
```

Background tasks wake after being queued, with periodic sweeps and startup recovery. Queued does not mean completed. An unavailable model can leave tasks waiting, and failures or changes to memory revisions can require a retry or a new preview.

## Dream Output Example

Suppose your writing advisor agent has accumulated these scattered memories from conversations over the past month:

> - "User wants articles to get straight to the point, no preamble"
> - "User prefers short paragraphs, no more than 3 sentences each"
> - "User doesn't like passive voice"
> - "User requires headings to start with verbs"
> - "User mentioned the target audience is technical managers"
> - "User wants a call-to-action at the end"
> - ... along with a dozen other similar fragments

Auto Dream may produce a result such as the following; check the actual preview and applied decisions:

> **User Writing Style Profile (Illustration)**
>
> - **Target audience**: Technical managers
> - **Overall style**: Concise and direct, conclusions over preambles
> - **Paragraph structure**: Short paragraphs (≤3 sentences), headings use verbs
> - **Voice preference**: Active voice preferred, avoid passive constructions
> - **Article structure**: Straight to the point at the start, call-to-action at the end

Organized knowledge can reduce interference from repetitions, but there is no guarantee that it preserves all information or that the agent always uses this one profile. For different project requirements, temporary exceptions, or conflicting old and new preferences, check applicable conditions and sources.

## Relationship with Self-Evolution

Auto Dream can provide clearer reference material for the agent's [Self-Evolution](./self-evolution), helping it understand recurring rules, consider adjustments to skill execution, or identify conflicting memories.

Memory organization does not automatically promote every suggestion into a formal behavior rule, nor does it mean that skills, tool permissions, or execution policies have changed. Verify any rule or skill change through the corresponding configuration and acceptance process.

## User Control

Open the intended agent's profile panel and select **Working Memory**. Choose **Shared** or **Private**, then open Auto Dream **Settings** or **Changes**. Shared memories are the memories this agent shares across its users; private memories are personal memories saved between you and the agent.

| What You Want to Do | How to Do It |
|---------------------|-------------|
| Control refinement and automatic organization | In Settings, check Background refinement and Organize after writes. Shared refinement is the master switch; authorize auto-organization separately for shared and private scopes. Automatic organization is off by default when no policy is configured |
| Compare memories manually and inspect the result | When refinement is enabled and eligible knowledge memories exist, select Preview changes. Review suggestions, originals, request count, and model, then choose Apply or Discard |
| See and check organization history | Open Changes to inspect the latest organization and decisions; select Show sources, or open the specific original in Files |
| Handle pending decisions | Under Needs review in the memory library, accept or keep originals; choose the applicable source for a conflict |
| Undo the most recent organization | In Changes, use Undo batch for the newest active batch. This cannot recover deleted files |
| Inspect an earlier time | Use View by date in the memory library to inspect valid memories at the selected time. This does not restore historical files; return to the present when done |

:::info Model calls and data scope
Organization sends the contents of multiple knowledge memories in the selected scope to the chosen model for comparison; it does not read chat transcripts directly. Manual previews can also result in model calls and charges. Check your model and provider's data handling policies. Request count and input characters in the preview describe the analysis, not the final bill. See [Data Security](../user-guide/security/data-security) and [Data Privacy FAQ](../faq/data-privacy).
:::

:::warning Undoing organization is not recovering deletion
Ordinary Auto Dream organization does not delete the original knowledge files merely by creating derived decisions. If you select Forget this memory and confirm deletion, it deletes that knowledge file and the organization results that reference it; Undo batch cannot restore it. Chat transcripts, other files, and repository history are not deleted by this action. Check the actual scope before forgetting; a memory summary also is not a complete backup.
:::

## Next Steps

- Want to understand how memory works end-to-end? Read [How the Agent Remembers You](../user-guide/memory/how-memory-works) in the User Guide
- Want to understand the ordinary forgetting mechanism? Read [Auto-Learning and Forgetting](../user-guide/memory/auto-learning)
- Want to understand the evolution mechanism? Read [Self-Evolution](./self-evolution)

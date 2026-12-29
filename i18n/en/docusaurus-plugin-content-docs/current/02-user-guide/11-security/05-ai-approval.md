---
title: Tool and Command Approval Modes
description: Which Agent supplies approval settings and how seven modes behave in attended and unattended runs.
keywords: [AI approval, tool approval, unattended, delegation, permissions]
---

# Tool and Command Approval Modes

Each Agent has independent approval preferences. When unset, the system defaults to Full AI Approval; check the current Agent's confirmed mode rather than assuming it uses the default. Approval decides whether an operation may proceed; the executor must still satisfy tool access, file scope, deny rules, and dedicated authorization gates.

:::info Effective version
`v10.0.178+` (unattended delegation reads the immediate parent's approval settings). Earlier clients may still read the executor's settings.
:::

## Whose settings apply?

An attended run lets you participate in approvals. The app determines this from how the task started and which process called it. It cannot detect whether you’re at the screen. Check for pending approvals before stepping away.

| Scenario | Settings source | Behavior |
|---|---|---|
| Attended: A delegates to B | B's existing source | Preserve current behavior; human approvals go directly to the user |
| Unattended: A delegates to B | Immediate parent A | Read A's mode and remembered approval rules, then apply the mapping below |
| Unattended A → B → C | C reads B | No automatic escalation to A or new conversation with B |
| Unattended root run without a parent | Original executor | Preserve existing unattended behavior |
| `SendMessage` input | Original executor | Messages convey information, not approval-setting authority |
| Worker during synchronous waiting | Existing attendance test | Retain human participation when the parent is participatory and registered as waiting |
| Detached/background Worker or absent parent | Immediate caller | Apply unattended mapping; the Worker's existing execution identity is unchanged |
| Restored delegation | Preserve parent attribution | Re-read settings through the existing flow |
| New human conversation turn | Current executor | Clear previous delegation attribution |

Cross-Agent resource operations that previously read the target Agent's settings retain that original source when attended or without a parent. Only genuine unattended delegation uses the immediate parent's settings.

## File access is independent of approval

:::info Effective version
`v10.0.178+` (independent file access settings and outside read-only mode).
:::

Open the approval pill in the chat composer or the approval picker in the Agent's resource details. Choose one of three main options:

- **Full access**: skips ordinary approvals but does not expand existing permissions.
- **AI approval**: selects **Full AI Approval** by default, using the AI's valid decision. Open **More options** to select **Timed AI Approval** instead.
- **I decide**: selects **Always Ask** by default. Open **More options** for **AI Advice Only**, **Allowlist**, or **External Tools Only**. Unattended runs still follow the mapping below.

Wait for a successful save and check the confirmed mode. If the interface says it is saving or unconfirmed, do not assume the new choice is effective.

This quick approval panel does not set file access. To change file scope, review the Agent's `agent.json` configuration in its resources. The independent `file_security.accessMode` setting determines file scope. Unrestricted remains the default; existing restrictions remain in place. Save and check the next turn. Changing approval mode does not change file scope.

| File access option | Read/write inside the workspace | Read outside | Write outside with file tools |
|---|---|---|---|
| **Unrestricted** (default) | Allowed | Allowed | Allowed |
| **Workspace only** | Allowed | Denied except existing read grants | Denied except legacy explicit directory read/write grants |
| **Workspace read/write, outside read-only** | Allowed | Allowed | Denied; referencing an outside directory only grants reading |

All allowed operations remain subject to sensitive path protection, platform resource grants, team isolation and the current run's permission ceilings. Platform data such as agent memory retains its existing grants. Workspaces come from configured work directories; explicitly add an outside project before modifying it with file tools.

| Operation | With the new outside read-only option | Approval |
|---|---|---|
| Read inside the workspace | Allowed | Unchanged |
| Write or edit inside the workspace | Allowed | The current approval mode may still require confirmation. |
| Read outside | Ordinary files allowed; sensitive paths remain protected | Unchanged |
| Write outside with file tools | Denied | Full access, AI and human decisions cannot expand file scope |
| Bash, PowerShell, terminals and external executors | Existing execution permissions | Command rules, approval and elevation remain unchanged |
| Unattended delegation | Executor's file scope and the current run's ceilings | Ordinary approval still uses the immediate parent's settings |

This option controls file tools; **it does not isolate the filesystem access of command processes**. Approved commands may still write outside the workspace. Temporary Workers and already-created background tasks retain their existing ceilings rather than gaining authority from the new selection. Legacy `restrictToWorkDirs=true` remains Workspace only; omission/false remains Unrestricted. Explicit `file_security.accessMode` takes precedence. File-scope and approval settings are saved independently.

## Seven approval modes

This table describes ordinary tool and command approval. Remembered rules, command allowlists, and existing non-gated operations are evaluated according to their own rules first.

| Configured mode | Attended | Unattended |
|---|---|---|
| **Timed AI Approval** `ai-approve` | Retain the human-first window; use AI after the window, continuing to wait if AI has not returned | Decide when a valid AI result arrives, without a human window |
| **Full AI Approval** `ai-auto` (system default) | Decide on a valid AI result; the user can decide earlier. Expiry or AI unavailability does not automatically approve | Apply the existing AI-approval mapping, without a human window |
| **AI Advice Only** `ai-assist` | AI advises only; wait for the user | Convert to AI approval |
| **Always Ask** `ask-always` | Wait for the user | Convert to AI approval rather than waiting indefinitely for an absent user |
| **Allowlist** `allow-listed` | Matching rules allow; otherwise wait for the user | Matching rules allow; otherwise ask AI |
| **External Tools Only** `ask-external` | Exempt internal operations under existing rules; wait for the user for external executors | Exempt internal operations under existing rules; ask AI for external executors |
| **Full access** `allow-all` | Exempt ordinary approval | Exempt ordinary approval, without an AI request |

External executors include MCP, HTTP, and script tools. Some built-in tools also classify a particular operation as external, for example when calling a third-party service on your behalf. If that classification fails, the operation is treated as external. Do not assume that a tool's name makes it exempt; Shell follows its separate command rules. With `allow-all`, explicit denials, sensitive-path protections, execution limits, tool availability, and dedicated authorization still apply.

## AI and user decisions

Distinguish the two default 30-second periods:

- **Timed AI Approval (`ai-approve`)**: this is the human-first decision window, not the AI response deadline. If the AI has not returned a valid decision when the window ends, the system keeps waiting. In attended runs, a human decision remains available when further review is needed or the AI is unavailable.
- **Full AI Approval (`ai-auto`)**: this is the limit for waiting for an AI suggestion. A valid result takes effect when it arrives. AI unavailability or expiry does not automatically grant approval. Unattended runs follow the applicable mapping and do not allow the operation without a valid allow decision.
- **AI Advice Only (`ai-assist`)**: in attended runs, the AI offers advice and waits for your decision.

These defaults can be configured by tool source. Administrator elevation, keeping local computer control enabled persistently, and new authorization for a target application or the entire desktop still require the user's own decision. Full AI Approval or Full access does not let AI approve those on the user's behalf. Starting with v10.0.235, standard DesireCore's embedded macOS driver can obtain temporary access for the current turn under the current approval mode. Access does not mean persistent enablement, authorization of the target app, or completion of a desktop operation. Even after ordinary approval, check the subsequent execution result.

Unattended delegation changes only the settings source. AI still evaluates the executor's task and actual effects. Execution identity, compute calls, timeout rules, and the existing settlement flow are not replaced by those of the parent.

Cards can offer Allow, Deny, and Always Allow when safe to remember. Command rules match the complete command exactly. Unattended delegation reads the immediate parent's remembered rules; the executor's remembered allowance cannot replace the parent's rules. Remembered approval never expands execution permissions.

Starting with v10.0.235, ordinary `Write`, `Edit`, and `NotebookEdit` calls try to check and record available target file version evidence when preparing approval materials, then recheck the recorded version before execution. For example, if the contract version was recorded for approval and a colleague saves a new version before execution, the tool rejects an edit based on the old approval even if the text to replace still exists. If approval recorded that the target did not exist but a file with the same name appears afterward, the original create approval is not reused to overwrite it.

If the tool reports that the file changed during approval, keep the existing contents. Ask the Agent to read the latest file, check the differences, and start a new operation under the current approval mode. An approval card marked Allow does not mean the write succeeded. When approval materials cannot read or show the full original text (for example, a write-only grant or an oversized file), they do not prove that the full document was reviewed. The system can check limited file-version information without expanding read permission.

Notebooks have a narrow exception. When replacing only the source of a cell whose original text was captured for approval, the tool can preserve the latest outputs, metadata, and other cells if the file is still the same and the target cell's position, identifier, type, and original text have not changed. The exception cannot be used if a version change was observed while preparing approval materials. Inserting or deleting a cell, or changing its type, cannot use this exception either. If a conflict occurs, review the latest Notebook rather than bypassing approval.

## Delegation, permissions, and audit

Cards and receipts can be mirrored to the parent conversation. Mirroring keeps one request and does not add approval levels. Valid user and AI decisions share authoritative settlement; late or repeated decisions do not repeat execution.

| Question | Authority |
|---|---|
| Can the operation execute? | Executor tool access, file scope, hard denials, and existing invocation boundaries |
| Does ordinary approval allow it? | Selected settings source, rules, and effective mode |
| Who executes and owns the effects? | Original executor; changing settings source does not change identity |

Records distinguish the executor, settings source, and user/AI/interruption decision sources. Credential visibility, destination, and entry denials are still checked first. A one-time `allow-all` approval does not create permanent credential grants.

## Next steps

- [Human Gate confirmation](../04-delegation/04-human-gate.md)
- [Agent permission boundaries](../../04-concepts/12-agent-permission-boundary.md)
- [Audit trail](./03-audit-trail.md)

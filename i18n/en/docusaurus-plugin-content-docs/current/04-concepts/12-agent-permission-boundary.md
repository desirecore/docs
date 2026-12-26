---
title: Agent Permission Boundaries
description: How to distinguish execution identity, tool permissions, run scope, command authority, and approval source when agents collaborate
keywords: [permission, boundary, delegation, collaboration, security, accountability]
---

# Agent Permission Boundaries

## The rule in one sentence

**First check who may initiate collaboration, then who actually executes, their current tool grants, and the scope allowed in this run.** Initiating a request does not grant new permissions, and approving it does not expand the execution scope.

## Why this rule is needed

Once companions start collaborating, asking another for help, adding a remark to a companion that is mid-task, or asking it to stop involves different permissions:

> Companion A asks companion B to do something. Whose permissions apply?

DesireCore separates an independent agent's execution identity from the requester's permissions, while retaining the current run's existing scope ceilings.

### Option 1: the requester's permissions apply (not adopted)

Applying the requester's entire tool permission set to an independent executor would interfere with specialization. A calendar assistant might have access to only a few calendar tools, while a writing companion has dedicated document tools.

Not directly applying the requester's **entire tool permission set** does not mean child runs have no parent restrictions. Parent file read/write ceilings and other constraints may still narrow this child run.

### Option 2: the executor's own permissions apply (DesireCore's choice)

**An independent agent executes under its own identity and effective tool permissions, subject to the ceilings of the current run.**

- When B receives a delegation from A, B uses its own current tool grants and must meet the scope of the current run. Ordinary synchronous delegation or resume of a persistent agent rereads the target agent's current tool permissions; an old tool list is not a new authorization.
- Child delegation's file-tool permissions still intersect the target's scope with the parent's scope. On resume, a recorded original file ceiling is also intersected with the current scope. A damaged ceiling record is not treated as unrestricted.
- **A temporary Worker differs from another independent agent**: it uses the requester's identity, narrows tools from the parent's registered and authorized tools, and remains subject to Worker-specific rules and applicable presets. In v10.0.228, Worker file access narrows unbounded parent read or write scope to the current working directory by default; a parent's exact-file read grant does not expand into directory access. Creating a Worker does not expand permissions.
- Asking B for help does not give A B's tool grants or credentials. If B completes work within its effective scope, the result may return to A. Result delivery has its own boundaries, so also control whom A can contact and what data it may receive.

## Accountability for overreach lies with the executor

Here, accountability means technical attribution of the actual action for investigation, not exemption from responsibility for the requester, approver, or other participants:

- Check the executor's current tool grants, run ceiling, actual operation, and approval-settings source.
- In the receipts and audit records of **the agent that performed the operation**, check the tool call, execution result, and known requester and approval-decision source.
- If an operation was unexpected, examine not only the executor's permissions, but whether the requester could command the target, whether task inputs were authorized, and whether a team or external service was involved.

After changing an agent's configuration, check when the change takes effect. Already-created background or scheduled jobs may have their own permission ceilings. Changing configuration or approval mode does not automatically expand them, nor undo actions that already occurred.

## Which situations this covers

| Situation | Description |
|-----------|-------------|
| **Delegating a task** | A initiates work for independent agent B; check target admission and run scope |
| **Sending a message** | Check whether A can contact B; it may simply deliver a message or start a turn by B. Delivery is not execution. |
| **Interjecting** | Check whether A may add input to B's running task |
| **Interrupting** | Check whether A may request a stop of B's run; a stop request is not proof of stopping or reversal of external effects |
| **Fan-out** | Check each target's command authority, team isolation, and acceptance separately; not every target is guaranteed to start |
| **Temporary Worker** | Uses the requester's identity and narrowed tool/file scopes; does not inherit another independent agent's grants |

Initiating collaboration, target acceptance, actual execution, and result delivery are distinct stages. Cross-team approval or membership in the same team does not establish that all permissions for the operation are satisfied.

## This does not weaken controllability

You can control collaboration from both sides:

- **Limit the executor's capabilities**: check their tool grants, file scope, team permissions, and run ceilings. Tighten relevant grants for capabilities they should not have.
- **Limit whom the requester can command**: in an agent configuration that you are authorized to manage, `command_authority` can restrict the canonical target IDs the agent may contact. When enabled, an absent, invalid, or empty target list allows no targets. Display names cannot bypass this check. Disabling this limitation does not disable other gates.
- **Limit team communication**: the communication policy checks for a shared valid team. When there is no shared team and either side belongs to a hard-isolation team, communication is denied. Soft-isolation cross-team collaboration remains subject to admission and approval for its particular entry point; it is not automatically authorized. Requests across teams may also be refused when team configuration cannot be verified.
- **[Three layers of control](./three-layer-control)** also apply across agents. Review the relevant approval source and receipts. Recovery depends on checkpoint coverage. Local rollback cannot undo external actions such as sending email.

If you do not want a companion to have a particular capability, tighten its grants. If you also want to prevent another companion from triggering that capability through collaboration, restrict its command scope and team communication, and check the data that can be passed to the other party. Do not treat these limitations as interchangeable.

## A concrete example

Suppose you have two companions:

- **Calendar assistant**: can read calendars and delegate to the writing companion but has no file-writing tool.
- **Writing companion**: has a file-writing tool; its file tools can read and write only within its workspace, represented by the example directory `~/Documents/`.

When the calendar assistant asks the writing companion to turn today's meeting into notes:

1. First check whether the calendar assistant may contact the writing companion, and the current team and task scope. A file-writing tool on the writer does not override admission restrictions.
2. The writing companion uses its own file tools rather than the calendar assistant's tool list. It may write under `~/Documents/` only when both its file scope and the parent file ceiling allow that target.
3. If the parent file ceiling does not allow writing there, file tools in this delegation still cannot write there. If using commands or another executor, separately check its permissions; file-tool limits are not a command-process sandbox.
4. Check actual receipts to confirm whether the write succeeded, rather than relying on delegation acceptance. To limit future capabilities, review the writing companion's permissions and the requester's command and communication scope.

## Approval settings and execution permissions are separate

Unattended delegation reads the immediate parent's approval mode and remembered rules. It does not inherit the parent's execution identity or expand permissions. Attended runs retain their original approval source; `SendMessage` does not convey approval settings. Ordinary approval, independent tool permissions, file access scope, and dedicated permissions for credentials or local computer access are checked separately.

See [Tool and Command Approval Modes](../02-user-guide/11-security/05-ai-approval.md) for the source and seven-mode tables.

## Next steps

- Want the full picture on safety? Read [Three-Layer Controllability](./three-layer-control)
- Want to understand how companions collaborate? Read [Delegation Model](./delegation-model)
- Want to know how work is routed to the right companion? Read [Task Orchestration](./task-orchestration)

## File access scope

The executor can choose Unrestricted (default), Workspace only, or Workspace read/write with outside read-only. This setting is independent of the seven approval modes: writable operations still follow the existing mode, and approval cannot expand file scope. Platform resource grants, parent file ceilings, team isolation and ceilings frozen when background tasks were created still constrain the run. Ordinary child runs intersect file scopes; permission to read one exact file does not become permission to read its entire parent directory.

**Command execution permissions remain unchanged; this file-tool setting adds no command-process sandbox.** For files that must be isolated or data that must not leave a scope, also restrict usable commands, external tools, compute services, and result delivery paths, rather than relying only on file access settings.

See [approval and file access](../02-user-guide/11-security/05-ai-approval.md#file-access-is-independent-of-approval) for compatibility, quick controls and combination tables.

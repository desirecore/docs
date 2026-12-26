---
title: Risk Levels
description: Inspect tool risk badges in Skills Management and assess requests alongside approval modes and scope.
keywords: [risk levels, security, permissions, confirmation, operations]
---

# Risk Levels

Risk badges help you assess an operation’s possible impact. A badge is not permission to execute and does not determine approval by itself. Also check the current approval mode, rules, target resources, and actual parameters.

## Where to Look

1. Select **Resource Manager** in the left navigation, then open the **Skills** card to enter **Skills Management**.
2. Search for a tool name, such as `Read`, `Write`, or `Bash`, using the field at the top.
3. Read the risk badge below its name. Open the entry to inspect **Risk Level**, its description, and parameters.
4. In a narrow view that shows only the details, use **Back** inside the details area to return to the list before searching for another tool. You do not need to execute a tool or edit its configuration to inspect risk.

If search returns nothing, clear the query and check scope, status, and type filters. Wait for resources to load before searching again. Different Agents may have different tools.

## Three Levels in Tool and Skill Lists

These examples use the declared risk levels of built-in tools in released `v10.0.228`. Do not infer every tool’s risk from a verb such as “read” or “write,” or treat a declared level as an assessment of every invocation.

| Badge | Example | What to inspect |
| --- | --- | --- |
| **Low Risk** | `Read` | The content being read, its sensitivity, and where it may go next |
| **Medium Risk** | `Write` | The target file, overwrite scope, and whether existing content needs a backup |
| **High Risk** | `Bash` | The full command, working directory, permissions, external effects, and recovery options |

![Built-in Read entry showing the Low Risk badge](/img/user-guide/security/risk-levels/risk-low-en.png)

![Built-in Write entry showing Medium Risk and its original-language overwrite description](/img/user-guide/security/risk-levels/risk-medium-en.png)

![Built-in Bash entry showing the High Risk badge](/img/user-guide/security/risk-levels/risk-high-en.png)

The interface uses your selected language. Bundled tool descriptions may appear in their original language. The earlier resource-list screenshots help identify declared risk badges; their enabled states and layout do not establish actual availability in your current conversation.

**Enabled** is a resource state, not proof that the current agent may load or invoke the tool in this turn. Permissions, skill conditions, the runtime environment and the tool declarations for the current turn still apply. Being declared, having a tool request approved, and executing successfully are different facts. To check whether something ran, inspect actual tool-call records and results as described in [Audit Trail](./03-audit-trail.md).

### Critical Risk in Approval Requests

In released `v10.0.228`, the tool declaration’s `riskLevel` field and the risk levels on command and tool execution approval cards both use three values: `low`, `medium`, and `high`. **Critical** is not a fourth level here; severity states or warnings elsewhere are not interchangeable with the tool risk field.

A risk level can describe the tool declaration or the particular operation in an approval request. For example:

- `Bash` is declared high risk in the tool list. After the approval rules have determined that a particular Bash command requires approval, the system analyzes that command to provide a risk level and factual tags for its card, such as detected deletion, network downloads, or writes outside the workspace.
- Bash command classification is a best-effort textual assessment for card display only. It does not remove a required approval and is not additional input to the AI approver. With no identified factors, only a recognized, completely classified read-only command is shown as low risk; an unrecognized command can be shown as medium risk with no concrete factors. If classification fails, the display falls back to high. Even if a card shows low risk, evaluate the applicable approval rules and actual effects.
- Some built-in tools can raise the approval card's risk level for the current operation. When comparing the tool list and an approval card, inspect the actual parameters and affected resources; a change in badge color does not establish a change in authorization.

## How Risk and Approval Work Together

- **Risk level** helps assess impact; **approval rules and modes** determine whether confirmation is needed and who handles it. In the general tool gate, absent dynamic confirmation rules or self-managed approval logic, confirmation needs are determined from the tool’s `requiresConfirmation` field or a high-risk declaration; the current mode, remembered rules and execution boundaries still apply. A tool badge alone cannot predict whether a particular operation prompts or is allowed. A low-risk claim made by an external MCP, HTTP or script tool does not remove confirmation under **External Tools Only**.
- To manually review ordinary commands, use the shield below the conversation input and select **I decide** (defaults to **Always Ask**), or inspect that mode in the detailed settings. Verify the saved effective mode for the intended agent. In genuinely unattended scheduled or background runs, AI decides on the spot when ordinary commands require confirmation. Special requests that specifically require the person to decide follow separate rules.
- When approval is required, inspect the command, target, changes, or external recipient before using the card’s available allow, reject, or adjustment actions. Available actions depend on the request.
- Deny rules and separate authorizations may still block a request. A risk badge does not mean “always approved,” and lowering a label should not be used to bypass approval.

## Check Scope Before Remembering a Rule

Use remembered rules only where the request offers that option. Check the matched commands, targets, and scope first. A one-time approval and a lasting rule grant different permissions. An “always allow” decision does not necessarily create a general persistent rule; that depends on the request type and actual remembering capability. Deny rules may still take priority.

**Settings → Permissions** manages OS access such as microphone and camera permissions; it is not a command-rule list. Use the shield button below a conversation’s input to inspect command approval. A filename or command fragment alone does not prove that a request will prompt or be blocked; check the actual request and rule result.

## Related Pages

- [Three-Layer Controllability](./01-controllability.md): Approval entry and recovery boundaries
- [Tool and Command Approval Modes](./05-ai-approval.md): Mode scope
- [Permission Settings](../10-settings/05-permissions.md): Operating-system permissions
- [Audit Trail](./03-audit-trail.md): Check execution results

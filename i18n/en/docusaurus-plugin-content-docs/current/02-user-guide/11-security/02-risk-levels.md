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

These examples use the actual labels on built-in tools. Do not infer every tool’s risk from a verb such as “read” or “write.”

| Badge | Example | What to inspect |
| --- | --- | --- |
| **Low Risk** | `Read` | The content being read, its sensitivity, and where it may go next |
| **Medium Risk** | `Write` | The target file, overwrite scope, and whether existing content needs a backup |
| **High Risk** | `Bash` | The full command, working directory, permissions, external effects, and recovery options |

![Built-in Read entry showing the Low Risk badge](/img/user-guide/security/risk-levels/risk-low-en.png)

![Built-in Write entry showing Medium Risk and its original-language overwrite description](/img/user-guide/security/risk-levels/risk-medium-en.png)

![Built-in Bash entry showing the High Risk badge](/img/user-guide/security/risk-levels/risk-high-en.png)

Interface labels are translated, while bundled tool descriptions may remain in their original language. **Enabled** means a tool is available to be discovered or used; it does not confirm that a particular operation was approved or succeeded.

### Critical Risk in Approval Requests

Some execution approvals can also use **Critical** for requests with a larger impact. This is a different display scope from the fixed low, medium, and high metadata in tool lists. Review the actual parameters and affected resources in the request; a list badge’s color cannot replace that review.

## How Risk and Approval Work Together

- **Risk level** describes impact; **approval mode** determines when you or AI intervene.
- After choosing **Always Ask** in a conversation, verify the saved mode for the intended Agent. Read its description separately for unattended runs.
- When approval is required, inspect the command, target, changes, or external recipient before using the card’s available allow, reject, or adjustment actions. Available actions depend on the request.
- Deny rules and separate authorizations may still block a request. A risk badge does not mean “always approved,” and lowering a label should not be used to bypass approval.

## Check Scope Before Remembering a Rule

Use remembered rules only where the request offers that option. Check the matched commands, targets, and scope first. A one-time approval and a lasting rule grant different permissions.

**Settings → Permissions** manages OS access such as microphone and camera permissions; it is not a command-rule list. Use the shield button below a conversation’s input to inspect command approval. A filename or command fragment alone does not prove that a request will prompt or be blocked; check the actual request and rule result.

## Related Pages

- [Three-Layer Controllability](./01-controllability.md): Approval entry and recovery boundaries
- [Tool and Command Approval Modes](./05-ai-approval.md): Mode scope
- [Permission Settings](../10-settings/05-permissions.md): Operating-system permissions
- [Audit Trail](./03-audit-trail.md): Check execution results

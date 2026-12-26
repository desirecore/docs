---
title: Data Storage Locations
description: Data storage paths and directory descriptions for DesireCore on various platforms
keywords: [data storage, file path, macOS, Windows, Linux, directory]
---

# Data Storage Locations

DesireCore stores data such as conversations, agents, and settings on the connected device. Account resources (such as subscriptions, credits, and cloud model lists) synchronize with online services after sign-in. Files on remote devices, external working directories, mounted workspaces, or object storage may reside outside your local data directory.

When using online compute or third-party connections, data needed to perform an operation may be sent to the relevant service. DesireCore Cloud commits not to persist ordinary model-inference request or response content on its servers; required billing metadata is the exception. This is not a promise that data stays on the device, nor does it establish third-party retention policies. See [Data & Privacy FAQ](../06-faq/05-data-privacy.md).

<details>
<summary>Historical data flow illustration</summary>

This diagram illustrates data flow in a standard local installation and the former default paths. It does not establish that all data stays locally or apply to every remote device or edition. Check the actual connected device and its data location as described below. The diagram’s “Caches can be rebuilt” label does not apply to all caches; do not assume temporary conversations or compute audit records are recoverable.

![DesireCore Data Storage Flow Diagram](/img/more/data-flow-diagram-en.svg)

</details>

## Platform Data Root Directories

**Confirm the actual location before copying, backing up, or clearing data.** Open **Settings > Data & Privacy > Storage space > Technical details** and check **Data location**, as well as whether the connected device is **This computer** or a remote device.

These are common default paths for a standard local DesireCore installation, not fixed paths for every instance.

| Platform | Example Data Root Directory |
|----------|---------------------|
| **macOS** | `~/.desirecore/` |
| **Windows** | `User folder\.desirecore\` |
| **Linux** | `~/.desirecore/` |

> `~` represents the user home directory. For example, on macOS: `/Users/your_username/.desirecore/`.

A data root already established by the deployment takes precedence over `DESIRECORE_TEST_ROOT`, `DESIRECORE_HOME`, and the edition default. Development, testing, other editions, and custom deployments may use different directories. The legacy shared HostAgent directory can also use `~/.desirecore/`; its name alone does not prove that it belongs exclusively to the current instance.

## Directory Structure Details

These are common contents of a data root. They vary by version, instance, and enabled features. Do not use this table as instructions for deleting directories manually.

| Directory | Purpose | Cleanup and Backup Considerations |
|-----------|---------|----------|
| `config/` | Global settings, compute configuration, and local secrets store | Contains settings and sensitive configuration; do not delete directly |
| `config/avatar/` | User avatar | Custom avatars may be lost |
| `agents/` | Agent files and individual agent directories | Contains personas, skills, and learned data; do not assume even core agents can be fully reinstalled |
| `users/` | User data | Contains profiles, preferences, and relationship memories |
| `skills/` | Global skills | Contains installed and custom skills |
| `runs/`, `sessions/`, `session-state/` | Runs, sessions, and lifecycle state | History, task receipts, and state needed for recovery may be lost |
| `teams/`, `workspace/` | Team and workspace data | Check actual working directories and mounted files; external files may reside elsewhere |
| `cache/` | Caches and some local records | Not everything can be rebuilt, such as temporary conversations and compute audit records |
| `logs/` | Runtime and troubleshooting logs | Original logs may be lost after cleanup |
| `market/` | Marketplace data | May require fetching marketplace data again |
| `registry/` | Some registry data | Do not assume all contents are recoverable caches |
| `apps/` / `services/` | Some application and service data | Depends on actual installations and settings; check ownership first |

## Application Directory

Application installation paths are different from data directories. These are common locations for standard desktop editions; the actual location depends on installation method:

| Platform | Example Application Path |
|----------|------------------|
| **macOS** | `/Applications/DesireCore.app` |
| **Windows** | `C:\Users\YourUsername\AppData\Local\Programs\desirecore\` |
| **Linux** | Depends on `AppImage` file location |

## Configuration Files

| File or Setting | Path or Storage Method | Description |
|------|------|-------------|
| User Config | `config/user-profile.json` | User basic info and preferences |
| Compute Config | `config/compute.json` | Compute providers, models, and API key references |
| Shortcuts Config | Frontend settings storage | Saves custom shortcuts, not a fixed `config/shortcuts.json` file |
| Notification Data | `config/notifications.json` | Notification state for the current instance |
| Local Secrets Store | `config/secrets.json` | Sensitive credentials; the raw file is not directly included in in-app export or migration |
| Scheduling State | `schedules/` under agent directories, `state/scheduler/` | Scheduled task definitions and runtime state |

## Backup Recommendations

Prioritize irreplaceable content rather than simply copying caches:

| Priority | Directory or Data | Reason |
|----------|-----------|--------|
| **High** | `agents/`, `users/` | Agent configuration, learned data, user profiles, and relationship memories |
| **High** | `runs/`, `sessions/`, `session-state/` | Historical tasks and session state |
| **High** | Workspaces, team files, important attachments | Verify actual storage locations, including external working directories and mounts |
| **Medium** | `config/`, `skills/` | Settings, compute configuration, and custom skills; raw configuration may contain secrets |

Use **Settings > Data & Privacy > Export Data** to select categories for an ordinary restore point for the same device and identity. For another device, use **Migrate to New Device**. Verify what is exported and where it goes; copying one data root or exporting once does not necessarily include all external files. The audit export category includes audit summaries, not complete original request and response content.

Ordinary export does not directly archive the raw `config/secrets.json`. The separate backup management feature can include eligible structured credentials within its backup scope when encryption is enabled; account sessions are excluded from that credential payload. If you explicitly opt in, the migration wizard can put eligible user-managed compute provider API keys into a separate payload protected with scrypt and AES-256-GCM. Account sessions, official cloud credentials, and OAuth- or CLI-managed credentials are not migrated this way.

## Clearing Data

Confirm that the connected device is the local instance you intend to clear, and back up anything you need to keep. In **Settings > Data & Privacy > Clear Local Data**, select categories as needed:

| Data Category | Clear Scope | Considerations |
|---------------|-------------|--------------|
| Conversation Records | Conversation runs, sessions, and some related caches and backups | Chat history and receipts may be lost; the clearing operation cannot be undone |
| Agents | Agent directories and core agent bindings | Configurations and learned data may be lost |
| Skills | Global skills directory | Custom skills may be lost |
| Compute | Compute and node settings | Requires reconfiguration |
| Storage | Object storage connection settings | Does not mean remote objects are deleted |
| Code Hosting | Code hosting connection settings | Does not mean remote repositories are deleted |
| User Profile | Profile, avatar, user data, and execution approvals | Personalized data and approvals may be lost |
| Market Data | Marketplace cache | May require fetching marketplace data again |
| Cache & Logs | Some caches and runtime logs | Not everything can be rebuilt; selecting this category alone retains temporary conversations and compute audit records |

To clear temporary conversations or compute audit records, use the corresponding cleanup actions in **Storage space** and review the actual preview first. Date-based audit cleanup affects records for that date, not just one conversation; today's partition is protected. Selecting all categories clears more data but does not erase all data on the device. State such as the instance identity and statistics choice can remain, and remote data and external backups are not all cleared.

:::warning Secrets, raw directory copies, and migration packages
Copying the entire data root is different from in-app export: it may copy `config/secrets.json`, so treat the result as credential-bearing data. If a migration package includes optional encrypted API keys, store it separately from its migration passphrase. Sign-in state and externally managed credentials that cannot be migrated must be authorized again on the new device. If the actual directory is unknown, belongs to a remote device, is shared by other instances or editions, or contains files you need to keep, do not guess its location or delete the whole directory.
:::

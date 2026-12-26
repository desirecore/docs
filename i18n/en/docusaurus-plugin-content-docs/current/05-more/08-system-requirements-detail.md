---
title: "Detailed System Requirements"
description: "Detailed hardware, software, and network requirements for DesireCore on all platforms"
keywords: [system requirements, hardware, software, network, compatibility]
---

# Detailed System Requirements

## Operating Systems

For supported OS versions and architectures on each platform, please refer to [System Requirements](../01-getting-started/01-system-requirements.md).

## Hardware Requirements

Start with the [system requirements](../01-getting-started/01-system-requirements.md) for your platform. For ordinary desktop use, 8 GB of memory is a planning reference, not a measured minimum; 16 GB or more leaves more room for large documents and concurrent tasks. Estimate local model and runtime resources separately. A display resolution of 1920 × 1080 or higher is a usability suggestion for side-by-side chats and documents, not an installation requirement.

### Additional Requirements for Local Models (Ollama)

When running models locally with Ollama, resource requirements depend on the specific model and inference configuration. Parameter count alone does not tell you whether a model will run or how fast it will be.

- **Model weights:** At the same parameter count, 4-bit or 8-bit quantization and 16-bit precision use different amounts of memory. Ideal 4-bit weights alone are approximately 0.5 GB per billion parameters: about 3.5 GB for 7B, 6.5 GB for 13B, and 35 GB for 70B. These are rough weight-only estimates (decimal GB), not download sizes or minimum total RAM or VRAM.
- **Runtime headroom:** Allow for quantization metadata, KV cache, context length, concurrent requests, the inference framework, the OS, and DesireCore itself. How GPU VRAM, CPU RAM, or unified memory share model data depends on the hardware and configuration.
- **Choosing a model:** Check the requirements of the exact quantized model and inference framework. Try a smaller model and shorter context first, observe memory use, speed, and task results, then increase context or concurrency gradually.

## Software Dependencies

### Desktop Version

The DesireCore desktop package includes the baseline components needed for core workflows, so you normally do not need to prepare a development environment first. Existing system tools are still detected and used when appropriate.

| Dependency | Built-in | Notes |
|------|---------|------|
| Git | Yes | Portable Git is bundled; system Git can also be selected |
| Python | Depends on release and architecture | Where managed Python is supported, DesireCore can import the bundled archive into a user directory |
| Node.js | Yes | A recommended official archive is bundled and silently imported into a Volta-managed directory after first startup |
| CUA Driver | Windows and macOS x64 / ARM64 builds | Local GUI automation; macOS requires user authorization and system permissions |

The v10.0.228 tagged and current development source preparation manifests specify Git 2.53.0, recommended Python 3.13.9, recommended Node.js 26.13.0, Windows CUA Driver 0.76.7, and macOS CUA Driver 0.77.0. Installed and active versions may differ. Check **Explorer** → **Compute** → **Runtime Environment** and the notices supplied with the installer; the manifest is not proof of readiness on every device.

On supported platforms, DesireCore prepares managed runtimes in the background, normally without replacing system-wide Python or Node.js. Check readiness before running tasks that need them. **Windows ARM64 in v10.0.220 and v10.0.221 does not offer managed Python through Hatch.** Starting with the v10.0.222 tagged asset manifest, native Windows ARM64 Hatch and distribution components are included; check Runtime Environment in your installed version for the actual state. Bundled archives or native packaging checks do not establish successful first launch or offline upgrades. If a task needs a runtime that is not ready, check whether a system Python is detected.

## Runtime Environment Detection

Open **Explorer** -> **Compute** -> **Runtime Environment** to inspect local toolchain status. The page detects common runtimes and command-line tools so you can tell whether agents can run scripts, code tasks, or container-related work.

| Item | Description |
|------|-------------|
| Node.js / npm | Common for frontend, MCP, and script tools |
| Python | Common for data analysis, document processing, and automation scripts |
| Git | Used for agent repository versioning, publishing, and import |
| Docker / Podman | Used for containerized builds and isolated tasks |
| PowerShell | Windows command and script execution environment |
| Homebrew | Detected on macOS to identify a common software-installation environment |
| CUA Driver | Detected on Windows for local GUI automation |

Git detection shows the version, path, and actual source. In the default Auto mode, DesireCore validates both system and bundled Git and uses the newer version; if their versions match, it prefers system Git. You can explicitly choose System or Bundled on the Runtime Environment page. If that source is unavailable, DesireCore reports the fallback and uses the other source.

Local desktop GUI automation on macOS and Windows uses CUA Driver. On macOS, the user must also enable local computer control and grant applicable OS permissions such as Accessibility and Screen Recording. The Runtime Environment CUA Driver command check is currently Windows-only, which does not imply the feature is missing on macOS. Windows first checks a usable user-installed version on `PATH`, then falls back to the bundled version. This refers to local desktop CUA in the current Windows and macOS builds; assess other capabilities, such as remote connections and web access on Linux or mobile devices, separately. See [GUI Desktop Automation](../02-user-guide/09-capabilities/05-computer-use.md).

Docker, Podman, and task-specific runtime versions may still need to be installed separately.

## Third-Party Components

“Bundled” does not mean that DesireCore owns these programs. CUA Driver, Git, Python, and Node.js are independent third-party components owned by their respective rights holders and governed by their own licenses and accompanying third-party terms.

Git is GPLv2 software. Python and Node.js binary distributions also contain dependencies under licenses in addition to the main project license. DesireCore records release-specific sources and license materials, but terms can vary by platform, version, and archive. Refer to the complete text supplied with the installer, component archive, and corresponding release page. Ordinary use normally requires no extra action from you. If you extract, modify, or redistribute a component, you are responsible for reviewing attribution, license-text, corresponding-source, and other applicable obligations.

See [Third-Party Software and Licenses](./10-third-party-software.md) and the [Terms of Service](../terms.md).

## Network Requirements

### Required Network Connections

DesireCore requires network access in the following scenarios:

| Scenario | Target Address | Notes |
|------|---------|------|
| Online Model Calls | Official cloud compute or the selected provider API | Local inference is assessed separately |
| Update Check | `download.desirecore.net` | Check for client updates |
| Agent Marketplace | Marketplace services and configured resource repositories | Browse, download, and update Agents/skills |

### Offline-Capable Features

In an installed and prepared local instance, these features can work without remote model or resource services. Whether a task is fully offline also depends on whether it uses account services, online compute, external tools, remote Ollama, or network resources:

- Browse and edit installed Agent configurations
- AgentFS file management
- Conversations with a downloaded Ollama model confirmed to run locally (model downloads and networked tools are separate)
- View conversation history
- Data export

### Port Usage

| Port | Purpose | Notes |
|------|------|------|
| Any available port | Agent Service (Fastify + Socket.IO) | Internal app communication, auto-assigned |
| Any available port | Workflow Service | Workflow execution service, auto-assigned |
| Any available port | Mail Service | Mail service, auto-assigned |
| 11434 (common example) | Ollama model service | Actual port depends on the connection configuration |
| 8080 (configuration example) | Self-provided Whisper-compatible speech service | Not a fixed port; check the service configuration |

## Storage Space Analysis

Allow room separately for the **download, installed app and runtimes, and temporary update files**. For example, [v10.0.221 Linux AppImages](https://github.com/desirecore/agent-os/releases/tag/v10.0.221) are about 825–887 MiB each. The [v10.0.228 official release](https://github.com/desirecore/agent-os/releases/tag/v10.0.228) provides Windows EXEs of about 690–780 MiB, macOS DMGs of about 801–825 MiB, and Linux AppImages of about 848–911 MiB. These are release-specific download sizes, not upper bounds for installation, first import, or upgrade space. Conversations, attachments, caches, and local models require additional space.

| Data Type | Estimated Size | Notes |
|---------|---------|------|
| App installation | Varies by platform, architecture, and package format | Download size is not the installed size |
| Agents and skills | Varies by installation and use | Includes knowledge, memory, and additional resources |
| Conversation history and attachments | Varies with use | Large attachments and long histories increase usage |
| Local models | Varies by specific model and quantized version | May be much larger than the application installer |
| Cache and logs | Varies with tasks and effective capture settings | Confirm the actual instance and retention needs; do not blindly delete shared directories |

To free up space, check usage in **Settings → Data & Privacy → Storage space** and the actual data location under Technical details (in versions with this page). Confirm the intended local instance and back up needed data before cleanup. Do not delete an entire directory if it is shared or its scope is unclear. See [Data and Privacy Questions](../06-faq/05-data-privacy.md).

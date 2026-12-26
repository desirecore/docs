---
title: System Requirements
description: Hardware and software requirements for running DesireCore on macOS, Windows, and Linux.
keywords: [system requirements, hardware, operating system, compatibility]
---

# System Requirements

DesireCore offers desktop installers for macOS, Windows, and Linux. The [v10.0.228 official release](https://github.com/desirecore/agent-os/releases/tag/v10.0.228) lists x64 (x86_64) and ARM64 builds for all three systems. The guidance below helps you plan a computer and installation environment; an installer does not establish tested compatibility with every OS version, distribution, device, or feature.

If you mainly use online models for chats or document work, plan around 8 GB of RAM; this is not a measured minimum. For local models, concurrent tasks or large files, consider 16 GB or more and allow headroom for the exact model's quantization, context, and concurrency. 20 GB of free disk space is a planning guide for the desktop app only: initial installation, updates, app data, and local models may need more.

## Desktop

### macOS

| Item | Planning baseline | Recommended |
|------|---------|-------------|
| OS Version | macOS 14 (Sonoma), planning reference | macOS 26 (Tahoe) or a suitable newer version |
| Processor | Intel Core i5 10th Gen or Apple silicon (planning reference) | Apple M1 or later |
| Architecture | x86_64 / arm64 | arm64 |
| Memory | 8 GB | 16 GB or more |
| Disk Space | See [storage planning](../05-more/08-system-requirements-detail.md#storage-space-analysis) | 20 GB free as a planning guide |

:::info Native Apple Silicon Support
DesireCore offers native ARM64 packages for Apple silicon Macs and x64 packages for Intel Macs. Check the chip in About This Mac before choosing the installer. Some features have architecture-specific restrictions: for example, the current source explicitly excludes offline portrait background removal on Intel Macs.
:::

Local GUI automation in the current macOS builds uses CUA Driver. On first use, enable local computer control and grant applicable system permissions, such as Accessibility or Screen Recording, when prompted. Authorization readiness does not establish that a desktop action has already run.

### Windows

| Item | Planning baseline | Recommended |
|------|---------|-------------|
| OS Version | Windows 10 (64-bit; installer checks this lower bound) | Windows 11 |
| Processor | x64: Intel Core i5 10th Gen / AMD Ryzen 5 3rd Gen; ARM64: corresponding architecture CPU | x64: Intel Core i7 13th Gen+ / AMD Ryzen 7 5th Gen+; assess ARM64 performance for your task |
| Architecture | x86_64 / arm64 | x86_64 / arm64 |
| Memory | 8 GB | 16 GB or more |
| Disk Space | See [storage planning](../05-more/08-system-requirements-detail.md#storage-space-analysis) | 20 GB free as a planning guide |

:::info Local Windows GUI automation
Current Windows and macOS builds use CUA Driver for local GUI automation, without a separate HostAgent installation for that capability. Choose the x64 or ARM64 Windows installer according to your system type; functional availability also depends on local permissions, drivers, and runtime. macOS requires the applicable system permissions. See [GUI Desktop Automation](../02-user-guide/09-capabilities/05-computer-use.md).
:::

### Linux

| Item | Planning baseline | Recommended |
|------|---------|-------------|
| OS Version | Ubuntu 20.04 / Fedora 36 as planning references; verify dependencies and compatibility for other distributions | Ubuntu 22.04+ / Fedora 38+ or a version meeting comparable dependency requirements |
| Processor | x64: Intel Core i5 10th Gen / AMD Ryzen 5 3rd Gen; ARM64: corresponding architecture CPU | x64: Intel Core i7 13th Gen+ / AMD Ryzen 7 5th Gen+; assess ARM64 performance for your task |
| Architecture | x86_64 / arm64 | x86_64 / arm64 |
| Memory | 8 GB | 16 GB or more |
| Disk Space | See [storage planning](../05-more/08-system-requirements-detail.md#storage-space-analysis) | 20 GB free as a planning guide |

Linux has DEB and AppImage packages. System libraries, FUSE, and OS sandbox requirements can affect installation and startup on different distributions; availability of an ARM64 package does not establish that every feature has been verified on ARM64 hardware.

:::info More Versions
Availability and release channels for Web, Android, iOS, and HarmonyOS may differ. Check the official website and [More Versions](./02-installation/04-more-versions.md) for actual releases; a test build is not a stable release or proof of desktop feature parity.
:::

## Network Requirements

Whether internet access is required depends on the feature you use. Online models, account services, and tasks that download or connect to external resources need the relevant network access. Prepared local data and local inference can work offline when the necessary conditions are met.

- **Access to your selected compute service**: for example, DesireCore Cloud or a third-party API such as OpenAI (`api.openai.com`), Anthropic (`api.anthropic.com`), or DeepSeek (`api.deepseek.com`). Not every provider needs to be reachable.
- **Access to DesireCore's update server**: e.g., `download.desirecore.net`, for receiving the latest versions and security patches
- **Download Agents and skills or connect to external resources**: ensure required marketplace services, GitHub repositories, CDNs, and actual connection targets are reachable. Alternative routes depend on your version and configuration; not all network failures can be recovered automatically.

**Note:** DesireCore does not bundle a general-purpose chat model in the desktop installer. It can use DesireCore Cloud, services connected through your own API key, or a model that has been downloaded and confirmed to run locally (such as Ollama). Core data is local-first by default. Account sign-in, credits/subscriptions, the official cloud model list, and updates require the relevant online services. Your own API key still requires access to the configured endpoint; it does not mean offline. Assess networked tools, remote Ollama, and online resources separately.

:::tip Network Issues?
If you have trouble reaching a provider, consider a compute service that meets your task's data-handling requirements and is reachable from your region. Actual network access and latency depend on your connection and chosen endpoint.
:::

Once your environment meets the requirements, you can proceed to [Install DesireCore](./02-installation/index.md).

For bundled Git, Python, Node.js, CUA Driver, and their license boundaries, see [Detailed System Requirements](../05-more/08-system-requirements-detail.md).

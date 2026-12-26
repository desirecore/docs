---
title: "Open Source Repositories"
description: "Overview of DesireCore's official open source repositories"
keywords: [open source, GitHub, repository, source code, contribute]
---

# Open Source Repositories

The DesireCore project maintains several official repositories on GitHub. Feel free to follow and contribute.

> **GitHub Organization**: [github.com/desirecore](https://github.com/desirecore)

## Core Repositories

| Repository | Description | Status |
|------------|-------------|--------|
| `desirecore` | DesireCore client main repository | Tentatively planned to open source after stabilization, subject to company funding and business strategy - not a final commitment. Decoupled modules will be open-sourced progressively |
| `desirecore-hostagent` | Native HostAgent platform code for GUI operations, device capabilities, discovery, pairing, and persistent execution | HostAgent usage depends on the edition and its supported device capabilities; it is not the standard macOS edition’s GUI-operation carrier. Windows, Linux, other desktop, and mobile implementations remain under development. Tentatively planned to open source after stabilization, subject to company funding and business strategy, and not a final commitment |

:::info Current platform carriers
In standard DesireCore v10.0.228, GUI operations on both macOS and Windows use the independent third-party CUA Driver included in the installer. HostAgent is a separate device-capability component; other editions may use different carriers. See [Third-Party Software and Licenses](./10-third-party-software.md) for component sources and licenses.
:::

## Documentation & Distribution

| Repository | Description | Status |
|------------|-------------|--------|
| [docs](https://github.com/desirecore/docs) | DesireCore documentation repository (this site) | Public |
| [agent-os](https://github.com/desirecore/agent-os) | Official distribution — download installers for Windows, macOS, and Linux | Public |

## Service Repositories

| Repository | Description | Status |
|------------|-------------|--------|
| `release-manager` | Staged rollout management service - multi-channel gradual rollout, emergency halt, version management | Private |

## Ecosystem Repositories

| Repository | Description | Status |
|------------|-------------|--------|
| [registry](https://github.com/desirecore/registry) | Official app and service registry | Public |
| [market](https://github.com/desirecore/market) | Official marketplace repository | Public |
| [agent-desirecore](https://github.com/desirecore/agent-desirecore) | DesireCore default Agent | Public |
| [config-center](https://github.com/desirecore/config-center) | DesireCore configuration center | Public |

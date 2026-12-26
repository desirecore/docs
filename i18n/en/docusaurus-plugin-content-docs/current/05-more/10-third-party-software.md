---
title: Third-Party Software and Licenses
description: Understand the independent third-party components shipped with DesireCore, including CUA Driver, Git, Python, and Node.js.
keywords: [third-party software, open-source licenses, CUA Driver, Git, Python, Node.js, GPL, MIT]
---

# Third-Party Software and Licenses

DesireCore ships several independent third-party programs or runtime archives to provide local capabilities out of the box. They are developed by their respective rights holders and supplied under their own licenses. Distribution with DesireCore does not transfer their trademarks, copyrights, or other ownership to DesireCore, and does not imply endorsement by the upstream projects.

This page is a user-facing summary of selected common components. It does not replace the complete license texts supplied with the installer, component archive, or corresponding release page. The materials accompanying your installed release control for exact versions, copyright notices, and license terms. In the desktop app, open Settings → About → Open source licenses and third-party notices to view the applicable notices and license texts. The components listed may vary by platform and edition. To verify an exact binary version, also check the version record accompanying that package.

## Currently Bundled Components

| Component | Use in DesireCore | Current source and license summary |
|-----------|-------------------|------------------------------------|
| CUA Driver | Local GUI automation on macOS and Windows editions that include this independent driver | [trycua/cua](https://github.com/trycua/cua); the driver is MIT-licensed and includes third-party license and attribution notices |
| Git | AgentFS history, checkpoints, and repository operations, run as an independent command-line subprocess | [Git](https://git-scm.com/about) is GPLv2; the current portable build comes from [dugite-native](https://github.com/desktop/dugite-native) |
| Python | Recommended Hatch-managed Python runtime that can be imported offline from an archive in the installer | CPython is primarily under the [PSF License Version 2](https://docs.python.org/3/license.html); the archive comes from [python-build-standalone](https://github.com/astral-sh/python-build-standalone) and contains dependencies under additional licenses |
| Node.js | Recommended Volta-managed Node.js runtime that can be imported offline from an official archive in the installer | The Node.js core is MIT-licensed; the official archive also includes software under multiple [third-party licenses](https://github.com/nodejs/node/blob/main/LICENSE) |

For example, the packaging and recommended-runtime manifests in the official DesireCore v10.0.228 source specify CUA Driver [0.77.0](https://github.com/trycua/cua/releases/tag/cua-driver-rs-v0.77.0) for macOS and [0.76.7](https://github.com/trycua/cua/releases/tag/cua-driver-rs-v0.76.7) for Windows; Git 2.53.0 (Git LFS 3.7.1); and recommended Python 3.13.9 and Node.js 26.13.0. These are the versions configured in that release’s source, not a guarantee that every edition bundles these components or that your device is using those runtime versions.

Standard DesireCore v10.0.228 uses CUA Driver for local GUI operations on macOS and Windows. Some other macOS editions use the HostAgent companion app instead. These are separate components; consult their respective notices and responsibility boundaries. See [GUI Desktop Automation](../02-user-guide/09-capabilities/05-computer-use.md).

## Why One License Name Is Not Enough

Statements such as “CUA Driver uses the MIT License,” “Python uses the PSF License,” or “Node.js uses the MIT License” describe the main project, but do not automatically describe an entire binary archive:

- CUA Driver’s `LICENSE.md` contains the main license, and `THIRD_PARTY_NOTICES.md` lists other included third-party projects and their license and attribution information. Check both.

- A standalone Python distribution links or includes components such as OpenSSL, libffi, and SQLite. python-build-standalone directs downstream consumers to inspect each distribution's license metadata and license texts; the set can vary by build date, platform, and feature selection.
- The official Node.js `LICENSE` lists attribution and license terms for dependencies in addition to the core MIT terms.
- Git is GPLv2 software. A distributor of Git binaries must provide the complete corresponding source for that exact binary, or use another valid method allowed by GPLv2. It is not sufficient to assume that users can locate an arbitrary upstream version.
- Permissive licenses commonly still require copyright and license notices to be retained. “Free to use” does not mean “without conditions.”

DesireCore therefore treats these as separate third-party distributions and retains release-specific version, source, and license materials. Corresponding sources listed for the v10.0.228 Git version above include [Git 2.53.0](https://github.com/git/git/tree/v2.53.0) and the [dugite-native v2.53.0-3 build scripts](https://github.com/desktop/dugite-native/tree/v2.53.0-3).

## Ordinary Use and Redistribution

Using these bundled components within DesireCore normally requires no separate installation and does not change ownership of documents, code, or other content you create with DesireCore.

If you copy the installer, extract a component, produce a modified build, or redistribute it to third parties, additional attribution, license-text, corresponding-source, change-notice, or trademark obligations may apply. You are responsible for reviewing the complete license materials in the version you intend to distribute. This page is not legal advice for a specific use case.

Third-party components are supplied under their respective licenses and may include “as is,” no-warranty, and limitation-of-liability terms. DesireCore does not promise that they will work with every device, application, or purpose, and cannot control future upstream versions, compatibility, security fixes, or service availability. See the [Terms of Service](../terms.md) for additional use boundaries.

## Primary Sources

- [CUA official repository and MIT License](https://github.com/trycua/cua)
- [Git official license summary](https://git-scm.com/about) and [full GPLv2 text](https://www.gnu.org/licenses/old-licenses/gpl-2.0.html)
- [Python official license](https://docs.python.org/3/license.html) and [python-build-standalone licensing notes](https://gregoryszorc.com/docs/python-build-standalone/main/running.html#licensing)
- [Official Node.js downloads](https://nodejs.org/en/download) and [Node.js LICENSE](https://github.com/nodejs/node/blob/main/LICENSE)

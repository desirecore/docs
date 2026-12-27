---
title: About & Updates
description: View DesireCore version information, check for updates, switch update channels, and consult legal documents.
keywords: [version, update, about, changelog, feedback, update channel, rollout, beta]
---

# About & Updates

On the "About" page you can view the current version, check for updates, and consult the Terms of Use and Privacy Policy.

## Viewing Current Version

1. Open **Settings** and select **About** near the bottom of the sidebar.
2. Read the number in the **Version** row, such as `v10.0.223` in the screenshot below.
3. When reporting an issue, include this number, your operating system, and what happened.

![English About page showing the version number and entries for terms, privacy, and third-party notices](/img/user-guide/settings/about/about-version-en.png)

The number identifies the version currently running. Seeing it does not mean an update check has completed; see the update instructions below.

## Checking for Updates

1. Open **Settings → About** and click **Check for Updates** beside **Version**. You do not need to click the version number first.
2. Wait for the result. If **Check Failed, Click to Retry** appears, check connectivity and proxy settings before retrying.
3. When an installable update is offered, follow the displayed choices to download, defer, or restart for installation. Save your work first, wait for installation to finish, then check the version number.

The version number identifies the app currently running. A failed check does not confirm that it is up to date; a version number alone also does not explain why a particular update has not been offered.

Starting with desktop v10.0.233, new version checks pause while an update is downloading or awaiting installation. Checking during that time reports local download progress or the downloaded version awaiting installation, not a fresh query for the latest release. Wait until the current operation ends before checking again. Before installing, verify the displayed channel and version; if the original install target has become invalid or changed, select and confirm it again.

If a full installer download is interrupted, you do not need to delete the partial download immediately. The app can resume downloading an installer of the same version and matching SHA-512 digest from a mirror that supports resuming. A mirror that does not support resuming may require a full download again; the completed file is still verified. After restarting the app, it still checks versions normally. If the manually selected version is still available and eligible to resume, confirm the original target as prompted. Not every interrupted download can resume.

### Automatic Updates and Manual Version Switch

**Auto-update this channel** controls background downloads for the selected channel. Its description says “Silently download new versions and prompt to restart.” Enabling it requires confirmation; cancel to keep the setting unchanged. Choosing a channel and enabling automatic updates are separate actions. When idle, v10.0.233 selects the latest version offered to this device on the current channel rather than always continuing an older interrupted automatic download.

To inspect historical versions on Stable or Beta, click **Choose…** beside **Manual Version Switch**; on Alpha, use its separate version selection entry. v10.0.233 hides these entries during download, so wait for the download to finish. Check the target version, compatibility, and your backup before deciding to download or install. Selecting a channel does not confirm that an update package has been installed.

## Update Channels

The **Update Channel** menu contains:

| English interface | Chinese interface | Use |
| --- | --- | --- |
| Stable | 稳定版 | Preferred channel for everyday use |
| Beta | 测试版 | Early access to changes that may still have issues |
| Alpha | 内测版 | Earlier, higher-risk versions; read the additional warnings carefully |

### Switch a Channel

1. Open **Settings → About → Update Channel** and select a channel.
2. Read the confirmation. Cancel keeps the previous channel; confirming should update the channel name on the page.
3. Reopen About and check that your choice was kept. Subsequent update checks use that channel.

![English Update Channel menu showing Stable, Beta, and Alpha](/img/user-guide/settings/about/about-channel-en.png)

Switching back to Stable changes the update source and leaves the installed version in place. Updates require internet access and an available package. Back up work devices before switching.

## Legal Documents and Third-Party Notices

Open **Settings → About** to find these read-only documents:

| Entry | What it contains |
| --- | --- |
| **Terms of Service** | The agreement governing use of DesireCore |
| **Privacy Policy** | Data collection, processing, and related choices |
| **Open source licenses and third-party notices** | Components distributed with or adapted into DesireCore, and their licenses |

### Read the Terms or Privacy Policy

1. Click **Terms of Service** or **Privacy Policy** to open its reading window.
2. Scroll inside the document to read longer content. The version below its title belongs to the document, separately from the app version.
3. Click **Close** at the bottom to return to About.

![The in-app Terms of Service reading window with its document version, text, and Close button](/img/user-guide/settings/about/about-terms-en.png)

### Read Component Licenses

1. Click **Open source licenses and third-party notices**.
2. Find a component and click its entry to expand the notice.
3. If **Full license text** is offered, expand it to read the original text. Click **Close** when finished.

![Third-party notices window listing component names and licenses with expandable entries](/img/user-guide/settings/about/about-notices-en.png)

:::tip
Third-party notices and licenses may remain in their original language after you change the interface language. To find a full license, expand both the component and its “Full license text” entry. Wait for loading to finish, or use the displayed retry action if loading fails.
:::

## Feedback and Issue Reporting

If you encounter problems or have improvement suggestions while using:

- **GitHub Issues**: Submit an Issue in DesireCore's GitHub repository
- **Community Discussion**: Join the DesireCore community to participate in discussions

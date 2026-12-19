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

:::info
The check for updates feature is available in the desktop client.
:::

### Automatic Check

DesireCore automatically queries the update server for new versions **every 5 minutes** after startup. No manual action is needed — the system silently checks in the background.

### Manual Check

1. In the About section, click the **Version** line
2. "Check for Updates" will appear on the right, click to start checking
3. Check results:
   - **Up to Date**: You're using the latest version
   - **New Version vX.X.X**: Update available, system will automatically start downloading
   - **Check Failed, Click to Retry**: Network anomaly, try again later

### Update Process

When a new version is detected:

1. The system automatically downloads the update package from the fastest available source, showing download progress percentage on the right
2. After the download completes, the app prompts you to start installation or handle it later
3. On Windows, selecting **Exit App and Upgrade Automatically** closes the main app and opens a separate upgrade-progress window. Wait for installation to finish, then launch the new version from that window. On other platforms, follow the displayed restart or installation flow
4. Selecting **Later** temporarily suppresses repeated reminders

:::warning Do not manually restart during a Windows update
While the upgrade-progress window is running, do not start DesireCore again or terminate update-related processes. If the upgrade fails, use the progress-window action to open the installation directory and preserve the error details for troubleshooting.
:::

:::tip Multi-source Smart Download
DesireCore maintains multiple download sources (CDN, build servers, GitHub Releases, etc.). Before downloading, the system automatically **speed-tests** each source and picks the fastest one, improving download speed and reliability. If one source is unavailable, it automatically falls back to another.
:::

### Staged Rollout

New versions are typically delivered via **staged rollout**. This means a new version isn't pushed to everyone at once — it's first rolled out to a subset of users, and expanded to more users once stability is confirmed. If you haven't received an update yet, this is normal behavior. Please be patient.

## Update Channels

DesireCore provides two update channels:

| Channel | Description |
|---------|-------------|
| **Stable** | The default channel. Thoroughly tested releases suitable for most users |
| **Beta** | Early access to the latest features, may include changes that haven't been fully validated. Suitable for users willing to help test |

### Switching Update Channels

1. Open the **Settings** panel
2. Find **Update Channel** in the **About** section
3. Select **Stable** or **Beta**

After switching channels, the new channel will be used on the next automatic check.

:::caution
Switching to the Beta channel may result in receiving versions that are not yet fully stable. If you encounter issues, you can switch back to Stable at any time. Switching back does not automatically downgrade — you'll receive an update once a newer version is released on the Stable channel.
:::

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

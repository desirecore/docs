---
title: Language Settings
description: Change DesireCore's interface language and choose a separate dictation language for chat inputs.
keywords: [language, internationalization, i18n, Chinese, English, dictation, settings]
---

# Language Settings

In published v10.0.232, open **Settings → Language** to choose the interface language; choose dictation language for ordinary chat inputs separately in **Settings → Speech**. The interface language controls menus, buttons, and setting labels. The dictation language is used for speech recognition in chat inputs. Each choice is saved independently; changing one does not change the other.

The screenshots on this page are older interface examples; follow the instructions below for v10.0.232.

## Switch the interface language

1. Click **Settings** at the bottom left, then select **Language**.
2. Open the dropdown beside **语言 / Language**.
3. Choose **English** for English, or **Simplified Chinese** for Chinese. In the Chinese interface, the Chinese option is labeled **简体中文**.

![Interface language menu in the English settings page, showing Simplified Chinese and English](/img/user-guide/settings/language/language-menu-en.png)

The settings title, sidebar, and buttons update immediately, without restarting. Closing and reopening Settings keeps the selected language. The older example below is retained to illustrate that changing interface language does not also change dictation language. In the current version, dictation settings have moved to the Speech page; do not use the older layout as the current guide:

![English interface with Dictation language still set to Chinese](/img/user-guide/settings/language/language-settings-en.png)

## Set the dictation language separately

Open **Settings → Speech → Dictation language** and choose **Chinese**, **English**, or **Auto-detect**. This preference belongs to the current client and applies when you next start dictation in an ordinary chat input. For immersive conversations, choose the input language in the agent’s settings. Changing this preference does not turn on the microphone.

The image below is an older layout example; use the Speech page in the current version:

![Dictation language menu offering Chinese, English, and Auto-detect independently of the interface language](/img/user-guide/settings/language/language-dictation-en.png)

For example, you can keep a Chinese interface and select English dictation, or keep an English interface and select Chinese dictation.

:::info
Changing the interface language does not automatically translate text you have entered, files, or previous messages. State your preferred reply language in the conversation when needed.
:::

## Common sticking points

- **Cannot find “简体中文” to switch back?** Choose **Simplified Chinese** in the English menu. The **语言 / Language** label remains bilingual.
- **The interface is English but dictation still expects Chinese?** Open **Settings → Speech** and check **Dictation language** separately. It does not follow the interface selection.
- **Still unable to record after changing the language?** Check microphone access in system settings, then confirm the speech service is reachable.
- **Some original text remains in English mode?** User content, proper names, and bilingual labels can keep their original text. Switching languages does not translate that content. Report the specific location and a screenshot if an action label is translated incorrectly.

## Related pages

- [Appearance settings](./01-appearance.md): change the theme
- [Permission settings](./05-permissions.md): check microphone and other device permissions
- [Tool and command approval modes](../11-security/05-ai-approval.md): understand actions on approval cards

---
title: Language Settings
description: Change DesireCore's interface language and choose a separate dictation language for chat inputs.
keywords: [language, internationalization, i18n, Chinese, English, dictation, settings]
---

# Language Settings

Open **Settings → Language** to choose the interface language and dictation language separately. The interface language controls menus, buttons, and setting labels. The dictation language is used for speech recognition in chat inputs. Each choice is saved independently; changing one does not change the other.

## Switch the interface language

1. Click **Settings** at the bottom left, then select **Language**.
2. Open the dropdown beside **语言 / Language**.
3. Choose **English** for English, or **Simplified Chinese** for Chinese. In the Chinese interface, the Chinese option is labeled **简体中文**.

![Interface language menu in the English settings page, showing Simplified Chinese and English](/img/user-guide/settings/language/language-menu-en.png)

The settings title, sidebar, and buttons update immediately, without restarting. Closing and reopening Settings keeps the selected language. Here the interface is English while dictation remains Chinese:

![English interface with Dictation language still set to Chinese](/img/user-guide/settings/language/language-settings-en.png)

## Set the dictation language separately

On the same page, open **Dictation language** and choose **Chinese**, **English**, or **Auto-detect**. This choice applies when you next start dictation in a chat input; changing it does not turn on the microphone.

![Dictation language menu offering Chinese, English, and Auto-detect independently of the interface language](/img/user-guide/settings/language/language-dictation-en.png)

For example, you can keep a Chinese interface and select English dictation, or keep an English interface and select Chinese dictation.

:::info
Changing the interface language does not automatically translate text you have entered, files, or previous messages. State your preferred reply language in the conversation when needed.
:::

## Common sticking points

- **Cannot find “简体中文” to switch back?** Choose **Simplified Chinese** in the English menu. The **语言 / Language** label remains bilingual.
- **The interface is English but dictation still expects Chinese?** Check **Dictation language** separately. It does not follow the interface selection.
- **Recording still does not start after changing the language?** Check microphone permission and speech-service availability. Selecting a language neither grants microphone access nor tests the speech-service connection.
- **Some original text remains in English mode?** User content, proper names, and bilingual labels can keep their original text. Switching languages does not translate that content. Report the specific location and a screenshot if an action label is translated incorrectly.

## Related pages

- [Appearance settings](./01-appearance.md): change the theme
- [Permission settings](./05-permissions.md): check microphone and other device permissions
- [Tool and command approval modes](../11-security/05-ai-approval.md): understand actions on approval cards

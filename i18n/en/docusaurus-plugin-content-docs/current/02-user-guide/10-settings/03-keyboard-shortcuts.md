---
title: Keyboard Shortcuts
description: Find, customize, and reset DesireCore keyboard shortcuts, and resolve key conflicts.
keywords: [keyboard shortcuts, keyboard, search, customization, reset]
---

# Keyboard Shortcuts

Open **Settings → Shortcuts** to search for actions, see their current key combinations, and change shortcuts that support customization.

## Find a Shortcut

1. Open **Settings** and select **Shortcuts** in the sidebar.
2. Enter an action name, such as “New chat,” in the search box. You can also search descriptions or key names.
3. Read the key combination on the right. Clear the search box to restore the full list.

![Searching for New chat in Shortcuts shows the default Ctrl + N binding and the Edit button](/img/user-guide/settings/shortcuts/shortcuts-search-en.png)

Actions are grouped by use, such as chat input and workspace. Some entries are for reference only and have no **Edit** button.

## Change a Shortcut

To change “New chat” to `Ctrl + Alt + N`:

1. Search for “New chat,” hover over its row, and click **Edit**.
2. Press `Ctrl + Alt + N`. Pressing only modifiers such as `Ctrl` or `Alt` does not complete a combination; include another key, such as a letter.
3. Check the displayed combination and click **Save**. Click **Cancel** to leave the binding unchanged.

![After recording Ctrl + Alt + N, the shortcut row shows Save and Cancel buttons](/img/user-guide/settings/shortcuts/shortcuts-preview-en.png)

After saving, the row shows the new combination and a **Reset** button. The customized count appears at the top right of the panel. Saved combinations remain when you reopen the app.

![The saved New chat binding shows Ctrl + Alt + N, a customized count, and reset controls](/img/user-guide/settings/shortcuts/shortcuts-saved-en.png)

:::tip
Try the new combination in the screen where the action is used. Whether it runs also depends on the current page, keyboard focus, and whether your operating system reserves that combination.
:::

## Resolve a Key Conflict

If a new combination conflicts with an existing action, the row names that action and does not show **Save**. For example, assigning `Enter` to “New chat” shows a conflict with “Send Message.”

![Assigning Enter to New chat shows a conflict with Send Message and only a Cancel button](/img/user-guide/settings/shortcuts/shortcuts-conflict-en.png)

Press a different combination or click **Cancel** to keep the previous binding. A conflict message does not mean the new combination has been saved.

## Restore Defaults

- **Reset one action**: Find a modified entry and click **Reset** in its row. The default combination returns.
- **Reset every action**: When custom bindings exist, **Reset All** appears at the bottom right of the panel. After you click it, the customized count and the individual reset controls disappear.

:::warning
**Reset All** immediately clears every custom binding without a confirmation dialog. Write down any combinations you want to keep before clicking it.
:::

## Troubleshooting

| What you see | What to try |
| --- | --- |
| No Edit button | Hover over the row. If no button appears, the entry is for reference only. |
| Recording still waits after a key press | Include a letter, number, or another non-modifier key. |
| No Save button | Check for a conflict message and record a different combination. |
| Search returns no results | Use a shorter term or clear the box. After changing the interface language, search for names in that language. |
| A saved combination does not run the action | Return to the relevant page and check keyboard focus. Try another combination if the operating system or another app reserves it. |

## Related Pages

- [Language Settings](./02-language.md): Change the interface language
- [Permission Settings](./05-permissions.md): Check the permissions an action needs
- [Appearance Settings](./01-appearance.md): Adjust the theme

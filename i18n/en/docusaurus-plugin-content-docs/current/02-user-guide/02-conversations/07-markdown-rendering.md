---
title: Markdown and Chart Rendering
description: Learn how DesireCore renders Markdown, Mermaid, KaTeX, local file paths, and chart previews.
keywords: [Markdown, Mermaid, KaTeX, LaTeX, charts, formulas, file links]
---

# Markdown and Chart Rendering

Companion replies are rendered as rich Markdown. Headings, lists, tables, code blocks, formulas, and diagrams can be read directly in the chat, and copied either as plain text or as Markdown.

## Supported Content

| Content | Behavior |
|---------|----------|
| Headings, lists, and quotes | Formatted according to Markdown structure |
| Tables | Formatted automatically; scroll horizontally on narrow screens, or use the table's copy button to copy it as Markdown |
| Code blocks | Syntax highlighting and one-click copying of code; displaying code does not mean it has run |
| Mermaid | Successfully rendered diagrams open in preview; a vector diagram with source can be copied or exported as SVG or PNG |
| KaTeX / LaTeX | Inline and block math are typeset |
| `.md` paths | Resolvable Markdown paths can be opened from an assistant chat you can manage in the current app instance |
| Images | Click a loaded image to preview it; use Save image or Download original to save the file |

In official v10.0.235, chat Markdown can display available inline images, audio, and video directly. Images and videos reserve preview space before loading (usually with 4:3 and 16:9 display frames respectively), then fit the original content proportionally after loading. The frame's aspect ratio or dimensions do not establish the original file's resolution. In narrower chat areas, media previews adapt to the available width and audio controls can shrink to fit the space instead of forcing the entire page wider.

Once a supported inline image loads, click it to open the preview and switch between previewable inline images in the same message. Use the in-message video or audio controls to play, pause, or seek, as supported by the media and client. To save a file, hover over media that has a save action and select the displayed save icon; on touchscreens without hover, this icon is normally visible directly. If media has not loaded, wait for the message and media to finish loading before checking the actual file. Seeing a preview frame, playback controls, or a save icon does not establish that the file has loaded or been saved successfully.

## Mermaid Diagrams

For example, ask Companion: "Draw the expense approval process as a Mermaid flowchart." DesireCore renders complete Mermaid code blocks. While a reply is still coming in, a diagram may temporarily show "Rendering diagram…"; wait for the reply to finish.

1. Click the rendered diagram to open fullscreen preview.
2. Zoom with the wheel or the **Zoom in** and **Zoom out** buttons; drag to pan. **Fit to window** shows the whole diagram within the current window, while **Reset** restores the original scale and position.
3. To reuse the diagram, choose **Copy source** for the Mermaid text, or **Export SVG** or **Export PNG** to save the current vector diagram. Copy source is available only when the diagram has source text. Ordinary bitmap previews do not offer these vector export controls.
4. Click **Close** or press Esc to return to the conversation.

If rendering fails, DesireCore keeps the original code block so you can copy the source and ask Companion to correct it and output it again.

## Math Formulas

DesireCore supports common LaTeX syntax:

- Inline: `$E = mc^2$`
- Block: `$$\int_a^b f(x) dx$$`

Wider block formulas can scroll horizontally in their display area. For easier reading, ask Companion to split a very long formula across several lines.

## File Paths and Links

When Companion provides a Markdown file path in a chat you can manage in the current app instance, such as `docs/notes.md`, an inline path that can be resolved to one file may appear as a clickable link. Click it to read and open the file in the app. If the built-in workbench cannot open it, the system's default app may be used only when the client can access that host file.

If a filename is not a link or multiple files have the same name, ask Companion for the full path and check that it belongs to the current agent's working directory. Opening can still fail if the file was moved or access is unavailable. Paths in a remote runtime are not passed directly to a local system app.

:::info Safety boundary
These path actions are enabled only in assistant chats you have permission to manage. User input and unresolved paths do not automatically become such file actions. Displaying a path does not mean that the file has been opened or new file access has been granted.
:::

## Rendering Examples

The following examples show common Markdown elements in Companion replies:

**Code blocks** (with syntax highlighting and one-click copying):

````markdown
```python
def hello():
    print("Hello, DesireCore!")
```
````

**Tables** (automatically aligned, with horizontal scrolling on narrow screens):

```markdown
| Feature | Status |
|---------|--------|
| Rendering | ✅ |
| Copying | ✅ |
```

**Mermaid diagrams** (automatically rendered as visual diagrams):

````markdown
```mermaid
graph LR
    A[User input] --> B[Companion processing]
    B --> C[Return results]
```
````

**Math formulas** (typeset with KaTeX):

```markdown
Inline: $E = mc^2$
Block: $$\int_0^1 x^2 dx = \frac{1}{3}$$
```

## Troubleshooting Rendering

| Issue | What Happens | What to Do |
|-------|--------------|------------|
| Invalid Mermaid syntax | The original code block is kept instead of a diagram | Ask the Companion to correct the syntax and output it again |
| Invalid LaTeX formatting | The formula may not be typeset correctly | Check that the `$` delimiters are paired and ask Companion to output it again |
| Inconsistent table column counts | Some columns may be misaligned | Make sure each row has the same number of column separators |
| Unclosed code block | Subsequent content may be treated as code | Check that the opening and closing code fences match |

:::tip Practical Tips
- If a Companion's Mermaid diagram does not render, tell it: "The Mermaid syntax is invalid. Please fix it."
- To copy a single diagram, use **Copy source** in its preview; for the Markdown of the whole reply, choose **Copy as Markdown** in the message actions.
:::

## Copying

| Action | Result |
|--------|--------|
| Copy | Converts an assistant reply to plain text, retaining readable details such as code content, list markers, and link addresses |
| Copy as Markdown | Preserves the original Markdown body and code blocks, including tables and Mermaid source |

Use **Copy as Markdown** to transfer the whole reply to another Markdown editor. Use a copy button on an individual code block or table if you only need that block. Copying text does not copy the attachment files mentioned in it; save or download image attachments separately.


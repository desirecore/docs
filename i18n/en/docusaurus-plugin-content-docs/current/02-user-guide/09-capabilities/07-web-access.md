---
title: Web Access
description: Use Web Access for dynamic pages, signed-in sites, local bookmarks, and site patterns.
keywords: [Web Access, Browser, CDP, SitePattern, LocalBookmarks]
---

# Web Access

Reading a public article often doesn’t require a browser. Ask the agent to open the page when you need to use a signed-in dashboard, interact with a form, or capture what is on screen.

## Choose how to access a page

| What you can ask | What it uses |
|---|---|
| “Summarize this public article” | Search or static reading is often enough. A browser does not have to open. |
| “Open this URL” | Opens it in DesireCore’s built-in browser by default. Dynamic pages, sign-in, and interactions may need web access tools. |
| “Open this URL in my Chrome or Edge” | Uses the external-browser path you requested. It requires an available browser and permission. If the connection is unavailable, the agent should explain why rather than present the built-in browser as the external browser you chose. |

If a site asks you to sign in, check which window the agent opened. Being signed in to your everyday Chrome profile does not mean you are signed in to the built-in browser or a dedicated external browser profile. If you need to sign in yourself or complete a human verification step, do it on the actual page.

Richer browser controls, site patterns, and bookmark lookup are loaded as needed; execution depends on the platform, actual session, and permissions. Tool availability does not prove a page was opened or an action succeeded. Manual pause and resume behavior varies by client version. The following behavior is present in the v10.0.228 tagged source; the installed version’s actual interface and tool state are authoritative.

## Capabilities

| Capability | Description |
|------------|-------------|
| Tab control | Open, list, switch, and close browser tabs |
| Page actions | Click, scroll, type, and select elements |
| Screenshots | Capture page or element state for visual reasoning |
| CDP proxy | Use Chrome DevTools Protocol for finer page state |
| File upload | Select local files when needed; usually requires confirmation |
| Local bookmarks | Search Chrome/Edge bookmarks and history for URL hints |
| Site patterns | Record login entry points, selectors, action paths, and notes for a site |

## Browser tools and control

| Tool | Use it for |
|---|---|
| `BrowserAct` | Navigation, clicking, typing, waiting, and screenshots |
| `BrowserDevtools` | Inspecting or debugging network activity, cookies, site storage, console output, and performance; raw CDP calls |

Both tools check permission to operate the current session and follow approval rules. A click receipt may establish only that the action was dispatched. Observe the actual page to establish whether a form was submitted, navigation completed, or a change was saved. If dispatch is unknown or the connection is lost, do not blindly repeat an action with external effects.

### Letting the agent continue after manual interaction

1. In versions that use this behavior, the user and agent can interact with the same built-in browser session concurrently. The default is Only when I select pause: ordinary page or pointer actions do not automatically pause the agent. When my pointer enters the page is another setting.
2. Select Pause the agent if you need to work on the page yourself. The agent may resume on its own when the task requires the browser. To keep it waiting, explicitly say so in chat. You can also select Let the agent continue or send a continuation instruction in the same conversation. The basic BrowserResume entry point does not require the Web Access skill to be loaded first, but session and authorization checks still apply.
3. The page may have changed in the meantime; the agent should reread the actual page and target tab rather than repeat its earlier action.

Resuming does not replay interrupted commands.

### Handling control errors

| Reported condition | What to do |
|---|---|
| Paused or session permission unavailable | Check session identity, pause state and permissions. Versions that use this behavior do not require exclusive takeover; legacy ownership handback still follows its authorization rules. |
| Session closed or crashed | Check task progress before opening another session |
| Browser space was deleted | The old session is invalid; select or create an available space |

The error receipt explains the cause. Check the page and completed actions before retrying.

## SitePattern

SitePattern stores per-site experience that helps the agent remember how to use a particular website:

- Login entry points and common redirects
- Locations of search boxes, filters, and export buttons
- Common errors and popup-handling tips
- Pages that require waiting for dynamic content

Validation is performed before saving a site pattern to prevent invalid or overly broad rules.

## LocalBookmarks

LocalBookmarks searches the local browser's bookmarks and history for URL hints. It does not log in automatically or bypass permissions—it simply helps the agent find entry points to systems you use frequently.

## Safety

- Website access uses `http` and `https` URLs by default; local HTML pages are subject to readable-directory and tool permissions
- Actions with external impact, such as uploads, form submissions, deletion or publication, require authorization under the actual tool rules and effective approval mode; not every mode displays a human approval card
- Browser sessions try to isolate tabs to avoid cross-task contamination
- Screenshots, page content, or developer-tool results can contain sensitive material and enter the current task context. Avoid opening unrelated tasks on sensitive pages or using screenshots or full-page snapshots to read credentials just entered into a non-password field

## Relationship to WebFetch / WebSearch

DesireCore's web capabilities are organized in three tiers. The agent automatically selects the lowest-cost option that can complete the task:

| Tier | Tool | Use case | Notes |
|------|------|----------|-------|
| 1 | WebSearch | Find public information, news, and technical docs | Usually uses server-side search or an independent search API; may fall back to a browser |
| 2 | WebFetch | Read the body of a known URL | Smart content extraction, ad/navigation removal, 15-minute cache |
| 3 | Web Access | Dynamic pages, signed-in dashboards, SPA forms, screenshots | Launches a controlled browser and simulates real user interaction |

If static fetching is sufficient, the agent does not open a browser.

## Typical Scenarios

| Scenario | Recommended tool | Reason |
|----------|-----------------|--------|
| Look up API documentation | WebSearch | Public information; a search suffices |
| Read a blog post | WebFetch | Static page; direct content extraction |
| Check a management dashboard | Web Access | Requires login and page interaction |
| Operate a single-page application | Web Access | Content is dynamically rendered by JavaScript |
| Fill out and submit an online form | Web Access | Requires typing and clicking |
| Capture the current page state | Web Access | Requires screenshot capability |

:::tip Automatic Fallback
WebSearch first tries declared server-side search for the current model (P0), then configured independent search APIs (P2), then server-side search on other eligible declared models (P1), and finally an isolated browser-control subagent (P3). A successful earlier tier or a provider configured to stop on failure may end the search early. Cache hits, missing configuration, the remaining budget, or cancellation can also affect which tiers actually run; other models may incur usage charges. Check the actual search receipt for the source, fallback outcome, and status. Tool availability or an attempted search does not prove results were obtained.

Independent search APIs (P2) may also incur separate charges, such as per-call charges. If an official cloud search source configured to stop on failure fails or is cancelled during its request, the receipt warns that the request may already have been charged, advises against retrying the search with identical or rephrased parameters, and stops further fallback. This does not mean every failed request was charged. Check the provider’s usage records where available; a displayed unit price is not proof of an actual debit.
:::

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
| “Open this URL in my Chrome or Edge” | Make sure the browser you chose is available and you’ve allowed the connection. If it fails, check the browser and its permissions; the agent should not switch to the built-in browser without your agreement. |

Sign in or complete any human verification in the window the agent actually opened or resumed. The built-in browser and dedicated external profiles may have separate sign-ins from your usual Chrome profile. A request to launch an external browser does not prove that the agent is connected to the actual page or can interact with it. Check which browser and original tab the agent is using; do not treat the state of a built-in browser page as the result from the external browser.

Advanced controls, site patterns, and bookmark lookup load on demand. Availability depends on your platform, session, and permissions.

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

Both tools require session permissions and follow approval rules. A receipt may only show that the browser received a click command. Check the page for a confirmation, a redirect, or a saved change. If the connection drops, confirm the outcome before trying again to avoid duplicate submissions.

### Letting the agent continue after manual interaction

:::info Effective version
`v10.0.225+` (sharing control of the built-in browser and allowing the agent to resume paused actions).
:::

With the default **Only when I select pause** setting, the agent can keep working as you move the pointer or click. To pause automatically, choose **When my pointer enters the page**.

1. Select **Pause the agent** before taking over. The agent can resume on its own. To keep it waiting, say “Wait until I tell you to continue” in chat.
2. Finish signing in or filling out the form. If you changed tabs or edited the page, tell the agent which page to use and what to do next.
3. Select **Let the agent continue** or ask it to continue in the same chat. Session permissions still apply. Resuming skips any interrupted commands instead of replaying them.

### Handling control errors

| Reported condition | What to do |
|---|---|
| Paused or missing session permissions | Check your session and permissions. If paused, select **Let the agent continue**. On older clients, follow any prompt to return control. |
| Session closed or crashed | Check task progress before opening another session |
| Browser space was deleted | The old session is invalid; select or create an available space |

The error receipt explains the cause. Check the page and completed actions before retrying.

In the v10.0.233 built-in browser, when a page fails to open, use the available error-page actions to retry the current page or edit its address. If an eligible page is already open, you may also switch to it. Not every error offers every action. If the failure occurred after filling in or submitting information, verify the actual outcome before deciding whether to retry.

## SitePattern

SitePattern stores per-site experience that helps the agent remember how to use a particular website:

- Login entry points and common redirects
- Locations of search boxes, filters, and export buttons
- Common errors and popup-handling tips
- Pages that require waiting for dynamic content

Validation is performed before saving a site pattern to prevent invalid or overly broad rules.

## LocalBookmarks

LocalBookmarks searches the local browser's bookmarks and history for URL hints. It does not log in automatically or bypass permissions—it simply helps the agent find entry points to systems you use frequently.

In v10.0.233, unreadable or invalid bookmark files are distinguished from a successful search with zero matches. Available matches are retained with an incomplete-search notice; if no usable results remain, the search may return a failure instead. When you see a failure or incomplete-search notice, check the relevant browser data and current read scope rather than treating it as proof that no matching bookmarks exist.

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

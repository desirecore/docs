<p align="center">
  <img src="static/img/icon.png" alt="DesireCore Logo" width="80" />
</p>

<h1 align="center">DesireCore Docs</h1>

<p align="center">
  <a href="https://docs.desirecore.com">docs.desirecore.com</a> · DesireCore 官方文档站
</p>

<p align="center">
  <a href="https://docs.desirecore.com"><img src="https://img.shields.io/website?url=https%3A%2F%2Fdocs.desirecore.com&label=docs" alt="Website"></a>
  <a href="https://docs.desirecore.com"><img src="https://img.shields.io/badge/deployed%20on-Vercel-000000?logo=vercel" alt="Deployed on Vercel"></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/code-MIT-green" alt="Code License: MIT"></a>
  <a href="./LICENSE-docs"><img src="https://img.shields.io/badge/docs-Custom%20Terms-lightgrey" alt="Documentation Rights: Custom Terms"></a>
</p>

---

## About

This is the source repository for [DesireCore](https://www.desirecore.com) documentation, built with [Docusaurus 3](https://docusaurus.io/).

DesireCore is a **Agent OS** — a cross-platform desktop app that gives you an AI companion capable of learning, executing, auditing, and rolling back.

## Prerequisites

- [Node.js](https://nodejs.org/) >= 20
- [pnpm 10.34.9](https://pnpm.io/), pinned in `package.json`. Use Corepack (if available) to select it, or install that exact pnpm version. pnpm 11 uses a different dependency build-script policy.

## Getting Started

```bash
# If using Corepack, enable pnpm first (once): corepack enable pnpm
pnpm --version # 10.34.9
pnpm install --frozen-lockfile

# Start local dev server
pnpm start
```

The dev server runs at `http://localhost:3000` with hot reload.

## Build

```bash
pnpm build
```

Static output is generated in the `build/` directory.

## Deployment

Merging a pull request into `main` or pushing to `main` automatically triggers deployment. Publish through Git and wait for the deployment result; no manual Vercel deployment command is needed.

## Project Structure

```
docs/
├── docs/              # Markdown source (Chinese, default)
├── i18n/en/           # English translations
├── src/
│   ├── css/           # Custom styles (Liquid Glass design system)
│   └── theme/         # Theme overrides
├── static/img/        # Images & favicon
└── docusaurus.config.ts
```

## Internationalization

The site supports **Chinese** (default) and **English**. To start the dev server in English:

```bash
pnpm start -- --locale en
```

To generate translation files:

```bash
pnpm write-translations -- --locale en
```

## Contributing

Contributions are welcome! To contribute:

1. Fork this repository
2. Create a feature branch (`git checkout -b feat/my-change`)
3. Commit your changes (`git commit -m 'feat: add something'`)
4. Push to the branch (`git push origin feat/my-change`)
5. Open a Pull Request

Please follow [Conventional Commits](https://www.conventionalcommits.org/) for commit messages.

### Feature effective versions（生效版本）

Follow the same convention as [AGENTS.md](./AGENTS.md) when writing or revising effective-version notes:

- Normalize existing client-version constraints, including vague wording such as “newer versions” or “clients containing this change.” Add a note to new content only when its feature requires an explicit effective version. Do not force version requirements onto pages that never mentioned them or propagate requirements through related features or links.
- Use a Docusaurus `info` callout titled **生效版本** in Chinese or **Effective version** in English. Write the version as inline code in the form `vX.Y.Z+`; `+` includes the named version and all later versions.
- Keep a documented introduction version. When the effective version is uncertain, use `v10.0.178+`. Do not replace a known version with the default; standing instructions retain `v10.0.179+`.
- Place the callout near the beginning of the relevant page or section and name the affected feature. A constraint on one feature must not imply that every feature on the page requires that version. Keep the callout separate from prose paragraphs and other callouts.
- When both locales already state a constraint for the same feature, their version and feature scope must agree. Do not add a constraint to a translation that had none merely to match formatting.
- State the client version the user needs directly. Omit internal caveats such as “implemented on the development branch,” “availability depends on the installed package,” or “confirm that the package includes this capability.” Preserve platform, permission, and provider eligibility conditions that affect use, expressed as requirements users can understand or check. For a feature that is not available, say so directly.
- Release history, unimplemented plans, OS/runtime requirements, agreement revisions, configuration versions, and example content versions retain their own meaning and numbering.

Use the following format, replacing the example version and feature name as appropriate:

````markdown
:::info 生效版本
`v10.0.178+`（功能名称）。
:::

:::info Effective version
`v10.0.178+` (feature name).
:::
````

Keep this convention and AGENTS.md consistent when updating either file.

### Writing for end users

- Explain what a feature does, where to use it, what it requires, and how to resolve problems.
- Keep development branches, merge status, source configuration snapshots, internal release gates, and component migration plans out of user instructions. Never ask users to check these details.
- Replace implementation-status caveats with an effective version, current support scope, or visible steps. Keep component names and technical details when they help with configuration, troubleshooting, permissions, or licenses.
- Keep advice for documentation authors out of user-facing prose. Apply this approach in both languages while preserving actual limitations and authorization conditions.
- Lead with the reader’s task, where to start, and how to recognize success. Use labels from the interface, give actionable troubleshooting steps, and explain mechanisms only when useful.
- Answer one question per paragraph. Number sequential steps and use tables to compare states or options. Give case studies concrete inputs, a sample task, expected results, and points for human review.
- Use precise verbs in place of jargon such as “empower,” “enablement,” and “close the loop.” Remove slogans, unverified comparisons, and unsupported promises about time, results, or reliability.
- Explain what a status confirms and what to check next. Combine repetitive disclaimers. Keep warnings about safety, privacy, authorization, charges, data integrity, and irreversible actions near the relevant steps.
- Distinguish product behavior from user instructions and expected agent behavior. Explain how permissions and approvals affect execution. Separate saving, validation, authorization, execution, and recovery limits. An example request is no guarantee of enforcement.
- Write naturally in each language. Check that navigation, conditions, risks, and outcomes agree. Explain technical evidence only for troubleshooting. Omit source tags, asset manifests, internal verification steps, and editorial rationale.

### Diagrams

[Diagram colors](./src/css/diagrams.css) are shared by tables, Mermaid flowcharts and SVGs. For Mermaid, give the flowchart an `accTitle` and use the node classes `:::accent`, `:::info`, `:::special`, `:::caution` or `:::danger` for emphasis. Horizontal steps stack on small screens.

For a new SVG, include `<!-- palette -->` inside the root element and use variables such as `fill="var(--ink)"`. Run `pnpm diagrams:sync` after changing colors or adding variables. This embeds the colors needed by each image so it can follow the page theme. Use `pnpm diagrams:sync --check` to check for stale palettes without writing files.

### API documentation

Public API guides live in `docs/07-api/`, with matching English files under `i18n/en/docusaurus-plugin-content-docs/current/07-api/`. Keep endpoint provenance and publication scope in [api/endpoint-catalog.json](./api/endpoint-catalog.json); follow [the API maintenance guide](./api/README.md) when updating contracts and examples.

Run `pnpm api:check` to check the selected bilingual pages and JSON examples. After `pnpm build`, run `pnpm api:check -- --build` to check their local routes, language links, canonical URLs, and sitemap entries. The check does not certify client implementation or replace request and response validation.

## License

- Source code, theme customizations, and project configuration in this repository are licensed under the [MIT License](LICENSE).
- Documentation text and translations under `docs/` and `i18n/` are copyright © 2026 Yunnan Solar Corona Technology Co., Ltd. and are not licensed under MIT.
- Subject to the terms set out in [LICENSE-docs](LICENSE-docs), the documentation content may be copied, republished, distributed, translated, and publicly displayed, but modified versions and derivative works may not be distributed or created without prior written consent.

---

<p align="center">
  <a href="https://www.desirecore.com">Website</a> · <a href="https://docs.desirecore.com">Docs</a> · <a href="https://github.com/desirecore/docs/issues">Issues</a>
</p>

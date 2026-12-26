---
title: Translation Assistant
description: Use the translation assistant to handle technical documents, business emails and localized text with unified terminology and style.
keywords: [Translation, Multilingual, Localization, Glossary, Translator]
image: /img/use-cases/covers/cover-translation.jpg
---

# Translation Assistant

## Keep terminology consistent

Provide the source text, a glossary, and the intended audience. Review a sample for tone before translating the full document, then check names and numbers.

| Step | Details |
|-----------|----------------|
| When to use it | Sending API documentation to overseas clients, replying to foreign-language emails, preparing product localization content |
| What to prepare | Source text, target language, reader identity, product terminology glossary, historical translation style |
| Common difficulties | Inconsistent terminology, stiff literal translations, code/API names/legal/business wording prone to errors |
| What to delegate | Translator generates translation based on glossary, lists key terminology, style choices and ambiguous sentences |
| What to review | User receives reviewable translation, focusing on professional terminology, client-sensitive expressions and contextual consistency |

## Recommended Agent

**Translator** — Suitable for business documents, technical materials, product localization and cross-language email communication. Translation quality across Chinese, English, Japanese, Korean, French, German, Spanish, Russian and other languages depends on the current model and materials; validate a representative sample first.

## Teaching First: Master Your Terminology and Style

> The biggest challenge in long-term translation projects is terminology inconsistency. The same product name, feature name or industry term should maintain the same translation across documents.

### Teaching Rules

```
You: Here's our official product glossary. First confirm you can read it, and save the translation rules within the authorized scope for future use.
     [Upload Product Glossary (Chinese-English).xlsx]
     I also have a few style requirements:
     1. Always use American English spelling, e.g., "organize" not "organise" (mandatory)
     2. Technical docs: concise and direct, avoid overly polite phrasing (preference)
     3. Marketing docs: upbeat tone, use short sentences for better rhythm (preference)

Translator: I'll first check whether the file can be read, the glossary version,
            and its fields, then list the terms used in a sample translation.
            My understanding: prioritize approved glossary translations and use
            American English spelling. Technical docs go concise; marketing docs go lively.
            If saving succeeds, I'll report the actual location and content. Please check.

You: That's correct. Check the save result, then validate it using a new sample.
     I'll provide the new glossary when it changes.
```

This is a teaching example. Before translating, verify that the current agent actually read the glossary, then check terminology and tone against a sample. For future reuse, check the actual saved location, content, and whether later tasks load the rules. Share the new glossary when it changes, to avoid mixing versions.

## Complete Conversation Example

This translation example uses fictional source material. The API rate limits and estimated development timeline in the email are supplied example values, not DesireCore product limits or delivery commitments.

```
You: Help me translate this API documentation into English. Make sure technical terms are accurate.

    "用户认证
    所有 API 请求必须在请求头中包含认证令牌。
    请求频率限制：
    - 免费版：每小时 100 次请求
    - 专业版：每小时 10,000 次请求
    请求示例：`GET /users/{id}`"

Translator: Text type identified: Technical Documentation
         Translation result:

         User Authentication
         All API requests must include an authentication token
         in the request header.

         Rate Limiting:
         - Free tier: 100 requests per hour
         - Pro tier: 10,000 requests per hour
         Example request: `GET /users/{id}`

         Terminology:
         - 认证令牌 → authentication token
         - 请求头 → request header
         - 请求频率限制 → rate limiting

         Compare with the source: `GET /users/{id}` stays unchanged, as do the limits and time units.

You: Also help me translate a client email from Chinese to English,
    make it formal, business style.

    "感谢贵方对我司产品的关注。关于定制化需求，
    我们的技术团队已完成评估，预计开发周期为 2 周。"

Translator: Text type identified: Business Email (Formal)

         Thank you for your interest in our products.
         Regarding your customization requirements,
         our technical team has completed the evaluation.
         The estimated development timeline is two weeks.

         Translation notes:
         - "贵方" doesn't need an equivalent expression in English, use "your" directly
         - "我司" translates to "our" only, avoiding over-formality
         - Number "2 周" uses "two weeks" spelled out, more appropriate for formal emails

        Review suggestion: check the source's evaluation status and estimated two-week timeline;
        do not turn an estimate into a commitment.
        If the glossary was actually read, list the version, terms used, and their translations.
        If an execution receipt is available, check actual inputs and tool results;
        this fictional dialogue is not an execution receipt.
```

## Key Steps

1. **Define Reader and Purpose** — The same Chinese text will be translated differently for developers, clients, legal or marketing
2. **Prepare Localization Package** — Provide glossary, product names, variable/placeholder rules, style guide and historical translations
3. **Translate by Context** — Technical docs preserve code and API names, marketing copy preserves tone, UI text considers length and button context
4. **Terminology and Format QA** — Check terminology consistency, number units, links, variables, punctuation and untranslatable content
5. **Consolidate Translation Memory** — Request saving confirmed terms and expressions, verify the actual save result, and check the loaded version before batch translation

## Final Deliverable

A reviewable translation, usually accompanied by terminology mapping, style notes, untranslatable items and sentences that could be ambiguous in the source text.

:::tip Best Practices
- Before translation, tell the agent the document's purpose and target audience (e.g., "API documentation for American developers"), the translation style will be more stable
- If you have internal company glossaries, provide them upfront, check that the agent read the correct version, and spot-check the translation for consistency
- For long documents, translate in batches and confirm terminology consistency between each batch
- Legal documents, contracts and other critical translations should be reviewed by legal professionals for final approval
- Before batch translation, confirm unified glossary and style requirements, then send multiple documents to the translator for processing
- For product interface and help center translations, check variables, button lengths, links and screenshot context—don't just look at the sentences themselves
:::

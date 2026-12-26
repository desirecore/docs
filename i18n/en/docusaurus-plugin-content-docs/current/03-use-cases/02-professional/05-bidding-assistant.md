---
title: Bidding Assistant
description: Use the Bidding Assistant agent to assist with tender document interpretation, qualification self-review, bid preparation and submission checks.
keywords: [Bidding, Bid Document Preparation, Qualification Review, Pricing Strategy, Bid Management]
image: /img/use-cases/covers/cover-bidding-assistant.jpg
---

# Bidding Assistant

## Check a bid for missing documents

Give the Agent authorized tender documents, addenda and deadlines. Ask it to match qualification, pricing and formatting requirements to supporting documents and owners, then flag gaps. This is an illustrative workflow, not a promise of qualification, a specific efficiency improvement or a successful award.

| Step | Details |
|-----------|----------------|
| When to use it | After receiving tender documents, need to complete qualification assessment, proposal writing and material submission before deadline |
| What to prepare | Tender documents, company qualifications, track record, personnel certificates, bid templates, pricing worksheets |
| Common difficulties | Qualification gaps discovered too late; scoring criteria not fully analyzed; signatures, stamps and attachment lists easily missed |
| What to delegate | Bidding Assistant extracts timeline, qualification requirements and scoring criteria, matches qualifications and track record, generates checklists |
| What to review | Bid lead gets qualification self-review, bid framework and pre-submission checklist, then coordinates commercial, technical and finance to proceed |

## Recommended Agent

**Bidding Assistant** — Suitable for tender document interpretation, qualification self-review, technical proposal framework, pricing estimation and bid document completeness checks.

## Teaching First: Build Your Company Profile

> The most time-consuming part of bidding is repeatedly compiling company qualifications and past performance. Maintain qualification and track record libraries in advance—subsequent projects will be easier to match materials.

### Teaching Rules

```
You: Use this only for internal initial bid screening:
     [Provide authorized company qualification and project records]
     Three internal business agreements:
     1. Profit margin must be at least 15% (illustrative internal business floor)
     2. Prefer truthful projects in the same industry and of similar scale
     3. Use the company template, unless mandatory tender formatting takes priority
     List the material actually read, its version and missing items.
     Do not save long-term memory yet.

Bidding Assistant (mock response):
    I understand these as working agreements for this screening,
    not tender qualifications or configured approval permissions.
    Qualifications: list validity dates, issuers and proof locations; flag missing evidence.
    Track record: distinguish ongoing, completed, awarded and accepted projects.
    Pricing: calculate costs and profit under these agreements; don't invent missing values.
    Verify reading, saving and external submission separately;
    do not count unverified items as completed.
```

This is an illustrative workflow, not real company data, a learning receipt or an automatic rule-loading record. Keep materials used only for this bid in its working directory. If internal rules should be reused, specify the storage scope, permission and write request, then verify the actual location and content and later task loading. Do not put private customer material, personal certificates or commercial secrets into cross-user shared memory. See [Teaching Rules](../../02-user-guide/03-teaching/03-teach-rules.md) and [Learning Feedback](../../02-user-guide/03-teaching/05-learning-feedback.md).

## Complete Conversation Example

This is a fictional tender summary. Its project, dates, amounts and qualifications are illustrative, not a real announcement. For actual screening, check the original documents, attachments, addenda and corrections officially published by the purchaser or procurement platform. Record the project number, version, access time and page numbers; flag incomplete materials as unverified.

```
You: Help me analyze the key content of this tender.
     [Provide authorized tender documents and attachments]

Bidding Assistant (mock response):
    Project: Smart City Data Center Construction Project (fictional)
    Budget: 25 million CNY
    Bidding Method: Open Tender

    Key Timeline (illustrative)
    Bid Deadline: June 20, 09:30
    Q&A Deadline: June 10, 17:00
    Verify the year, time zone, document-acquisition deadline and latest corrections
    against the actual announcement.

    Qualifications (all mandatory in this example)
    - Independent legal entity status
    - Electronic and Intelligent Engineering Professional Contracting Level 1 qualification
    - Safety production license
    - ISO 9001 Quality Management System certification
    - At least 3 similar projects completed in the past 3 years

    Known Scoring Criteria (partial extract)
    Business Section (30 points): Price 20 points + Performance 10 points
    Technical Section (50 points): Proposal 25 + Implementation 15 + After-sales 10
    This lists only 80 points; if the official total is 100, 20 points are not listed.
    Check the full scoring table rather than inventing criteria or a total score.

    Risks to verify
    - Consortium bids are not accepted in this example: verify the official clause and exceptions.
    - Three-year warranty and 10% performance bond: verify terms and funding impact.
    - Qualification evidence and the actual deadline still need checking.

You: Do we meet the bidding qualifications for this project?

Bidding Assistant (mock response):
    Initial screening: cannot establish eligibility;
    mandatory requirements are unmet or lack sufficient evidence.
    - Independent legal entity status and ISO 9001: illustrative evidence exists;
      verify validity and matching legal entity.
    - Level 1 contracting qualification and safety license: evidence not provided.
    - At least 3 completed similar projects required: only 2 qualifying examples found.
      An ongoing contract cannot replace proof of completion; the current evidence
      does not meet the required count.
    Do not use "8/11 basically qualified" in place of item-by-item assessment.
    Record unmet items, unverified items and supporting evidence.
    Next: the bid lead should verify all originals and any additional valid evidence
    before deciding Go/No-Go.

    Evidence checklist (not an actual product receipt):
    Tender clause / evidence file and date / entity and validity / status / owner.
    Leave unverified source clauses and evidence blank or flagged, never claim citation.
```

Uploading a file or seeing a file reference does not prove the Agent read its full content. Verify actual tool results, original page citations and output, consulting [Execution Receipts](../../02-user-guide/04-delegation/05-receipts.md) and [Audit Trail](../../02-user-guide/11-security/03-audit-trail.md) as needed. These records do not establish that the purchaser has received a bid; use a valid result from the actual submission channel as evidence.

## Key Steps

1. **Go/No-Go Initial Screening** — Assess each mandatory requirement as met, unmet or unverified. If any is unmet or lacks evidence, do not declare eligibility; the bid lead then considers profit and delivery capacity for the Go/No-Go decision
2. **Analyze Tender Documents** — Check the official documents and corrections, then extract the timeline, complete scoring criteria, required qualifications, response format, attachment list and disqualification risks
3. **Build Compliance Matrix** — Map each requirement to the original clause, response location, owner, supporting evidence and date, and verification status
4. **Assign Content Responsibilities** — Technical, commercial, finance and legal each handle corresponding sections; Bidding Assistant maintains master checklist
5. **Pricing and Risk Review** — Pricing range should simultaneously consider cost, profit, warranty, payment cycle and unfavorable contract terms
6. **Pre-Submission Check** — Verify signatures, stamps, bid bonds, attachments, page numbers, table of contents and electronic/hard copy format; confirm the latest deadline and official submission channel. Actual document acquisition, registration, payment, signing/stamping or bid submission are not performed in this example and require separate actual authorization and applicable approvals

## Final Deliverable

A set of bid materials ready for further review and refinement, including an evidence-based Go/No-Go recommendation, compliance matrix, qualification self-review checklist, technical proposal framework, pricing estimation and submission checklist. Keep unverified items explicit; no qualification or award is guaranteed.

:::tip Best Practices
- Have the agent analyze immediately after receiving the tender document to discover qualification gaps early and allow time for supplementation
- Focus technical proposal efforts on high-scoring chapters—the agent will highlight which sections need focused writing based on scoring criteria
- Leave sufficient time for a completeness check before the official deadline to avoid disqualification due to formal issues (such as missing signatures/stamps)
- When handling multiple tender projects simultaneously, have the Bidding Assistant separately output qualification gaps and timelines for each, then have project leads decide resource allocation
- Real bid management isn't "finishing the bid document"—it's ensuring every tender requirement has a response, evidence, responsible person and status
:::

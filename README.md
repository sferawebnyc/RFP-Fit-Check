# RFP Fit Check

**Upload an RFP. Get a go/no-go report in under a minute.**

A Zapier Next Gen Zap, built with one prompt in Claude (or any AI assistant connected to Zapier MCP), that reads an RFP PDF, scores it against your company profile, and writes a decision report back to Notion.

All company and RFP data in this repo is fictional.

## The problem

RFPs arrive faster than a small team can read them. Each one takes hours to qualify, and pursuing the wrong one costs weeks of proposal work. Teams need a fast, consistent first pass that answers one question: **is this worth pursuing?**

## How it works

This demo uses Notion for the form, the database and the report. **Notion is optional:** any form and database that Zapier connects to will work, such as Airtable, Google Forms with Sheets, or your CRM. See [docs/USING_OTHER_TOOLS.md](docs/USING_OTHER_TOOLS.md).

```
Notion form (upload PDF)
   → Zapier: read the PDF (AI by Zapier)
   → Zapier: answer the scoring questions against the company profile (AI by Zapier)
   → Zapier: weighted score + decision (code, no AI)
   → Notion: report on the page + Decision, Fit Score, Status
```

| Criterion | Weight | Rated by |
|---|---|---|
| Technical fit | 30% | AI answers factual questions; code converts to a rating |
| Commercial value | 20% | Code, from the budget stated in the RFP |
| Delivery feasibility | 20% | AI answers factual questions; code converts to a rating |
| Strategic fit | 15% | AI answers factual questions; code converts to a rating |
| Contract risk (10 = low risk) | 15% | AI counts severe and moderate terms; code converts to a rating |

**Decision:** 75+ GO · 65+ CONDITIONAL GO · 50+ PARTNER REQUIRED · below 50 NO-GO. Any disqualifier (a mandatory requirement the company clearly cannot meet) means NO-GO.

The AI reads the RFP and answers multiple-choice questions about it. Code turns the answers into ratings, does the math and makes the call. In testing, the same RFP scored the same on every run. The budget is scored by rule: the AI must quote the budget sentence, code checks that the quote really appears in the PDF, then rates it against your deal-size bands. Scores within 3 points of a band line are flagged as a close call. The report is advisory; a person makes the bid decision.

## What's in this repo

| Path | What it is |
|---|---|
| [PROMPT.md](PROMPT.md) | The build prompt and why each build rule is there |
| [workflow/workflow.ts](workflow/workflow.ts) | The Next Gen Zap source Claude produced (reference) |
| [workflow/lib/profile.ts](workflow/lib/profile.ts) | The scoring spec and profile as code (reference) |
| [sample/](sample/) | Two fictional RFPs: one strong fit, one that should be a NO-GO |
| [docs/PREREQUISITES.md](docs/PREREQUISITES.md) | Accounts, Notion database and form, Zapier access. **Do this first.** |
| [docs/SCORING.md](docs/SCORING.md) | The scoring spec: questions, answer options, rating tables, budget and decision bands. Attach it to the prompt. |
| [docs/USING_OTHER_TOOLS.md](docs/USING_OTHER_TOOLS.md) | How to swap Notion for your own form and database, and how to change the prompt |
| [docs/COMPANY_PROFILE.md](docs/COMPANY_PROFILE.md) | The company the RFP is compared against. Attach it to the prompt. |
| [docs/example-report.md](docs/example-report.md) | A real report from the sample RFP |

## Use it yourself

1. Complete [docs/PREREQUISITES.md](docs/PREREQUISITES.md): Zapier, an AI assistant with the Zapier MCP connector, and a form and database. The guide uses Notion; to use something else, follow [docs/USING_OTHER_TOOLS.md](docs/USING_OTHER_TOOLS.md).
2. Rewrite [docs/COMPANY_PROFILE.md](docs/COMPANY_PROFILE.md) for your company, and adjust [docs/SCORING.md](docs/SCORING.md) if you qualify work differently.
3. In Claude (or another MCP-capable assistant), attach [docs/SCORING.md](docs/SCORING.md) and [docs/COMPANY_PROFILE.md](docs/COMPANY_PROFILE.md), then paste the prompt from [PROMPT.md](PROMPT.md).
4. Let it test the draft on a sample RFP, check the score is stable, then publish.
5. Submit an RFP through the form and wait for the report.

The workflow source in [workflow/](workflow/) is what Claude produced for this demo. You don't need it to rebuild; it's here as a reference and a fallback.

**Cost:** about 6 Zapier tasks per RFP on the Standard AI tier. Draft test runs are free.

## Limits

- The AI's answers are still readings of the document. Check the answers printed in the scorecard before acting on them.
- Scanned-image PDFs without a text layer may fail to read.
- Don't upload confidential RFPs to a demo setup.

# RFP Fit Check

**Upload an RFP. Get a go/no-go report in under a minute.**

A Zapier Next Gen Zap, built with one prompt in Claude (or any AI assistant connected to Zapier MCP), that reads an RFP PDF, scores it against your company profile, and writes a decision report back to Notion.

All company and RFP data in this repo is fictional.

## The problem

RFPs arrive faster than a small team can read them. Each one takes hours to qualify, and pursuing the wrong one costs weeks of proposal work. Teams need a fast, consistent first pass that answers one question: **is this worth pursuing?**

## How it works

This demo uses Notion for the form, the database and the report. **Notion is optional:** any form and database that Zapier connects to will work, such as Airtable, Google Forms with Sheets, or your CRM. See [docs/USING_OTHER_TOOLS.md](docs/USING_OTHER_TOOLS.md).

```mermaid
flowchart TB
  subgraph build["Build time (once)"]
    direction LR
    b1["Prompt + 3 spec files<br/>Paste one, attach three"] --> b2["Claude + Zapier MCP<br/>Writes the workflow"] --> b3["Test, then publish<br/>Free draft runs"]
  end
  subgraph intake["Intake: Notion or any form and database"]
    direction LR
    i1["Form upload<br/>RFP PDF + title"] --> i2["Database row<br/>Status: New"] --> i3["Trigger<br/>Checks every 1–3 min"]
  end
  subgraph zap["Zapier Next Gen Zap: about 6 tasks per RFP"]
    direction LR
    z1["Read submission<br/>Notion: get page"] --> z2["Set Evaluating<br/>Notion: update"] --> z3["Read PDF<br/>AI by Zapier"] --> z4["Answer questions<br/>AI: multiple choice"] --> z5["Score and decide<br/>Code, no AI"] --> z6["Write report<br/>Notion: page + fields"]
  end
  subgraph results["Results: back on the record"]
    direction LR
    r1["Report on page<br/>Scorecard, risks"] --> r2["Decision + score<br/>GO to NO-GO"] --> r3["A person decides<br/>Advisory only"]
  end
  b3 -. publishes .-> zap
  i3 --> z1
  z6 --> r1

  classDef zapier fill:#FF4F00,stroke:#FF4F00,color:#ffffff
  class z3,z4,z5 zapier
  style zap fill:#FFF1EB,stroke:#FF4F00
```

The three orange steps run inside Zapier. Two AI by Zapier steps read the PDF and answer fixed multiple-choice questions; code (no AI) turns the answers into a score and a decision, so the same RFP gets the same result every time.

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
| [PROMPT.md](PROMPT.md) | The short build prompt to paste, and which files to attach |
| [workflow/workflow.ts](workflow/workflow.ts) | The Next Gen Zap source Claude produced (reference) |
| [workflow/lib/profile.ts](workflow/lib/profile.ts) | The scoring spec and profile as code (reference) |
| [sample/](sample/) | Two fictional RFPs: one strong fit, one that should be a NO-GO |
| [docs/PREREQUISITES.md](docs/PREREQUISITES.md) | Accounts, Notion database and form, Zapier access. **Do this first.** |
| [docs/BUILD_SPEC.md](docs/BUILD_SPEC.md) | What to build and how: trigger, steps, build rules, testing, and why each rule is there. Attach it to the prompt. |
| [docs/SCORING.md](docs/SCORING.md) | The scoring spec: questions, answer options, rating tables, budget and decision bands. Attach it to the prompt. |
| [docs/USING_OTHER_TOOLS.md](docs/USING_OTHER_TOOLS.md) | How to swap Notion for your own form and database, and what to change in the build spec |
| [docs/COMPANY_PROFILE.md](docs/COMPANY_PROFILE.md) | The company the RFP is compared against. Attach it to the prompt. |
| [docs/example-report.md](docs/example-report.md) | A real report from the sample RFP |

## Use it yourself

1. Complete [docs/PREREQUISITES.md](docs/PREREQUISITES.md): Zapier, an AI assistant with the Zapier MCP connector, and a form and database. The guide uses Notion; to use something else, follow [docs/USING_OTHER_TOOLS.md](docs/USING_OTHER_TOOLS.md).
2. Rewrite [docs/COMPANY_PROFILE.md](docs/COMPANY_PROFILE.md) for your company, and adjust [docs/SCORING.md](docs/SCORING.md) if you qualify work differently.
3. In Claude (or another MCP-capable assistant), attach [docs/BUILD_SPEC.md](docs/BUILD_SPEC.md), [docs/SCORING.md](docs/SCORING.md) and [docs/COMPANY_PROFILE.md](docs/COMPANY_PROFILE.md), then paste the short prompt from [PROMPT.md](PROMPT.md).
4. Let it test the draft on a sample RFP, check the score is stable, then publish.
5. Submit an RFP through the form and wait for the report.

The workflow source in [workflow/](workflow/) is what Claude produced for this demo. You don't need it to rebuild; it's here as a reference and a fallback.

**Cost:** about 6 Zapier tasks per RFP on the Standard AI tier. Draft test runs are free.

## Limits

- The AI's answers are still readings of the document. Check the answers printed in the scorecard before acting on them.
- Scanned-image PDFs without a text layer may fail to read.
- Don't upload confidential RFPs to a demo setup.

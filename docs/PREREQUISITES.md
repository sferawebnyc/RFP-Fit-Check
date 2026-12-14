# Prerequisites

Set all of this up before you run the build prompt. It takes about 15 minutes. The database has to exist, and Zapier has to be able to see it, before the AI assistant can build the trigger.

> **Notion is optional.** This guide uses Notion because it gives you the form, the database and the report page in one tool, and it's the version that was built and tested. To use a different form and database (Airtable, Google Forms with Sheets, Microsoft Forms, your CRM), follow [USING_OTHER_TOOLS.md](USING_OTHER_TOOLS.md) instead of sections 2 to 4 below.

## Checklist

- [ ] A Zapier account with Next Gen Zaps and AI by Zapier
- [ ] An AI assistant connected to the Zapier MCP server (for example, Claude with the Zapier connector)
- [ ] A form and database: Notion (below) or another tool ([USING_OTHER_TOOLS.md](USING_OTHER_TOOLS.md))
- [ ] The "RFP Fit Check" database with the exact properties below
- [ ] A form on that database that accepts a PDF
- [ ] The app connected in Zapier, with access to the database
- [ ] One test page in the database with a sample RFP attached
- [ ] Your company profile written up (see [COMPANY_PROFILE.md](COMPANY_PROFILE.md))

## 1. Accounts

| What | Notes |
|---|---|
| **Zapier** | A plan that includes Next Gen Zaps and AI by Zapier. Each evaluated RFP uses about 6 tasks. Draft test runs are free. |
| **AI assistant with Zapier MCP** | In Claude, turn on the Zapier connector and sign in to your Zapier account. Other MCP-capable assistants work if they connect to the Zapier MCP server with the workflow (Next Gen Zap) tools enabled. |
| **Notion** (optional) | Any plan with databases and form views. Or use another form and database; see [USING_OTHER_TOOLS.md](USING_OTHER_TOOLS.md). |

## 2. Create the Notion database (or your own)

Create a full-page database named **RFP Fit Check**. The property names must match exactly, because the workflow reads and writes them by name.

| Property | Type | Options / notes |
|---|---|---|
| RFP Title | Title | |
| RFP Document | Files & media | The PDF |
| Issuer | Text | Optional; the workflow fills it in if blank |
| Notes | Text | Optional |
| Status | Select | New, Evaluating, Report Ready, Error |
| Decision | Select | GO, CONDITIONAL GO, PARTNER REQUIRED, NO-GO |
| Fit Score | Number | |
| Summary | Text | One-line result |
| Submitted | Created time | |

Create the Select options yourself, spelled exactly as shown. Optionally, set Status to default to **New**.

## 3. Add a form

1. In the database, add a **Form** view named "Submit an RFP".
2. Add three questions: **RFP Title** (required), **RFP Document** (required) and **Notes**.
3. Check each question's label against the property it maps to. A form question can show one label while saving to a different property.
4. To let people outside your workspace submit, click **Share form** and copy the public link. Otherwise only workspace members can use it.

Don't put Status, Decision, Fit Score or Summary on the form. The workflow fills those in.

## 4. Give Zapier access to the database

This is the step most likely to block the build.

1. In Zapier, go to **Apps** (or **Connections**) and add or reconnect **Notion**.
2. On Notion's permission screen, choose **Select pages** and tick the **RFP Fit Check** database, or the page that contains it.
3. Finish the connection.

If you created the database after connecting Notion, Zapier can't see it yet. Reconnect Notion in Zapier and select the database in step 2. Adding Zapier from the database's **••• → Connections** menu in Notion may not show Zapier at all. The Zapier-side reconnect is the reliable path.

**Check:** in the Zapier editor, start a Notion "New Database Item" trigger and open the database dropdown. "RFP Fit Check" should be in the list.

## 5. Add a test page

Submit one sample RFP through the form, for example [`sample/Bellmere_Library_RFP_BLS-2027-03.pdf`](../sample/). The build prompt tests the draft workflow against this page before publishing.

## 6. Write your company profile

Use the fictional profile in [COMPANY_PROFILE.md](COMPANY_PROFILE.md) for the demo, or replace it with your own. Attach it, along with [BUILD_SPEC.md](BUILD_SPEC.md) and [SCORING.md](SCORING.md), when you run the prompt in [PROMPT.md](../PROMPT.md).

## Good to know

- **Timing:** the Notion trigger, like most database triggers, checks for new rows on a schedule, so the Status changes to Evaluating 1 to 3 minutes after a submission. The evaluation then takes about 40 seconds.
- **Cost:** about 6 Zapier tasks per RFP on the Standard AI tier. Checking for new rows is free.
- **PDFs:** text-based PDFs work. Scanned images with no text layer may not.
- **Privacy:** don't upload confidential RFPs to a demo setup.

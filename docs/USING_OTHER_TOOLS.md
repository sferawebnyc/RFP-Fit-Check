# Using a different form and database

Notion is optional. This demo uses it because it gives you a form, a database and a page for the report in one tool. The scoring is the same whatever you use: the AI reads the PDF and answers the questions in [SCORING.md](SCORING.md), and code makes the call. You can replace Notion with any form and database that Zapier connects to.

**Only the Notion version has been built and tested.** The other setups below are starting points. Expect the first build to need a test run or two to settle, and always test on a draft before publishing.

## What any replacement needs to do

| Job | Notion version | What to look for in your tool |
|---|---|---|
| Collect the RFP | Notion form with a file field | A form that accepts a PDF upload |
| Start the workflow | "New database item" trigger | A Zapier trigger for a new submission or new record |
| Give Zapier the PDF | Notion file link | A file link Zapier can download, or a file in a storage app Zapier can read |
| Hold the result | Decision, Fit Score, Status, Summary properties | Fields you can update: a select or text field for Decision, a number for Fit Score |
| Show the report | Written onto the Notion page | A long-text field, a document, or an email. Reports run about 600 words. |

If your tool can't do one of these, pair it with another: for example, a form tool for intake and a spreadsheet for results.

## Common setups

| Setup | How it fits | Things to check |
|---|---|---|
| **Airtable** (form view + base) | The closest match to Notion. Attachment field for the PDF, single-select fields for Status and Decision, a long-text field for the report. | Make sure the long-text field allows enough characters for the report. |
| **Google Forms + Google Sheets + Google Drive** | The form saves uploads to Drive and responses to a sheet. Trigger on a new sheet row, read the PDF from Drive, write the result back to the row. | File-upload questions require respondents to sign in to Google. A spreadsheet cell is a poor place for a full report, so write the report to a Google Doc and put its link in the row. |
| **Microsoft Forms + Excel or SharePoint Lists** | Similar to the Google setup, in Microsoft 365. | Check how uploaded files are stored and whether Zapier can download them with your connection. |
| **Typeform, Jotform, Tally or similar + any database** | Trigger on the form submission; store the result in Sheets, Airtable or your CRM. Email the report to the submitter or the team. | File upload may require a paid plan. Check that the file link in the submission can be downloaded by Zapier. |
| **Your CRM** (HubSpot, Salesforce) | Attach the RFP to a deal or record and trigger on it; write the decision to deal properties and the report to a note. | Useful if RFPs already live in your pipeline. Field names and file access vary by CRM. |

## Changing the build spec

The prompt in [PROMPT.md](../PROMPT.md) stays the same. Change three parts of [BUILD_SPEC.md](BUILD_SPEC.md); everything else, including the scoring, the AI rules and the testing section, stays the same.

**1. Replace the Trigger section.** Describe your form and where submissions land, with exact field names. For example, for Airtable:

```text
TRIGGER
New record in my Airtable base "RFP Fit Check", table "RFPs". Fields: RFP Title (text),
RFP Document (attachment), Status (single select: New, Evaluating, Report Ready, Error),
Decision (single select: GO, CONDITIONAL GO, PARTNER REQUIRED, NO-GO), Fit Score (number),
Summary (text), Report (long text).
```

**2. Change steps 1, 6 and 7** to read from and write to your tool. For example: "Write the report into the Report field" or "Create a Google Doc with the report and put its link in the Report column."

**3. Replace the Notion-specific build rules** (the Get Page, Content-Type and markdown-table rules) with this one:

```text
- Before writing the workflow, test-read one real submission with the trigger and
  confirm the PDF link downloads. If it doesn't, find another action that returns a
  usable file link before building the rest.
```

The rest of the build rules apply to any setup: one action per step, Standard model tier, multiple-choice questions with code making the decision, a yes/no disqualifier field, nullable trigger fields, the untrusted-RFP rule, and a private workflow.

## Before you build

Whatever you choose, do the equivalent of [PREREQUISITES.md](PREREQUISITES.md):

1. Create the form and the place where results go, with the field names you'll put in BUILD_SPEC.md.
2. Connect the apps in Zapier and confirm Zapier can see them. For example, the base, sheet or form shows up in a trigger's dropdown.
3. Submit one sample RFP so the build has a real record to test against.

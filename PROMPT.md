# The build prompt

Paste this into Claude, or any AI assistant connected to the Zapier MCP server, with three files from this repo attached:

1. [docs/BUILD_SPEC.md](docs/BUILD_SPEC.md): what to build and how, including the build rules that prevent known problems
2. [docs/SCORING.md](docs/SCORING.md): the questions, rating tables and decision rules
3. [docs/COMPANY_PROFILE.md](docs/COMPANY_PROFILE.md): the company each RFP is compared against

Finish [docs/PREREQUISITES.md](docs/PREREQUISITES.md) first. The build fails if Zapier can't see your database.

```text
Using Zapier MCP, build the Next Gen Zap described in the attached BUILD_SPEC.md on my
Zapier account. Score RFPs with the attached SCORING.md against the attached
COMPANY_PROFILE.md, and follow every build rule in BUILD_SPEC.md.
Before publishing, test the draft three times on a sample RFP in my database and show
me the score each time. Publish only if the score is the same on every run.
```

The assistant finds the right Zapier apps and actions, writes the workflow, tests it on a draft and publishes it.

**Not using Notion?** Edit the Trigger, Steps and Notion build rules in BUILD_SPEC.md as described in [docs/USING_OTHER_TOOLS.md](docs/USING_OTHER_TOOLS.md). The prompt stays the same.

**Why three files and a short prompt?** The prompt is what you paste, so it stays short. The files are what you change: the build spec rarely, the scoring when you change how you qualify work, and the company profile first thing.

## Using another AI assistant

Any assistant that supports MCP can run this prompt if it is connected to the Zapier MCP server and that server has Next Gen Zap (workflow) tools turned on. The quality of the result depends on the model. Check the test-run scores before publishing, whatever assistant you use.

// Edit this file to evaluate RFPs for your own company.
// Everything here is fictional demo data.

export const COMPANY_PROFILE = `Company: Calloway Harbor Digital (fictional)
What we do: WordPress and headless web builds, website redesigns, accessibility remediation (WCAG 2.1 AA / 2.2 AA), CRM and marketing automation integrations (HubSpot, Salesforce), managed hosting through a partner (99.95% uptime SLA).
Team: 12 people. 2 senior developers, 3 developers, 1 accessibility specialist (CPACC), 2 designers, 1 project manager (PMP), 3 account/support staff. Typical capacity: 2 mid-size projects at a time.
Experience: 9 years in business. Public sector and nonprofit clients: a county parks department site, a regional library consortium portal, a transit agency rider-alert integration, a community foundation donor portal.
Typical deal size: $40,000 to $200,000. Sweet spot: $60,000 to $150,000.
Insurance: Commercial General Liability $1,000,000 per occurrence. No cyber liability policy. No performance bonding history.
Certifications: no SOC 2 report (Type I readiness work in progress). Registered as a small business. No ISO certifications.
Not offered: native mobile apps, 24/7 on-site support, custom ERP work, print production.
Strategic goals: grow public sector and nonprofit work, add recurring hosting and support retainers, build an accessibility practice.`;

// Weights total 100. Each criterion ends up rated 1-10.
// AI criteria: the AI answers a few factual multiple-choice questions (more consistent than asking
// it for a number), and the rate() function turns the answers into a rating. Code, not AI, decides.
// Budget criterion: rated in code from the RFP's stated budget (see BUDGET_RATINGS).
type Q = { key: string; ask: string; options: readonly string[] };
type Answers = Record<string, string>;

export const CRITERIA: readonly {
  key: string; name: string; weight: number; source: "ai" | "budget";
  questions: readonly Q[]; rate: (a: Answers) => number;
}[] = [
  {
    key: "technical_fit", name: "Technical fit", weight: 30, source: "ai",
    questions: [
      { key: "core_work_listed", ask: "Is the RFP's core work (its main deliverable) one of our listed services?", options: ["yes", "no"] },
      { key: "items_outside_services", ask: "How many REQUIRED deliverables are clearly NOT covered by our listed services? Optional or 'encouraged' items do not count.", options: ["0", "1", "2+"] },
      { key: "similar_project", ask: "Does our profile list a past client project similar to this one (same kind of client or same kind of work)?", options: ["yes", "no"] },
    ],
    rate: (a) => a.core_work_listed !== "yes" ? 2 : a.items_outside_services === "2+" ? 4 : a.items_outside_services === "1" ? 6 : a.similar_project === "yes" ? 9 : 7,
  },
  { key: "commercial_value", name: "Commercial value", weight: 20, source: "budget", questions: [], rate: () => 0 },
  {
    key: "delivery_feasibility", name: "Delivery feasibility", weight: 20, source: "ai",
    questions: [
      { key: "capability_gap", ask: "Does the RFP require a capability we explicitly do not offer (see 'Not offered' in our profile)?", options: ["yes", "no"] },
      { key: "project_size", ask: "Compared with our capacity (2 mid-size projects at a time), how big is this project?", options: ["fits one slot", "needs most of the team", "exceeds capacity"] },
      { key: "timeline", ask: "What does the RFP say about the delivery schedule (not the proposal deadline)?", options: ["stated and comfortable", "not stated", "tight"] },
    ],
    rate: (a) => a.capability_gap === "yes" || a.project_size === "exceeds capacity" ? 3
      : a.project_size === "needs most of the team" ? (a.timeline === "stated and comfortable" ? 6 : 5)
      : a.timeline === "stated and comfortable" ? 9 : a.timeline === "not stated" ? 8 : 6,
  },
  {
    key: "strategic_fit", name: "Strategic fit", weight: 15, source: "ai",
    questions: [
      { key: "target_client", ask: "Is the issuer a public sector or nonprofit organization?", options: ["yes", "no"] },
      { key: "goals_advanced", ask: "How many of these two goals does this work clearly advance: (a) recurring hosting or support retainers, (b) building our accessibility practice?", options: ["0", "1", "2"] },
    ],
    rate: (a) => a.target_client === "yes" ? (a.goals_advanced === "2" ? 10 : a.goals_advanced === "1" ? 8 : 6) : (a.goals_advanced === "0" ? 3 : 5),
  },
  {
    key: "risk", name: "Contract risk (10 = low risk)", weight: 15, source: "ai",
    questions: [
      { key: "severe_terms", ask: "How many severe contract terms does the RFP impose: liquidated damages, a performance or payment bond, uncapped liability? Count only terms explicitly stated.", options: ["0", "1", "2+"] },
      { key: "moderate_terms", ask: "How many moderate terms does the RFP impose: guaranteed service levels with remedies, IP assignment beyond the deliverables, termination for convenience, payment held more than 30 days? Normal net-30 payment is NOT a moderate term. Count only terms explicitly stated.", options: ["0", "1", "2+"] },
    ],
    rate: (a) => a.severe_terms === "2+" ? 2 : a.severe_terms === "1" ? 4 : a.moderate_terms === "2+" ? 6 : a.moderate_terms === "1" ? 8 : 10,
  },
];

// Commercial value, rated in code from the budget the RFP states. First matching row wins.
export const BUDGET_RATINGS = [
  { below: 40000, rating: 2, label: "below our minimum deal size" },
  { below: 60000, rating: 6, label: "small but workable" },
  { below: 150001, rating: 9, label: "in our sweet spot" },
  { below: 200001, rating: 8, label: "upper end of our range" },
  { below: Infinity, rating: 5, label: "above our usual size; stretches capacity" },
];
export const BUDGET_NOT_STATED = { rating: 5, label: "budget not stated or not found in the RFP; neutral rating" };

// A score within this many points of a band line is flagged for a closer look.
export const CLOSE_CALL_MARGIN = 3;

// Decision bands (adapted from the Sfera Interactive RFP evaluator method).
export const BANDS = { go: 75, conditional_go: 65, partner_required: 50 };

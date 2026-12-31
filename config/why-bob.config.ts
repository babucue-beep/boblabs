/**
 * Public "Why Bob" page copy — intentionally free of public rate cards or INR pricing.
 * Pricing/rate-card references stay strictly inside private /control workflows.
 */
export interface WorkflowStep {
  num: string;
  timeline: string;
  title: string;
  description: string;
}

export interface DeliverableRow {
  track: string;
  timeline: string;
  deliverable: string;
  bestFor: string;
}

export const whyBobConfig = {
  badge: "Why Bob?",
  headline: "I don't build generic AI chatbots.",
  subheadline:
    "Coming from quantitative trading under strict drawdown limits, I build auditable, failure-aware AI systems for industries where mistakes are expensive.",
  pillars: [
    {
      title: "Legal & Property Intelligence",
      description:
        "ClearChamber (dual B2B/B2C adversarial legal simulation) and ClearDeed (bilingual Tamil/English title deed intelligence) anchor our flagship high-stakes pillar.",
    },
    {
      title: "Audit-Grade Guardrails",
      description:
        "LLMs extract and draft; deterministic SQL rules, Pydantic schemas, and strict Human-in-the-Loop review gates verify before anything leaves the workspace.",
    },
    {
      title: "Full Ownership & Zero Lock-In",
      description:
        "Cloud hosting, databases, and API keys stay directly in your accounts from day one—with clean handoff across Haulix, Scholara X & Co-Lab, Chennai Cadastral Survey Pipeline, and MRRSP Culinary Works.",
    },
  ],
  workflowTitle: "3-Step Workflow",
  workflowSubtitle: "Focused, transparent execution from raw bottleneck to live system.",
  workflow: [
    {
      num: "01",
      timeline: "Days 1–3",
      title: "Audit & Scope",
      description:
        "Pinpoint the exact workflow bottleneck, map data privacy boundaries, and lock clear deliverables before writing a line of code.",
    },
    {
      num: "02",
      timeline: "Weeks 1–3",
      title: "Build & Deploy",
      description:
        "Ship fast vertical slices with live staging demos—connecting document extraction, database rules, and clean operational UI.",
    },
    {
      num: "03",
      timeline: "Handoff",
      title: "Harden & Own",
      description:
        "Verify edge cases, hand over the full codebase and IP inside your own cloud accounts, and support smooth rollout.",
    },
  ] satisfies WorkflowStep[],
  deliverablesTitle: "Deliverables & Timeline",
  deliverablesSubtitle:
    "Scope is quoted individually after a brief walkthrough of your workflow and data.",
  deliverables: [
    {
      track: "AI Bottleneck Audit",
      timeline: "5–7 days",
      deliverable: "Workflow teardown, failure-mode map & execution roadmap",
      bestFor: "Teams validating where AI or automation actually pays off",
    },
    {
      track: "Rapid AI MVP Sprint",
      timeline: "2–4 weeks",
      deliverable: "Deployed full-stack web app with auth, DB & CI/CD",
      bestFor: "Founders and operators launching a live working product",
    },
    {
      track: "Document Data Pipeline",
      timeline: "2–4 weeks",
      deliverable: "Automated PDF / OCR extraction into SQL, PostGIS or graph DB",
      bestFor: "Legal, property, logistics & compliance-heavy operations",
    },
    {
      track: "Ongoing Technical Partner",
      timeline: "Monthly",
      deliverable: "Advisory, iterative feature shipping, QA & CI hardening",
      bestFor: "Teams needing steady senior Applied AI execution",
    },
  ] satisfies DeliverableRow[],
  proofTitle: "Proof of Work",
  proofSubtitle:
    "ClearChamber + ClearDeed (Legal & Property Intelligence), Haulix (fleet expense & mileage leakage control), Scholara X & Co-Lab (57-chapter CBSE Class 10 platform), Chennai Cadastral Survey Pipeline (Kilpauk–Purasaiwalkam PostGIS + Neo4j land mapping), MRRSP Culinary Works, and ClearTrade (Forex & bullion trading terminal, CRM, risk desk & double-entry GL ledger).",
  cta: {
    heading: "Ready to scope your bottleneck?",
    body: "Send a short note with the workflow slowing your team down—no deck required. I reply directly with scope, timeline, and next steps.",
    emailLabel: "Request Scope via Email",
    whatsappLabel: "Message on WhatsApp",
  },
} as const;

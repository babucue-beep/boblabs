/**
 * Validated BobLabs credibility benchmarks, comparison matrix, execution blueprint,
 * and engagement tiers distilled from the AI Architect presentation bundle.
 * Keep all scoring and comparison copy here — zero hardcoding in UI components.
 */
export interface BenchmarkItem {
  figure: string;
  label: string;
  detail: string;
}

export interface ComparisonRow {
  dimension: string;
  generalist: string;
  boblabs: string;
}

export interface PillarItem {
  num: string;
  title: string;
  description: string;
  stack: string;
}

export interface BlueprintStage {
  num: string;
  stage: string;
  description: string;
  spec: string;
}

export interface EngagementTier {
  tier: string;
  duration: string;
  fee: string;
  deliverable: string;
}

export interface PaymentMilestone {
  pct: number;
  label: string;
  note: string;
}

export const whyUsConfig = {
  badge: "Why BobLabs?",
  headline: "Production AI systems, not advisory slide decks.",
  subheadline:
    "Why operators, founders, and finance leads pick an Applied AI Systems Architect over generalist consulting agencies.",
  benchmarks: [
    {
      figure: "Top 1–2%",
      label: "Global AI Users",
      detail: "Level 4+ AI-Native builder tier (deck benchmark)",
    },
    {
      figure: "Top 5%",
      label: "India Builder Track",
      detail: "End-to-end full-stack deployment",
    },
    {
      figure: "8.3 / 10",
      label: "Composite Score",
      detail: "Execution & orchestration rating (deck benchmark)",
    },
    {
      figure: "27+ yrs",
      label: "Risk Discipline",
      detail: "Global markets & quantitative MT5 arbitrage (10% max drawdown mindset)",
    },
  ] satisfies BenchmarkItem[],
  comparisonTitle: "BobLabs vs. Generalist AI Consultants",
  comparisonSubtitle:
    "Most AI initiatives stall in pilot purgatory because strategy and engineering are split across vendors.",
  comparison: [
    {
      dimension: "Deliverable",
      generalist: "Strategy decks and workshops",
      boblabs: "Deployed AI software",
    },
    {
      dimension: "Execution",
      generalist: "Outsource engineering builds",
      boblabs: "Direct code and CI/CD",
    },
    {
      dimension: "Risk Lens",
      generalist: "Weak auditability focus",
      boblabs: "Quantitative audit discipline",
    },
    {
      dimension: "Speed",
      generalist: "Quarters in pilot purgatory",
      boblabs: "Live MVP in weeks",
    },
  ] satisfies ComparisonRow[],
  pillars: [
    {
      num: "01",
      title: "Full-Stack AI Products",
      description:
        "End-to-end web and mobile systems engineered with automated testing, deployment pipelines, and clean operational UI.",
      stack: "Next.js · FastAPI · Supabase · Vercel · GitHub Actions CI · Playwright QA",
    },
    {
      num: "02",
      title: "Document Intelligence",
      description:
        "Unstructured legal PDFs, property deeds, and public records parsed into clean, queryable relational, spatial, and graph databases.",
      stack: "Gemini API · PostgreSQL · PostGIS · QGIS · Neo4j",
    },
    {
      num: "03",
      title: "Agentic Automation",
      description:
        "Hands-off Android and desktop execution workflows built for repetitive operational tasks and tool-connected agent pipelines.",
      stack: "Mika · Shizuku · Wireless Debugging · ADB · MCP-ready workflows",
    },
    {
      num: "04",
      title: "Multi-Modal Brand Systems",
      description:
        "Localized Tamil and English commercial brand identities, 16:9 web hero banners, and campaign audio assets produced quickly.",
      stack: "Google Flow · Nano Banana · Tamil & English localization",
    },
  ] satisfies PillarItem[],
  blueprint: [
    {
      num: "01",
      stage: "Ingest",
      description: "Unstructured inputs — PDFs, deeds, receipts, WhatsApp voice.",
      spec: "Raw multi-format input",
    },
    {
      num: "02",
      stage: "Extract",
      description: "Gemini OCR & strict Pydantic JSON schemas via FastAPI.",
      spec: "Typed schema parsing",
    },
    {
      num: "03",
      stage: "Verify",
      description: "Deterministic SQL rules, Supabase RLS, PostGIS anomaly checks.",
      spec: "Zero blind trust",
    },
    {
      num: "04",
      stage: "Act",
      description: "Human-in-the-loop approval UI & expiring buyer/client share links.",
      spec: "Controlled rollout",
    },
  ] satisfies BlueprintStage[],
  engagementTiers: [
    {
      tier: "AI Bottleneck Audit",
      duration: "5–7 days",
      fee: "₹25,000 – ₹45,000",
      deliverable: "Workflow teardown & ROI roadmap",
    },
    {
      tier: "Rapid AI MVP Sprint",
      duration: "2–4 weeks",
      fee: "₹1.2L – ₹3.0L",
      deliverable: "Deployed full-stack web application",
    },
    {
      tier: "Document Data Pipeline",
      duration: "2–4 weeks",
      fee: "₹85,000 – ₹2.2L",
      deliverable: "Automated PDF to SQL / PostGIS",
    },
    {
      tier: "Fractional AI Retainer",
      duration: "Monthly",
      fee: "₹60,000 – ₹1.2L / mo",
      deliverable: "12–20 hrs/wk advisory & CI/CD",
    },
  ] satisfies EngagementTier[],
  addOns: [
    "Android APK & Automation: ₹35k–₹75k",
    "Tamil + English Brand Kit: ₹25k–₹50k",
    "CI Test Hardening: ₹30k–₹55k",
  ],
  feeNote:
    "Exclusive of applicable GST and third-party API/cloud hosting costs (registered directly in client accounts — zero vendor lock-in).",
  governance: {
    payments: [
      { pct: 50, label: "50% upfront", note: "Kickoff & scoping" },
      { pct: 30, label: "30% staging", note: "Live demo milestone" },
      { pct: 20, label: "20% handoff", note: "IP transfer & rollout" },
    ] satisfies PaymentMilestone[],
    methods: "UPI, NEFT/RTGS, IMPS (TDS Form 16A compliant)",
    warranty: "14-day bug warranty and full IP transfer",
  },
  disclaimer:
    "Note: Benchmark rankings (Top 1–2%, Top 5%, 8.3/10) reflect self-assessed positioning metrics from the AI Architect presentation deck.",
} as const;

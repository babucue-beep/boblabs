"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Download, Map, MessageCircle, X } from "lucide-react";
import { siteConfig } from "@/config/site.config";

interface FeatureHighlight {
  title: string;
  description: string;
}

interface ProjectShowcaseItem {
  id: string;
  slug?: string;
  title: string;
  status: string;
  category: string;
  oneLineSummary?: string;
  tags?: string[];
  icon?: string;
  darkCard?: boolean;
  before: string;
  after: string;
  overview: string;
  outcomes: string[];
  featureHighlights?: FeatureHighlight[];
  stack: string[];
  blueprint: string[];
  liveUrl?: string;
  appRoute?: string;
  apkUrl?: string;
}

const SELECTED_PROJECTS: ProjectShowcaseItem[] = [
  {
    id: "clearchamber",
    title: "ClearChamber",
    status: "Live · B2C & B2B",
    category: "Legal Simulation & Prep",
    before:
      "Citizens and junior advocates lose hours decoding dense court notices, adjournment slang, and deadline risks across fragmented PDFs.",
    after:
      "Zero-token local detection translates legal jargon, flags the next hearing date, and unlocks a review-gated prep summary and courtroom outline.",
    overview:
      "Dual-mode legal prep workspace offering a plain-English Citizen Notice Reader (/clearchamber) and a structured B2B Firm workspace (/clearchamber/firm) with deterministic pack citations and single-round simulation outlines.",
    outcomes: [
      "Runs zero-token local jargon and next-vaidha date detection before any AI step.",
      "Supports both Citizen Notice Prep (b2c_citizen) and Firm Triage (b2b_firm) modes.",
      "Enforces a human-review confirmation gate before exporting prep summaries.",
    ],
    stack: ["Next.js", "TypeScript", "Zod", "Tailwind CSS", "Deterministic Rules"],
    blueprint: [
      "Client-side local detectJargon() matcher anchored to Indian court terminology and IN-CPA-2019 consumer rules.",
      "Dedicated /clearchamber (B2C) and /clearchamber/firm (B2B) routes sharing a single ClearChamberWorkspace component.",
      "Server-side /api/simulate endpoint returning deterministic Plaintiff, Defense, and Bench courtroom outlines.",
    ],
    appRoute: "/clearchamber",
  },
  {
    id: "cleardeed",
    slug: "cleardeed",
    title: "ClearDeed",
    status: "Live · Scoping V2",
    category: "Property Records",
    before:
      "Brokers spent hours manually reading thick Tamil and English land deeds, risking missed mortgages or broken ownership chains.",
    after:
      "Upload the folder and get a clear ownership timeline, highlighted red flags, and a privacy-safe summary link to share with buyers.",
    overview:
      "Built for property brokers and buyers who need a fast, dependable read on Encumbrance Certificates, Sale Deeds, and TSLR/Patta records before committing to a deal.",
    outcomes: [
      "Turns dense Tamil and English scans into an easy-to-scan ownership chain.",
      "Flags open mortgages and missing parent deeds automatically.",
      "Creates expiring, privacy-safe buyer share links without exposing personal details.",
    ],
    stack: ["FastAPI", "Gemini API", "Pydantic", "Next.js", "Supabase", "Vercel", "Render"],
    blueprint: [
      "Multilingual PDF and DOCX ingestion pipeline with page-level claim anchoring.",
      "Deterministic rule checks layered on top of structured extraction for chain-gap and encumbrance detection.",
      "Tokenized share links (/share/[token]) backed by expiring Supabase records.",
    ],
    liveUrl: "https://cleardeed-chennai.vercel.app",
  },
  {
    id: "haulix",
    slug: "haulix",
    title: "Haulix",
    status: "Live",
    category: "Fleet Operations",
    before:
      "Crumpled diesel slips, toll receipts, and trip notes piled up on WhatsApp, leaving fleet owners guessing trip profit until month-end.",
    after:
      "Drivers snap a photo and owners see real per-trip profit, fuel totals, and unusual mileage alerts right away.",
    overview:
      "A mobile-first operations tool for commercial truck fleets that turns everyday road paperwork into clear trip economics.",
    outcomes: [
      "Reads fuel slips, toll receipts, and LR/Bilty photos into clean expense entries.",
      "Flags unusual fuel-vs-distance swings before small leaks compound.",
      "Replaces end-of-month reconciliation headaches with live trip visibility.",
    ],
    stack: ["Next.js", "FastAPI", "Gemini OCR", "Pydantic", "Supabase PostgreSQL"],
    blueprint: [
      "Structured vision extraction via FastAPI and Pydantic schemas for liters, rates, odometer, and vendor fields.",
      "Automated mileage anomaly checks comparing logged trip distance against fuel consumption.",
      "Normalized trip, expense, and ledger storage in Supabase PostgreSQL.",
    ],
  },
  {
    id: "scholara-x",
    slug: "scholara-x",
    title: "Scholara X & Co-Lab",
    status: "Live",
    category: "Learning Systems",
    before:
      "Students drowned in passive PDFs without knowing why they kept losing marks on tricky exam questions.",
    after:
      "Interactive drills pinpoint the exact weak spot and pair it with printable 1-page Night-Before Cheat Sheets.",
    overview:
      "Covers 57 chapters across 6 CBSE Class 10 subjects with active exam drills, step-marking feedback, and fast revision sheets.",
    outcomes: [
      "Shows why marks were lost instead of only returning a raw score.",
      "Organizes 57 chapters into bite-sized drills and 72-hour revision sprints.",
      "Delivers clean, print-ready 1-page summaries for last-minute review.",
    ],
    stack: ["Next.js", "Supabase", "Playwright", "TypeScript", "Vercel"],
    blueprint: [
      "Monorepo learning platform with 57 structured chapters across 6 subjects.",
      "Supabase PostgreSQL with Row-Level Security (RLS) policies and mobile auto-save.",
      "Automated Playwright end-to-end test suite running on GitHub Actions CI.",
    ],
    liveUrl: "https://scholara-x-g61v.vercel.app",
  },
  {
    id: "cadastral",
    slug: "cadastral",
    title: "Chennai Cadastral Survey Pipeline",
    status: "Pilot Corridor",
    category: "Land & Survey Mapping",
    before:
      "Historical survey maps, current plot boundaries, and registry records lived in separate silos that never lined up.",
    after:
      "Connects old and new land records on one linked timeline across the Kilpauk–Purasaiwalkam pilot corridor.",
    overview:
      "An independent mapping and lineage pipeline uniting historical survey extracts with modern parcel boundaries and encumbrance histories.",
    outcomes: [
      "Links multi-generation land splits so parcel history is easy to inspect.",
      "Brings spatial boundaries and registry records into one consistent view.",
      "Piloted on real urban corridors in Chennai.",
    ],
    stack: ["PostgreSQL", "PostGIS", "Neo4j", "Python"],
    blueprint: [
      "Spatial parcel geometry and corridor coordinate storage in PostgreSQL with PostGIS.",
      "Multi-hop ownership and subdivision lineage modeled as a graph in Neo4j.",
      "Repeatable Python ETL steps unifying TSLR extracts and TNREGINET encumbrance records.",
    ],
  },
  {
    id: "mrrsp-culinary-works",
    title: "MrRSP Culinary Works",
    status: "Live",
    category: "F&B Consultancy",
    before:
      "Kitchen costing, recipes, and client consultancy deliverables were spread across disconnected spreadsheets and manual templates.",
    after:
      "One clean workspace turns food inputs into structured 5-tab Excel workbooks and ready-to-share client proposals.",
    overview:
      "Built for Cloud Nine F&B Consultancy to streamline recipe costing, kitchen planning, and client deliverables on any device.",
    outcomes: [
      "Generates clean 5-tab Excel workbooks directly from saved project data.",
      "Works smoothly as an installable web app on phones and laptops.",
      "Cuts repetitive manual formatting between client proposals.",
    ],
    stack: ["Next.js", "Supabase", "Gemini AI", "Excel Export", "PWA"],
    blueprint: [
      "Next.js Progressive Web App (PWA) backed by Supabase for client and menu data.",
      "AI-assisted drafting and structuring powered by Gemini.",
      "Automated 5-tab Excel workbook generation for consultancy handoffs.",
    ],
  },
  {
    id: "commute-plus",
    slug: "commute-plus",
    title: "Commute+",
    status: "Live APK • Chennai",
    category: "Mobile App • Geospatial • Android APK",
    oneLineSummary:
      "Multi-App Ride Comparison & Transit Intelligence — compare Uber, Ola, Rapido, Namma Yatri & TN Auto Meter in one dark-mode Android app.",
    tags: ["Android APK", "Leaflet + OSRM", "Open-Meteo", "Zero API Keys"],
    icon: "/images/commute-plus-icon.png",
    darkCard: true,
    before:
      "Commuters in Chennai juggle Uber, Ola, Rapido, and Namma Yatri manually to compare fares, rain exposure, and inflated surge pricing above the legal TN auto meter.",
    after:
      "One standalone 15 MB dark-mode Android APK compares every ride side by side with exact GPS pinning, live weather tips, a 60-min surge sparkline, and one-tap deep links.",
    overview:
      "A standalone, offline-capable dark-mode Android app built with Vite, React, Tailwind CSS, Leaflet maps, OSRM routing, Open-Meteo live weather, and Capacitor Geolocation — tested live on Xiaomi HyperOS with zero API key overhead.",
    outcomes: [
      "Shipped a standalone 15 MB Android APK (com.boblabs.commuteplus) tested live on Xiaomi HyperOS.",
      "Benchmarks Uber, Ola, Rapido, and Namma Yatri directly against the TN Official Auto Meter (₹50 / 1.8 km + ₹25/km; 1.5x night).",
      "Delivers one-tap deep links, Group Split Mode (1–6 riders), and WhatsApp fare-split sharing.",
    ],
    featureHighlights: [
      {
        title: "Multi-App & TN Meter Baseline",
        description:
          "Uber, Ola, Rapido, and Namma Yatri side by side vs. the TN Official Auto Meter.",
      },
      {
        title: "Weather & 60-Min Surge Insights",
        description:
          "Open-Meteo exposure alerts paired with a leave-now vs. wait sparkline.",
      },
      {
        title: "Spotter Loop Calibration",
        description:
          "Crowdsourced actual fare logging in-app to gently tune future estimates.",
      },
      {
        title: "Group Split Mode (1–6)",
        description:
          "Auto-filters under-capacity vehicles, shows ₹ / person, and shares via WhatsApp.",
      },
    ],
    stack: [
      "Vite",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Leaflet",
      "OSRM",
      "Open-Meteo",
      "Capacitor (Android APK)",
      "Node.js",
    ],
    blueprint: [
      "4-tab menu-driven dark UI (Ride, Compare, Insights, Menu) with a 3-slide first-install walkthrough stored in localStorage.",
      "High-accuracy Capacitor Geolocation (enableHighAccuracy, watchPosition, accuracy ring) plus draggable pickup pin and Nominatim reverse geocoding.",
      "Client-side pricing & Bayesian-damped Spotter Loop calibration with OSRM driving polylines and Open-Meteo live hourly weather.",
      "One-tap deep links for Uber, Ola, Rapido, and Namma Yatri plus WhatsApp fare-split sharing with TN Meter baseline.",
    ],
    apkUrl: "https://github.com/babucue-beep/boblabs/releases",
  },
];

export function SelectedWorkSection() {
  const [selected, setSelected] = React.useState<ProjectShowcaseItem | null>(null);
  const [activeTab, setActiveTab] = React.useState<"overview" | "blueprint">(
    "overview",
  );

  React.useEffect(() => {
    if (!selected) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  const openProject = (project: ProjectShowcaseItem) => {
    setActiveTab("overview");
    setSelected(project);
  };

  return (
    <section
      id="builds"
      className="mx-auto max-w-6xl scroll-mt-20 border-t border-border px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mb-10 max-w-2xl sm:mb-12">
        <p className="font-mono text-[11px] uppercase tracking-widest text-accent">
          Selected Work
        </p>
        <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Real problems, clear before &amp; after results
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
          Open any project to see the plain-English story — or switch to its Technical Blueprint tab.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 sm:gap-8">
        {SELECTED_PROJECTS.map((project) => (
          <article
            key={project.id}
            className={`group flex flex-col justify-between rounded-2xl border p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:shadow-md sm:p-8 ${
              project.darkCard
                ? "border-white/10 bg-[#16161A] text-white"
                : "border-border bg-surface"
            }`}
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
                  {project.status}
                </span>
                <span
                  className={`font-mono text-[11px] ${
                    project.darkCard ? "text-white/60" : "text-muted-foreground"
                  }`}
                >
                  {project.category}
                </span>
              </div>

              <div className="mt-3 flex items-center gap-3.5">
                {project.icon ? (
                  <img
                    src={project.icon}
                    alt={`${project.title} icon`}
                    className="h-12 w-12 shrink-0 rounded-xl border border-white/10 object-cover shadow-sm"
                  />
                ) : null}
                <div>
                  <h3
                    className={`font-display text-2xl font-bold tracking-tight ${
                      project.darkCard ? "text-white" : "text-foreground"
                    }`}
                  >
                    {project.title}
                  </h3>
                  {project.oneLineSummary ? (
                    <p className="mt-0.5 text-xs leading-snug text-white/65">
                      {project.oneLineSummary}
                    </p>
                  ) : null}
                </div>
              </div>

              {project.tags && project.tags.length > 0 ? (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`rounded-md border px-2 py-0.5 font-mono text-[10px] ${
                        project.darkCard
                          ? "border-white/10 bg-white/5 text-white/80"
                          : "border-border bg-background text-muted-foreground"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              ) : null}

              <div className="mt-5 space-y-3">
                <div
                  className={`rounded-xl border p-4 ${
                    project.darkCard
                      ? "border-white/10 bg-[#0B0B0D]/80"
                      : "border-border bg-background"
                  }`}
                >
                  <p
                    className={`font-mono text-[10px] font-semibold uppercase tracking-wider ${
                      project.darkCard ? "text-white/50" : "text-muted-foreground"
                    }`}
                  >
                    Before
                  </p>
                  <p
                    className={`mt-1 text-sm leading-relaxed ${
                      project.darkCard ? "text-white/70" : "text-muted-foreground"
                    }`}
                  >
                    {project.before}
                  </p>
                </div>

                <div
                  className={`rounded-xl border p-4 ${
                    project.darkCard
                      ? "border-emerald-500/25 bg-emerald-500/10"
                      : "border-accent/20 bg-accent-subtle"
                  }`}
                >
                  <p
                    className={`font-mono text-[10px] font-semibold uppercase tracking-wider ${
                      project.darkCard ? "text-emerald-300" : "text-accent"
                    }`}
                  >
                    After
                  </p>
                  <p
                    className={`mt-1 text-sm leading-relaxed ${
                      project.darkCard ? "text-white/95" : "text-foreground"
                    }`}
                  >
                    {project.after}
                  </p>
                </div>
              </div>
            </div>

            <div
              className={`mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-5 ${
                project.darkCard ? "border-white/10" : "border-border"
              }`}
            >
              <button
                type="button"
                onClick={() => openProject(project)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition hover:text-accent-hover"
              >
                {project.slug === "commute-plus"
                  ? "View Case Study"
                  : "View details & blueprint"}
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
              </button>

              {project.apkUrl ? (
                <a
                  href={project.apkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-emerald-300 transition hover:text-emerald-200"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Download APK
                </a>
              ) : project.appRoute ? (
                <Link
                  href={project.appRoute}
                  className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground transition hover:text-foreground"
                >
                  Open app
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              ) : project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground transition hover:text-foreground"
                >
                  Live site
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </article>
        ))}
      </div>

      {/* Project Detail Modal */}
      {selected ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
        >
          <button
            type="button"
            aria-label="Close project details"
            onClick={() => setSelected(null)}
            className="fixed inset-0 bg-foreground/40 backdrop-blur-[2px]"
          />

          <div className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-surface p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                  {selected.status} · {selected.category}
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  {selected.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close modal"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-foreground transition hover:border-accent"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Tabs */}
            <div
              role="tablist"
              aria-label="Project detail views"
              className="mt-6 flex gap-2 border-b border-border pb-3"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "overview"}
                onClick={() => setActiveTab("overview")}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                  activeTab === "overview"
                    ? "bg-accent text-accent-foreground"
                    : "bg-background text-muted-foreground hover:text-foreground"
                }`}
              >
                Overview
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "blueprint"}
                onClick={() => setActiveTab("blueprint")}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                  activeTab === "blueprint"
                    ? "bg-accent text-accent-foreground"
                    : "bg-background text-muted-foreground hover:text-foreground"
                }`}
              >
                Technical Blueprint
              </button>
            </div>

            {activeTab === "overview" ? (
              <div className="mt-6 space-y-5">
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {selected.overview}
                </p>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-border bg-background p-4">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Before
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {selected.before}
                    </p>
                  </div>
                  <div className="rounded-xl border border-accent/20 bg-accent-subtle p-4">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-accent">
                      After
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-foreground">
                      {selected.after}
                    </p>
                  </div>
                </div>

                {selected.featureHighlights &&
                selected.featureHighlights.length > 0 ? (
                  <div>
                    <h4 className="font-display text-base font-bold text-foreground">
                      Feature highlights
                    </h4>
                    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {selected.featureHighlights.map((feat) => (
                        <div
                          key={feat.title}
                          className="rounded-xl border border-border bg-background p-3.5"
                        >
                          <p className="text-sm font-semibold text-foreground">
                            {feat.title}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                            {feat.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}

                <div>
                  <h4 className="font-display text-base font-bold text-foreground">
                    Key outcomes
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {selected.outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="mt-6 space-y-6">
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    Stack &amp; Tooling
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selected.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border bg-background px-3 py-1 font-mono text-xs text-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    Architecture Notes
                  </h4>
                  <ul className="mt-3 space-y-3">
                    {selected.blueprint.map((point) => (
                      <li
                        key={point}
                        className="rounded-xl border border-border bg-background p-4 text-sm leading-relaxed text-foreground"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
              <div className="flex flex-wrap items-center gap-3">
                {selected.slug ? (
                  <Link
                    href={`/projects/${selected.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover"
                  >
                    View Case Study →
                  </Link>
                ) : (
                  <span className="text-xs text-muted-foreground">
                    Full project summary shown above.
                  </span>
                )}
                {selected.slug === "commute-plus" ? (
                  <button
                    type="button"
                    onClick={() => setActiveTab("blueprint")}
                    className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground"
                  >
                    <Map className="h-3.5 w-3.5" aria-hidden="true" />
                    Live Map &amp; Tech Specs
                  </button>
                ) : null}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {selected.apkUrl ? (
                  <a
                    href={selected.apkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-[#0B0B0D] transition hover:bg-emerald-400"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    Download Android APK
                  </a>
                ) : null}
                {selected.appRoute ? (
                  <Link
                    href={selected.appRoute}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground transition hover:bg-accent-hover"
                  >
                    Open workspace
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                ) : selected.liveUrl ? (
                  <a
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground transition hover:bg-accent-hover"
                  >
                    Visit live site
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <a
                    href={`${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
                      `Hi ${siteConfig.owner.displayName} — I saw ${selected.title} on ${siteConfig.brand.name} and want to discuss a build.`,
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3.5 py-2 text-xs font-semibold text-foreground transition hover:border-accent"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    Book a Build
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}

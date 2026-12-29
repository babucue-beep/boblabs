"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useLocale } from "@/components/providers/LocaleContext";

interface SystemEntry {
  index: string;
  name: string;
  status: string;
  category: string;
  problem: string;
  system: string;
  stack: string[];
  outcome: string;
  href?: string;
  external?: boolean;
  secondaryHref?: string;
  secondaryLabel?: string;
}

const SHIPPED_SYSTEMS: SystemEntry[] = [
  {
    index: "01",
    name: "ClearChamber",
    status: "Live",
    category: "Legal & Property Intelligence",
    problem:
      "Chambers and citizens face high procedural risk across dense statutory codes and regional court wording like vaidha; generic chatbots hallucinate citations.",
    system:
      "Dual B2B/B2C workspace with 0-token local jargon decoding, IPC↔BNS / CrPC↔BNSS / IEA↔BSA Bare Act comparison drawer, Indian Kanoon proxy cache, and human-review export gates.",
    stack: ["Next.js", "TypeScript", "Supabase", "FastAPI", "Gemini API"],
    outcome:
      "Deployed live at clearchamber.vercel.app with companion Android test APK, review-gated briefs, and in-app precedent lookup.",
    href: "https://clearchamber.vercel.app",
    external: true,
    secondaryHref: "/projects/clearchamber",
    secondaryLabel: "Case study",
  },
  {
    index: "02",
    name: "ClearDeed",
    status: "Live",
    category: "Document Intelligence · PropTech",
    problem:
      "Brokers spend hours reading thick Tamil and English property deeds, risking missed open mortgages or broken parent-deed chains.",
    system:
      "Citation-anchored extraction pipeline parsing EC, Sale Deeds, and TSLR/Patta scans into deterministic chain-continuity checks and expiring PII-free buyer share links.",
    stack: ["FastAPI", "Gemini API", "Pydantic", "Next.js", "Supabase"],
    outcome:
      "Live Chennai pilot turning messy bilingual property folders into structured ownership timelines in seconds.",
    href: "https://cleardeed-chennai.vercel.app",
    external: true,
    secondaryHref: "/projects/cleardeed",
    secondaryLabel: "Case study",
  },
  {
    index: "03",
    name: "Haulix",
    status: "Live",
    category: "Fleet Operations · OCR",
    problem:
      "Faded diesel slips, toll receipts, and trip notes pile up on WhatsApp, hiding fuel leakage and real per-trip profit until month-end.",
    system:
      "Mobile-first OCR pipeline extracting liters, rate, odometer, and vendor into strict Pydantic schemas paired with fuel-vs-km anomaly alerts and review queues.",
    stack: ["Next.js", "FastAPI", "Gemini OCR", "Pydantic", "PostgreSQL"],
    outcome:
      "Replaces manual reconciliation with live trip margin visibility and early leakage detection.",
    href: "/projects/haulix",
    secondaryHref: "/projects/haulix",
    secondaryLabel: "Case study",
  },
  {
    index: "04",
    name: "Scholara X & Co-Lab",
    status: "Live",
    category: "EdTech · Eval Workflows",
    problem:
      "CBSE Class 10 students drown in passive PDFs without seeing why they lose marks on Assertion-Reason traps and step-marking rubrics.",
    system:
      "Structured 57-chapter, 6-subject monorepo with interactive drills, Mistake Mirror feedback, mobile auto-save, RLS-tested storage, and printable 1-page cheat sheets.",
    stack: ["Next.js", "Supabase", "Playwright", "TypeScript", "Vercel"],
    outcome:
      "Live production learning platform backed by automated Playwright CI checks and focused Co-Lab concept sprints.",
    href: "https://scholara-x-g61v.vercel.app",
    external: true,
    secondaryHref: "/projects/scholara-x",
    secondaryLabel: "Case study",
  },
  {
    index: "05",
    name: "Commute+",
    status: "Live",
    category: "Mobile App · Geospatial",
    problem:
      "Commuters in Chennai jump across Uber, Ola, Rapido, and Namma Yatri manually to compare surge pricing, rain exposure, and the official TN auto meter.",
    system:
      "Standalone 15 MB Android app with GPS pinning, OSRM routing, Open-Meteo weather tips, 60-min surge sparkline, Bayesian Spotter Loop calibration, and one-tap deep links.",
    stack: ["Vite", "React", "Leaflet", "OSRM", "Capacitor"],
    outcome:
      "Tested live on Xiaomi HyperOS with zero API-key overhead, Group Split Mode (1–6), and WhatsApp fare sharing.",
    href: "/projects/commute-plus",
    secondaryHref: "/projects/commute-plus",
    secondaryLabel: "Case study",
  },
  {
    index: "06",
    name: "MRRSP Culinary Works",
    status: "Live",
    category: "Operations · F&B Consultancy",
    problem:
      "Recipe costing, kitchen planning, and client consultancy deliverables were fragmented across disconnected spreadsheets and manual templates.",
    system:
      "Installable Next.js Progressive Web App backed by Supabase and Gemini structuring, generating clean 5-tab Excel workbooks directly from saved project data.",
    stack: ["Next.js", "Supabase", "Gemini AI", "Excel Export", "PWA"],
    outcome:
      "Production workspace running smoothly on phones and laptops, removing repetitive manual formatting between client proposals.",
    href: "/why-bob",
    secondaryHref: "/#diagnose",
    secondaryLabel: "Request similar",
  },
];

export function ShippedSystemsSection() {
  const { locale } = useLocale();
  const isTa = locale === "ta";

  return (
    <section
      id="systems"
      className="relative mx-auto w-full max-w-6xl scroll-mt-12 px-5 py-20 sm:px-8 sm:py-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="mb-12 max-w-2xl sm:mb-14"
      >
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#E87A3E]">
          {isTa ? "வெளியிட்ட அமைப்புகள் · 01–06" : "Shipped Systems · 01–06"}
        </p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-[#F8F1EA] sm:text-4xl">
          {isTa
            ? "சிக்கலிலிருந்து நேரடி செயல்பாட்டு அமைப்பு வரை."
            : "Problem, system, stack, and shipped outcome."}
        </h2>
        <p className="mt-3 text-base leading-[1.65] text-[#B89EA5]">
          {isTa
            ? "உண்மையான ஆவணங்கள் மற்றும் அன்றாடப் பணிகளுக்காக உருவாக்கப்பட்டு இயக்கத்தில் உள்ள ஆறு நேரடி அமைப்புகள்."
            : "Six production systems built for messy real-world records, daily operations, and verifiable accuracy—no slideware."}
        </p>
      </motion.div>

      {/* Clean 2-column desktop / 1-column mobile glassmorphic cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {SHIPPED_SYSTEMS.map((item, idx) => (
          <motion.article
            key={item.index}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.45,
              delay: Math.min(idx % 2, 1) * 0.08,
              ease: "easeOut",
            }}
            className="glass-card group flex flex-col justify-between rounded-2xl p-6 transition-colors duration-300 sm:p-8"
          >
            <div>
              {/* Top row: JetBrains Mono index + Precision Emerald live signal */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#E87A3E]">
                    {item.index}
                  </span>
                  <span className="h-3 w-px bg-[rgba(255,224,194,0.14)]" aria-hidden="true" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#B89EA5]">
                    {item.category}
                  </span>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(45,212,160,0.28)] bg-[rgba(45,212,160,0.10)] px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#2DD4A0]">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#2DD4A0]"
                    aria-hidden="true"
                  />
                  {item.status}
                </span>
              </div>

              {/* System Name */}
              <h3 className="mt-4 font-display text-2xl font-semibold tracking-[-0.03em] text-[#F8F1EA]">
                {item.name}
              </h3>

              {/* Problem → System → Outcome */}
              <dl className="mt-5 space-y-4 text-sm leading-[1.65]">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#B89EA5]">
                    {isTa ? "சிக்கல்" : "Problem"}
                  </dt>
                  <dd className="mt-1 text-[#B89EA5]">{item.problem}</dd>
                </div>

                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E87A3E]">
                    {isTa ? "அமைப்பு" : "System"}
                  </dt>
                  <dd className="mt-1 text-[#F8F1EA]/92">{item.system}</dd>
                </div>

                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#2DD4A0]">
                    {isTa ? "விளைவு" : "Outcome"}
                  </dt>
                  <dd className="mt-1 text-[#F8F1EA]/88">{item.outcome}</dd>
                </div>
              </dl>
            </div>

            {/* Stack tags + Links */}
            <div className="mt-6 border-t border-[rgba(255,224,194,0.10)] pt-5">
              <div className="flex flex-wrap gap-1.5">
                {item.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[rgba(255,224,194,0.10)] bg-[rgba(18,6,9,0.5)] px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.06em] text-[#B89EA5]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                {item.href ? (
                  item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#E87A3E] transition-colors hover:text-[#F2915B]"
                    >
                      <span>{isTa ? "நேரடி தளம்" : "Open live system"}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#E87A3E] transition-colors hover:text-[#F2915B]"
                    >
                      <span>{isTa ? "விவரம் பார்க்க" : "View details"}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  )
                ) : null}

                {item.secondaryHref && item.secondaryLabel && item.secondaryHref !== item.href ? (
                  <Link
                    href={item.secondaryHref}
                    className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#B89EA5] transition-colors hover:text-[#F8F1EA]"
                  >
                    {item.secondaryLabel} →
                  </Link>
                ) : null}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

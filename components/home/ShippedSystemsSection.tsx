"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import {
  SystemLogoBadge,
  SystemWebThumbnail,
  type SystemKey,
} from "@/components/home/SystemCardMedia";

interface SystemEntry {
  key: SystemKey;
  index: string;
  name: string;
  domain: string;
  status: string;
  category: string;
  problem: string;
  system: string;
  stack: string[];
  outcome: string;
  accent: "orange" | "mint";
  href?: string;
  external?: boolean;
  secondaryHref?: string;
  secondaryLabel?: string;
}

const SHIPPED_SYSTEMS: SystemEntry[] = [
  {
    key: "clearchamber",
    index: "01",
    name: "ClearChamber",
    domain: "clearchamber.vercel.app",
    status: "Live",
    category: "Clear Suite · Legal Intelligence",
    accent: "orange",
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
    key: "cleardeed",
    index: "02",
    name: "ClearDeed",
    domain: "cleardeed-chennai.vercel.app",
    status: "Live",
    category: "Clear Suite · Property Intelligence",
    accent: "mint",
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
    key: "cleartrade",
    index: "03",
    name: "ClearTrade",
    domain: "cleartrade-chi.vercel.app",
    status: "Live Demo",
    category: "Clear Suite · Trading Infrastructure",
    accent: "orange",
    problem:
      "Pitching a multi-asset brokerage workflow normally requires costly backend stacks, liquidity sandboxes, and heavy admin tools before a single trade settles through a ledger.",
    system:
      "Zero-install browser suite unifying a live Canvas 2D trading terminal (8 instruments, Candles/Area, Market/Limit/Stop, 1:1000 leverage), Trader's Room (KYC & PSP simulator), CRM & Risk Desk (A-Book/B-Book routing, margin alerts), and a balanced double-entry GL ledger with CSV export.",
    stack: ["HTML5", "Vanilla JS", "Canvas 2D", "Double-Entry GL", "localStorage", "Vercel"],
    outcome:
      "Deployed live at cleartrade-chi.vercel.app with zero upfront infrastructure cost, auto-filled demo login, and persistent browser state ready for instant stakeholder demos.",
    href: "https://cleartrade-chi.vercel.app",
    external: true,
    secondaryHref: "/projects/cleartrade",
    secondaryLabel: "Case study",
  },
  {
    key: "clearneet",
    index: "04",
    name: "ClearNEET",
    domain: "boblabs/projects/clearneet",
    status: "Preview",
    category: "Clear Suite · Calm NEET Practice",
    accent: "mint",
    problem:
      "NEET prep apps overwhelm students with noisy dashboards and anxiety-inducing timers that make daily NCERT practice harder than the syllabus itself.",
    system:
      "Calm, fear-free Next.js student-first app bundling a full 66-question NCERT bank for standalone preview alongside a FastAPI + SQLite API and Supabase-ready schema.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "FastAPI", "SQLite", "Supabase"],
    outcome:
      "Clean, distraction-free practice workspace with deep-linked navigation and LAN-ready mobile testing.",
    href: "/projects/clearneet",
    secondaryHref: "/projects/clearneet",
    secondaryLabel: "Case study",
  },
  {
    key: "scholara-x",
    index: "05",
    name: "Scholara X & Co-Lab",
    domain: "scholara-x-g61v.vercel.app",
    status: "Live",
    category: "EdTech · Eval Workflows",
    accent: "orange",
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
    key: "haulix",
    index: "06",
    name: "Haulix",
    domain: "boblabs/projects/haulix",
    status: "Live",
    category: "Fleet Operations · OCR",
    accent: "mint",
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
];

export function ShippedSystemsSection() {
  return (
    <section
      id="systems"
      className="relative mx-auto w-full max-w-6xl scroll-mt-12 px-6 py-20 md:px-10 sm:py-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="mb-12 max-w-2xl sm:mb-14"
      >
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#00F0A8]">
          Shipped Systems · 01–06
        </p>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[#F8FAFC] sm:text-5xl">
          Built to run in production.
        </h2>
        <p className="mt-3 text-base leading-[1.65] text-[#94A3B8]">
          The Clear Suite (ClearChamber, ClearDeed, ClearTrade, ClearNEET) alongside Scholara X &amp; Co-Lab and Haulix—zero slideware.
        </p>
      </motion.div>

      {/* High-contrast 2-column desktop / 1-column mobile Bento cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {SHIPPED_SYSTEMS.map((item, idx) => {
          const isMint = item.accent === "mint";
          return (
            <motion.article
              key={item.index}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: Math.min(idx % 2, 1) * 0.08,
                ease: "easeOut",
              }}
              className={`glass-card ${isMint ? "glass-card-mint" : ""} group flex flex-col justify-between rounded-2xl p-6 sm:p-8`}
            >
              <div className="relative z-10">
                {/* Top metadata row */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span
                      className={`font-mono text-xs font-semibold uppercase tracking-[0.16em] ${
                        isMint ? "text-[#00F0A8]" : "text-[#FF5C1A]"
                      }`}
                    >
                      {item.index}
                    </span>
                    <span
                      className="h-3 w-px bg-[rgba(255,255,255,0.16)]"
                      aria-hidden="true"
                    />
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#94A3B8]">
                      {item.category}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(0,240,168,0.35)] bg-[rgba(0,240,168,0.10)] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#00F0A8]">
                    <span
                      className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#00F0A8]"
                      aria-hidden="true"
                    />
                    {item.status}
                  </span>
                </div>

                {/* Title + Respective Logo */}
                <div className="mt-4 flex items-center gap-3">
                  <SystemLogoBadge systemKey={item.key} accent={item.accent} />
                  <h3 className="font-display text-2xl font-bold tracking-[-0.03em] text-[#F8FAFC] sm:text-[1.75rem]">
                    {item.name}
                  </h3>
                </div>

                {/* Compact Web Thumbnail Preview */}
                {item.href ? (
                  item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 block"
                      aria-label={`Open ${item.name} live preview`}
                    >
                      <SystemWebThumbnail
                        systemKey={item.key}
                        domain={item.domain}
                        accent={item.accent}
                      />
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className="mt-4 block"
                      aria-label={`View ${item.name} case study`}
                    >
                      <SystemWebThumbnail
                        systemKey={item.key}
                        domain={item.domain}
                        accent={item.accent}
                      />
                    </Link>
                  )
                ) : null}

                {/* Problem → System → Outcome */}
                <dl className="mt-5 space-y-4 text-sm leading-[1.65]">
                  <div>
                    <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#94A3B8]">
                      Problem
                    </dt>
                    <dd className="mt-1 text-[#94A3B8]">{item.problem}</dd>
                  </div>

                  <div>
                    <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FF5C1A]">
                      System
                    </dt>
                    <dd className="mt-1 text-[#F8FAFC]/95">{item.system}</dd>
                  </div>

                  <div>
                    <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#00F0A8]">
                      Outcome
                    </dt>
                    <dd className="mt-1 text-[#F8FAFC]/90">{item.outcome}</dd>
                  </div>
                </dl>
              </div>

              {/* Stack tags + Actions */}
              <div className="relative z-10 mt-6 border-t border-[rgba(255,255,255,0.10)] pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[rgba(255,255,255,0.12)] bg-[rgba(7,9,14,0.65)] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[#94A3B8]"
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
                        className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-colors ${
                          isMint
                            ? "text-[#00F0A8] hover:text-[#66FAD0]"
                            : "text-[#FF5C1A] hover:text-[#FF8552]"
                        }`}
                      >
                        <span>Open live system</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-colors ${
                          isMint
                            ? "text-[#00F0A8] hover:text-[#66FAD0]"
                            : "text-[#FF5C1A] hover:text-[#FF8552]"
                        }`}
                      >
                        <span>View details</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    )
                  ) : null}

                  {item.secondaryHref &&
                  item.secondaryLabel &&
                  item.secondaryHref !== item.href ? (
                    <Link
                      href={item.secondaryHref}
                      className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
                    >
                      {item.secondaryLabel} →
                    </Link>
                  ) : null}
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

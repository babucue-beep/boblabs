"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";

const SIMPLE_STEPS = [
  {
    number: "01",
    title: "Drop in the mess",
    description:
      "Send us the scans, receipts, spreadsheets, emails, or half-finished folders your team wrestles with every week.",
  },
  {
    number: "02",
    title: "Reads, checks & organizes",
    description:
      "The system reads every detail, spots missing pieces or mismatches, and puts everything into one clear order.",
  },
  {
    number: "03",
    title: "Get a clean answer",
    description:
      "Walk away with a plain-English summary, a shareable link, or a clean sheet your team can act on right away.",
  },
] as const;

const ARCHITECTURE_LAYERS = [
  {
    layer: "Layer 01",
    name: "Ingestion",
    detail:
      "Multi-format intake for PDFs, mobile photos, handwritten slips, multilingual scans, and tabular exports with pre-flight quality checks.",
  },
  {
    layer: "Layer 02",
    name: "RAG",
    detail:
      "Source-anchored retrieval and citation mapping so every extracted claim ties back to its exact document and page.",
  },
  {
    layer: "Layer 03",
    name: "Model & FinOps Routing",
    detail:
      "Task-tiered model selection (fast structured extraction vs. deeper reasoning) with strict token budgets and caching.",
  },
  {
    layer: "Layer 04",
    name: "Orchestration",
    detail:
      "Deterministic rule checks, schema validation, retries, and human-in-the-loop escalation sitting around model steps.",
  },
  {
    layer: "Layer 05",
    name: "Interface / Handoff",
    detail:
      "Clean web workspaces, PII-free share links, mobile-first upload flows, and exportable Excel, CSV, or PDF briefs.",
  },
  {
    layer: "Layer 06",
    name: "Evals & Security",
    detail:
      "Automated end-to-end verification, row-level access controls, least-privilege keys, and regression checks against real samples.",
  },
] as const;

export function HowItWorksSection() {
  const [showTechStack, setShowTechStack] = React.useState(false);

  return (
    <section
      id="how-it-works"
      className="mx-auto max-w-6xl border-t border-border px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mb-10 max-w-2xl sm:mb-12">
        <p className="font-mono text-[11px] uppercase tracking-widest text-accent">
          How It Works
        </p>
        <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Three simple steps from chaos to clarity
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3 sm:gap-8">
        {SIMPLE_STEPS.map((step) => (
          <div
            key={step.number}
            className="rounded-2xl border border-border bg-surface p-7 shadow-xs sm:p-8"
          >
            <span className="font-mono text-xs font-medium text-accent">
              {step.number}
            </span>
            <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-foreground">
              {step.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
              {step.description}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-10">
        <button
          type="button"
          onClick={() => setShowTechStack((prev) => !prev)}
          aria-expanded={showTechStack}
          aria-controls="technical-architecture-panel"
          className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-5 py-2.5 text-sm font-medium text-foreground shadow-xs transition hover:border-accent hover:text-accent"
        >
          <span>Are you a developer or CTO? View technical architecture →</span>
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-200 ${
              showTechStack ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>

        {showTechStack ? (
          <div
            id="technical-architecture-panel"
            className="mt-6 rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-8"
          >
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-border pb-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-accent">
                  Technical Back Room
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-foreground">
                  6-Layer Applied AI Stack
                </h3>
              </div>
              <p className="font-mono text-xs text-muted-foreground">
                Production-first architecture
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {ARCHITECTURE_LAYERS.map((item) => (
                <div
                  key={item.layer}
                  className="rounded-xl border border-border bg-background p-5"
                >
                  <p className="font-mono text-[10px] uppercase tracking-wider text-accent">
                    {item.layer}
                  </p>
                  <h4 className="mt-1.5 font-display text-base font-bold text-foreground">
                    {item.name}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

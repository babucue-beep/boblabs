import Link from "next/link";
import { ProblemDiagnosticHero } from "@/components/hero/ProblemDiagnosticHero";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { SelectedWorkSection } from "@/components/home/SelectedWorkSection";

export default function HomePage() {
  return (
    <div className="bg-background text-foreground">
      {/* 1. Simplified Plain-English Hero */}
      <ProblemDiagnosticHero />

      {/* 2. 3 Simple Steps + Toggleable 6-Layer Technical Architecture */}
      <HowItWorksSection />

      {/* 3. Selected Work (Before & After + Technical Blueprint Modal) */}
      <SelectedWorkSection />

      {/* 4. Deep Navy Slate CTA Banner */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 sm:pb-24">
        <div className="rounded-3xl bg-cta-banner px-6 py-12 text-center shadow-sm sm:px-12 sm:py-16">
          <p className="font-mono text-[11px] uppercase tracking-widest text-cta-banner-muted">
            BobLabs · Plain-English Start
          </p>
          <h2 className="mx-auto mt-3 max-w-2xl font-display text-2xl font-bold tracking-tight text-cta-banner-foreground sm:text-4xl">
            Have a messy workflow worth fixing?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-cta-banner-muted sm:text-base">
            Drop it into the box at the top for an instant 3-step plan, or send a direct note when you are ready to talk.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#diagnose"
              className="inline-flex items-center justify-center rounded-full bg-accent px-7 py-3 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent-hover"
            >
              Try the quick fix box ↑
            </a>
            <Link
              href="/pitch"
              className="inline-flex items-center justify-center rounded-full border border-cta-banner-muted/40 px-7 py-3 text-sm font-medium text-cta-banner-foreground transition-colors hover:border-cta-banner-foreground"
            >
              Read the brief
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

import Link from "next/link";
import { SiliconHero } from "@/components/hero/SiliconHero";
import { ShippedSystemsSection } from "@/components/home/ShippedSystemsSection";
import { ProblemDiagnosticHero } from "@/components/hero/ProblemDiagnosticHero";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";

export default function HomePage() {
  return (
    <div className="bg-[#07090E] text-[#F8FAFC]">
      {/* 1. Full-viewport interactive 60fps Silicon Wiring Highway Hero */}
      <SiliconHero />

      {/* 2. High-Contrast Bento Showcase (01–06 Problem → System → Stack → Outcome) */}
      <ShippedSystemsSection />

      {/* 3. Live Lab Console: Supabase client_briefs Problem-Intake Flow (#diagnose) */}
      <ProblemDiagnosticHero />

      {/* 4. Process & Architecture */}
      <HowItWorksSection />

      {/* 5. Closing CTA */}
      <section className="mx-auto max-w-6xl px-6 pb-20 md:px-10 sm:pb-28">
        <div className="glass-card rounded-3xl px-6 py-12 text-center sm:px-12 sm:py-16">
          <p className="relative z-10 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#00F0A8]">
            BobLabs · Custom Scope Only
          </p>
          <h2 className="relative z-10 mx-auto mt-3 max-w-2xl font-display text-2xl font-bold tracking-[-0.03em] text-[#F8FAFC] sm:text-4xl">
            Have a messy workflow worth fixing?
          </h2>
          <p className="relative z-10 mx-auto mt-4 max-w-xl text-base leading-[1.65] text-[#94A3B8]">
            Run it through the diagnostic console above for an instant 3-step build plan, or see how we work directly with founders and teams.
          </p>
          <div className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#diagnose"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#FF5C1A] px-7 py-3 text-sm font-bold text-[#07090E] shadow-[0_0_28px_rgba(255,92,26,0.38)] transition hover:bg-[#FF7840]"
            >
              Bring a Problem ↑
            </a>
            <Link
              href="/why-bob"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[rgba(255,255,255,0.16)] bg-[rgba(14,19,28,0.72)] px-7 py-3 text-sm font-semibold text-[#F8FAFC] transition hover:border-[#00F0A8]/65 hover:text-[#00F0A8]"
            >
              Why Bob
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

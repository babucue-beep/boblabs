import Link from "next/link";
import { SiliconHero } from "@/components/hero/SiliconHero";
import { ShippedSystemsSection } from "@/components/home/ShippedSystemsSection";
import { ProblemDiagnosticHero } from "@/components/hero/ProblemDiagnosticHero";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";

export default function HomePage() {
  return (
    <div className="bg-[#120609] text-[#F8F1EA]">
      {/* 1. Full-viewport Hero with subtle Silicon Circuit Canvas */}
      <SiliconHero />

      {/* 2. Shipped Systems (01–06 Problem → System → Stack → Outcome) */}
      <ShippedSystemsSection />

      {/* 3. Preserved Supabase client_briefs Problem-Intake Flow (#diagnose) */}
      <ProblemDiagnosticHero />

      {/* 4. Process & Architecture */}
      <HowItWorksSection />

      {/* 5. Minimal Closing CTA */}
      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8 sm:pb-28">
        <div className="glass-card rounded-3xl px-6 py-12 text-center sm:px-12 sm:py-16">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E87A3E]">
            BobLabs · Custom Scope Only
          </p>
          <h2 className="mx-auto mt-3 max-w-2xl font-display text-2xl font-semibold tracking-[-0.03em] text-[#F8F1EA] sm:text-4xl">
            Have a messy workflow worth fixing?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-[1.65] text-[#B89EA5]">
            Drop it into the brief box above for an instant 3-step build plan, or read how we work directly with founders and teams.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#diagnose"
              className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#E87A3E] px-7 py-3 text-sm font-semibold text-[#120609] transition-colors hover:bg-[#F2915B]"
            >
              Start a Brief ↑
            </a>
            <Link
              href="/why-bob"
              className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-[rgba(255,224,194,0.16)] bg-[rgba(38,13,20,0.45)] px-7 py-3 text-sm font-medium text-[#F8F1EA] transition-colors hover:border-[#E87A3E]/60 hover:text-[#E87A3E]"
            >
              Why Bob
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

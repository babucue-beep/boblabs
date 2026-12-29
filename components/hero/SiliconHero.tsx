"use client";

import * as React from "react";
import { motion } from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { SiliconCircuitCanvas } from "@/components/hero/SiliconCircuitCanvas";

export function SiliconHero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-[#07090E] px-6 pb-20 pt-32 text-center md:px-10"
    >
      {/* Interactive 60fps Silicon Wiring Highway */}
      <SiliconCircuitCanvas />

      {/* Controlled vignette so display headline slices cleanly over live circuits */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(7,9,14,0.38)_0%,rgba(7,9,14,0.72)_58%,#07090E_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[580px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF5C1A]/12 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/3 top-2/3 h-[260px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00F0A8]/10 blur-[120px]"
      />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="inline-flex items-center gap-2.5 rounded-full border border-[rgba(255,255,255,0.14)] bg-[rgba(14,19,28,0.72)] px-4 py-1.5 backdrop-blur-[14px]"
        >
          <span
            className="h-2 w-2 animate-pulse rounded-full bg-[#00F0A8] shadow-[0_0_10px_#00F0A8]"
            aria-hidden="true"
          />
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#94A3B8]">
            Live Systems Lab · Chennai → Global
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
          className="mt-7 font-display text-[clamp(2.8rem,6vw,5.2rem)] font-bold leading-[1.02] tracking-[-0.04em] text-[#F8FAFC]"
        >
          We ship <span className="text-[#FF5C1A]">production AI</span> built to survive real work.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.16, ease: "easeOut" }}
          className="mt-6 max-w-2xl text-base leading-[1.6] text-[#94A3B8] sm:text-lg"
        >
          Auditable pipelines for messy legal deeds, fleet receipts, and high-stakes operations—owned outright by your team.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.24, ease: "easeOut" }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#diagnose"
            className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[#FF5C1A] px-8 py-3 text-sm font-bold tracking-wide text-[#07090E] shadow-[0_0_32px_rgba(255,92,26,0.45)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#FF7840] hover:shadow-[0_0_44px_rgba(255,92,26,0.65)]"
          >
            <span>Bring a Problem</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href="#systems"
            className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-[rgba(255,255,255,0.16)] bg-[rgba(14,19,28,0.72)] px-8 py-3 text-sm font-semibold text-[#F8FAFC] backdrop-blur-[14px] transition duration-200 hover:-translate-y-0.5 hover:border-[#00F0A8]/65 hover:text-[#00F0A8] hover:shadow-[0_0_24px_rgba(0,240,168,0.22)]"
          >
            <span>Explore Systems</span>
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

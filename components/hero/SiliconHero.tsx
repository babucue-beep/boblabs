"use client";

import * as React from "react";
import { motion } from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { SiliconCircuitCanvas } from "@/components/hero/SiliconCircuitCanvas";

export function SiliconHero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden bg-[#07090E] px-6 pb-20 pt-36 md:px-14"
    >
      {/* Diagonal 3D-perspective Silicon Highway Canvas */}
      <SiliconCircuitCanvas />

      {/* Subtle SVG fractal-noise film grain overlay (opacity 0.045) */}
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none absolute inset-0"
      />

      {/* Directional radial vignette keeping left typography razor-sharp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_22%_50%,rgba(7,9,14,0.88)_0%,rgba(7,9,14,0.58)_46%,rgba(7,9,14,0.28)_76%,rgba(7,9,14,0.82)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#07090E] to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="max-w-3xl text-left">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="inline-flex items-center gap-2.5 rounded-full border border-[rgba(255,255,255,0.14)] bg-[rgba(14,19,28,0.72)] px-4 py-1.5 backdrop-blur-[16px]"
          >
            <span
              className="h-2 w-2 animate-pulse rounded-full bg-[#00F0A8] shadow-[0_0_10px_#00F0A8]"
              aria-hidden="true"
            />
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#94A3B8]">
              SYSTEM ONLINE · CHENNAI / GLOBAL
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
            className="mt-7 font-display text-[clamp(2.6rem,6.2vw,5.2rem)] font-extrabold leading-[1.02] tracking-[-0.04em]"
          >
            <span className="block text-[#F8FAFC]">Applied AI Systems.</span>
            <span className="block bg-gradient-to-r from-[#F8FAFC] via-[#FFE0CC] to-[#FF5C1A] bg-clip-text text-transparent">
              Built to Ship.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.16, ease: "easeOut" }}
            className="mt-6 max-w-xl text-base leading-[1.65] text-[#94A3B8] sm:text-lg"
          >
            Production pipelines for bilingual legal deeds, truck-fleet receipts, and high-stakes operations—engineered to survive real work and owned outright by your team.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.24, ease: "easeOut" }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#diagnose"
              className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[#FF5C1A] px-8 py-3 text-sm font-bold tracking-wide text-[#07090E] shadow-[0_0_32px_rgba(255,92,26,0.48)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#FF7840] hover:shadow-[0_0_46px_rgba(255,92,26,0.68)]"
            >
              <span>Bring a Problem</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#systems"
              className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-[rgba(255,255,255,0.16)] bg-[rgba(14,19,28,0.72)] px-8 py-3 text-sm font-semibold text-[#F8FAFC] backdrop-blur-[16px] transition duration-200 hover:-translate-y-0.5 hover:border-[#00F0A8]/65 hover:text-[#00F0A8] hover:shadow-[0_0_24px_rgba(0,240,168,0.22)]"
            >
              <span>Explore Systems</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

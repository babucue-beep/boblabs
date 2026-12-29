"use client";

import * as React from "react";
import { motion } from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { SiliconCircuitCanvas } from "@/components/hero/SiliconCircuitCanvas";
import { useLocale } from "@/components/providers/LocaleContext";

export function SiliconHero() {
  const { locale } = useLocale();
  const isTa = locale === "ta";

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-[#120609] px-5 py-24 text-center sm:px-8"
    >
      {/* Subtle silicon-wiring circuit canvas (#E87A3E & #2DD4A0 @ ~45% opacity) */}
      <SiliconCircuitCanvas />

      {/* Soft radial vignette so typography reads calmly with high contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(18,6,9,0.25)_0%,rgba(18,6,9,0.78)_62%,#120609_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-[420px] w-[580px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E87A3E]/10 blur-[130px]"
      />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="inline-flex items-center gap-2 rounded-full border border-[rgba(255,224,194,0.10)] bg-[rgba(38,13,20,0.55)] px-3.5 py-1.5 backdrop-blur-[12px]"
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#2DD4A0] shadow-[0_0_8px_rgba(45,212,160,0.8)]"
            aria-hidden="true"
          />
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#B89EA5]">
            {isTa
              ? "சென்னை · நேரடி AI அமைப்பு வடிவமைப்பு"
              : "Chennai · Applied AI Systems Studio"}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
          className="mt-7 font-display text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-[#F8F1EA] sm:text-6xl lg:text-[4.25rem]"
        >
          {isTa
            ? "சிக்கலான ஆவணங்கள் மற்றும் பணிகளை நம்பகமான மென்பொருளாக மாற்றுகிறோம்."
            : "Auditable AI systems built for high-stakes work."}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.16, ease: "easeOut" }}
          className="mt-6 max-w-2xl text-base leading-[1.65] text-[#B89EA5] sm:text-lg"
        >
          {isTa
            ? "சட்டம், சொத்து ஆவணங்கள், போக்குவரத்து மற்றும் நிறுவனப் பணிகளுக்காக வடிவமைக்கப்பட்ட, மனித மேற்பார்வையுடன் கூடிய நேரடி மென்பொருள் அமைப்புகள்."
            : "From bilingual legal notices and property deeds to truck-fleet receipts—we ship production software you own outright, with human approval before anything critical moves."}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.24, ease: "easeOut" }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#diagnose"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#E87A3E] px-7 py-3 text-sm font-semibold text-[#120609] shadow-[0_12px_36px_rgba(232,122,62,0.28)] transition hover:bg-[#F2915B]"
          >
            <span>{isTa ? "திட்ட சுருக்கம் தொடங்க" : "Start a Brief"}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href="#systems"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[rgba(255,224,194,0.16)] bg-[rgba(38,13,20,0.55)] px-7 py-3 text-sm font-medium text-[#F8F1EA] backdrop-blur-[12px] transition hover:border-[#E87A3E]/60 hover:text-[#E87A3E]"
          >
            <span>{isTa ? "அமைப்புகளைப் பார்க்க" : "View Systems"}</span>
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

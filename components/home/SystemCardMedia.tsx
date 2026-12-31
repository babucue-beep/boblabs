"use client";

import * as React from "react";

export type SystemKey =
  | "clearchamber"
  | "cleardeed"
  | "cleartrade"
  | "clearneet"
  | "scholara-x"
  | "haulix";

export function SystemLogoBadge({
  systemKey,
  accent,
}: {
  systemKey: SystemKey;
  accent: "orange" | "mint";
}) {
  const isMint = accent === "mint";
  const ringClass = isMint
    ? "border-[rgba(0,240,168,0.35)] bg-[rgba(0,240,168,0.10)] text-[#00F0A8]"
    : "border-[rgba(255,92,26,0.35)] bg-[rgba(255,92,26,0.10)] text-[#FF5C1A]";

  return (
    <span
      aria-hidden="true"
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${ringClass}`}
    >
      {systemKey === "clearchamber" && (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3v18" />
          <path d="M5 7h14" />
          <path d="M5 7l-2.5 6a3 3 0 0 0 5 0L5 7Z" />
          <path d="M19 7l-2.5 6a3 3 0 0 0 5 0L19 7Z" />
          <path d="M8 21h8" />
        </svg>
      )}
      {systemKey === "cleardeed" && (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" />
          <path d="M14 3v5h5" />
          <path d="m9 15 2 2 4-4" />
        </svg>
      )}
      {systemKey === "cleartrade" && (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 4v4m0 6v6" />
          <rect x="5" y="8" width="4" height="6" rx="1" />
          <path d="M17 3v5m0 7v6" />
          <rect x="15" y="8" width="4" height="7" rx="1" />
          <path d="M12 6v12" strokeOpacity="0.45" />
        </svg>
      )}
      {systemKey === "clearneet" && (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <path d="M8.5 12.2h2l1.2-3 2 6 1.3-3h1" />
        </svg>
      )}
      {systemKey === "scholara-x" && (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="m5 5 14 14" />
          <path d="M19 5 5 19" />
          <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
        </svg>
      )}
      {systemKey === "haulix" && (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 7h11v9H3z" />
          <path d="M14 10h4l3 3v3h-7z" />
          <circle cx="7.5" cy="18" r="2" />
          <circle cx="17.5" cy="18" r="2" />
        </svg>
      )}
    </span>
  );
}

export function SystemWebThumbnail({
  systemKey,
  domain,
  accent,
}: {
  systemKey: SystemKey;
  domain: string;
  accent: "orange" | "mint";
}) {
  const isMint = accent === "mint";
  const accentColor = isMint ? "#00F0A8" : "#FF5C1A";

  return (
    <div className="overflow-hidden rounded-xl border border-[rgba(255,255,255,0.10)] bg-[#0A0E17] transition-colors group-hover:border-[rgba(255,255,255,0.20)]">
      {/* Mini browser top bar */}
      <div className="flex items-center justify-between gap-2 border-b border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.03)] px-3 py-1.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-[#FF5F57]/75" />
          <span className="h-2 w-2 rounded-full bg-[#FEBC2E]/75" />
          <span className="h-2 w-2 rounded-full bg-[#28C840]/75" />
        </div>
        <span className="truncate font-mono text-[10px] tracking-[0.04em] text-[#94A3B8]">
          {domain}
        </span>
        <span
          className="h-1.5 w-1.5 shrink-0 rounded-full"
          style={{ backgroundColor: accentColor }}
          aria-hidden="true"
        />
      </div>

      {/* Product-specific miniature web preview */}
      <div className="relative h-28 w-full overflow-hidden p-3">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-20 blur-2xl"
          style={{ backgroundColor: accentColor }}
        />

        {systemKey === "clearchamber" && (
          <div className="relative z-10 grid h-full grid-cols-3 gap-2">
            <div className="col-span-2 flex flex-col justify-between rounded-lg border border-white/10 bg-white/[0.03] p-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[8px] uppercase tracking-wider text-[#FF5C1A]">
                  IPC ↔ BNS
                </span>
                <span className="rounded bg-[#00F0A8]/15 px-1.5 py-0.5 font-mono text-[7px] text-[#00F0A8]">
                  REVIEW GATE
                </span>
              </div>
              <div className="space-y-1.5">
                <div className="h-1.5 w-4/5 rounded bg-white/25" />
                <div className="h-1.5 w-3/5 rounded bg-white/15" />
                <div className="h-1.5 w-11/12 rounded bg-[#FF5C1A]/30" />
              </div>
            </div>
            <div className="flex flex-col justify-between rounded-lg border border-white/10 bg-white/[0.02] p-2">
              <span className="font-mono text-[8px] text-[#94A3B8]">TRIAGE</span>
              <div className="space-y-1">
                <div className="h-2.5 rounded bg-white/10" />
                <div className="h-2.5 rounded bg-[#00F0A8]/20" />
                <div className="h-2.5 rounded bg-white/10" />
              </div>
            </div>
          </div>
        )}

        {systemKey === "cleardeed" && (
          <div className="relative z-10 flex h-full flex-col justify-between rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[8px] uppercase tracking-wider text-[#00F0A8]">
                Parent-Deed Chain
              </span>
              <span className="rounded bg-[#00F0A8]/15 px-1.5 py-0.5 font-mono text-[7px] text-[#00F0A8]">
                EC VERIFIED
              </span>
            </div>
            <div className="flex items-center justify-between gap-1.5 px-1">
              {["1998", "2006", "2015", "2026"].map((yr, i) => (
                <React.Fragment key={yr}>
                  <div className="flex flex-col items-center gap-1">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#00F0A8]/50 bg-[#00F0A8]/15 font-mono text-[7px] text-[#00F0A8]">
                      ✓
                    </span>
                    <span className="font-mono text-[7px] text-[#94A3B8]">{yr}</span>
                  </div>
                  {i < 3 && <div className="mb-3 h-px flex-1 bg-[#00F0A8]/35" />}
                </React.Fragment>
              ))}
            </div>
          </div>
        )}

        {systemKey === "cleartrade" && (
          <div className="relative z-10 grid h-full grid-cols-3 gap-2">
            <div className="col-span-2 flex flex-col justify-between rounded-lg border border-white/10 bg-white/[0.03] p-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[8px] font-semibold text-[#F8FAFC]">
                  XAU/USD
                </span>
                <span className="rounded bg-[#FF5C1A]/20 px-1.5 py-0.5 font-mono text-[7px] text-[#FF5C1A]">
                  1:1000
                </span>
              </div>
              <svg viewBox="0 0 120 36" className="h-11 w-full" aria-hidden="true">
                {[
                  { x: 10, o: 24, c: 17, h: 12, l: 28, up: true },
                  { x: 24, o: 17, c: 21, h: 15, l: 25, up: false },
                  { x: 38, o: 21, c: 14, h: 10, l: 23, up: true },
                  { x: 52, o: 14, c: 16, h: 11, l: 20, up: false },
                  { x: 66, o: 16, c: 10, h: 6, l: 19, up: true },
                  { x: 80, o: 10, c: 13, h: 8, l: 16, up: false },
                  { x: 94, o: 13, c: 7, h: 4, l: 15, up: true },
                  { x: 108, o: 7, c: 9, h: 5, l: 14, up: false },
                ].map((bar) => (
                  <g key={bar.x}>
                    <line
                      x1={bar.x}
                      y1={bar.h}
                      x2={bar.x}
                      y2={bar.l}
                      stroke={bar.up ? "#00F0A8" : "#FF5C1A"}
                      strokeWidth="1.2"
                    />
                    <rect
                      x={bar.x - 3}
                      y={Math.min(bar.o, bar.c)}
                      width="6"
                      height={Math.max(Math.abs(bar.c - bar.o), 2)}
                      rx="1"
                      fill={bar.up ? "#00F0A8" : "#FF5C1A"}
                    />
                  </g>
                ))}
              </svg>
            </div>
            <div className="flex flex-col justify-between rounded-lg border border-white/10 bg-white/[0.02] p-2">
              <span className="font-mono text-[7px] uppercase text-[#94A3B8]">GL BAL</span>
              <span className="font-mono text-[9px] font-semibold text-[#00F0A8]">
                DR = CR
              </span>
              <div className="space-y-1">
                <div className="h-2 rounded bg-[#00F0A8]/25" />
                <div className="h-2 rounded bg-[#FF5C1A]/25" />
              </div>
            </div>
          </div>
        )}

        {systemKey === "clearneet" && (
          <div className="relative z-10 flex h-full flex-col justify-between rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[8px] uppercase tracking-wider text-[#00F0A8]">
                NCERT Practice · 66 Qs
              </span>
              <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[7px] text-[#F8FAFC]">
                CALM MODE
              </span>
            </div>
            <div className="h-1.5 w-4/5 rounded bg-white/25" />
            <div className="grid grid-cols-2 gap-1.5">
              <div className="h-5 rounded border border-white/10 bg-white/[0.03]" />
              <div className="flex items-center rounded border border-[#00F0A8]/50 bg-[#00F0A8]/15 px-1.5 font-mono text-[7px] text-[#00F0A8]">
                ✓ Option B
              </div>
              <div className="h-5 rounded border border-white/10 bg-white/[0.03]" />
              <div className="h-5 rounded border border-white/10 bg-white/[0.03]" />
            </div>
          </div>
        )}

        {systemKey === "scholara-x" && (
          <div className="relative z-10 grid h-full grid-cols-2 gap-2">
            <div className="flex flex-col justify-between rounded-lg border border-white/10 bg-white/[0.03] p-2">
              <span className="font-mono text-[8px] uppercase text-[#FF5C1A]">
                57 Chapters
              </span>
              <div className="space-y-1.5">
                <div className="h-1.5 w-full rounded bg-white/10">
                  <div className="h-1.5 w-4/5 rounded bg-[#FF5C1A]" />
                </div>
                <div className="h-1.5 w-full rounded bg-white/10">
                  <div className="h-1.5 w-3/5 rounded bg-[#00F0A8]" />
                </div>
                <div className="h-1.5 w-full rounded bg-white/10">
                  <div className="h-1.5 w-11/12 rounded bg-[#FF5C1A]/75" />
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-between rounded-lg border border-white/10 bg-white/[0.02] p-2">
              <span className="font-mono text-[7px] uppercase text-[#94A3B8]">
                Cheat Sheet
              </span>
              <div className="space-y-1">
                <div className="h-1.5 w-3/4 rounded bg-white/20" />
                <div className="h-1.5 w-1/2 rounded bg-white/10" />
              </div>
              <span className="w-fit rounded bg-[#FF5C1A]/20 px-1.5 py-0.5 font-mono text-[7px] text-[#FF5C1A]">
                MISTAKE MIRROR
              </span>
            </div>
          </div>
        )}

        {systemKey === "haulix" && (
          <div className="relative z-10 grid h-full grid-cols-3 gap-2">
            <div className="flex flex-col justify-between rounded-lg border border-[#00F0A8]/30 bg-white/[0.03] p-2">
              <span className="font-mono text-[7px] uppercase text-[#00F0A8]">
                OCR SLIP
              </span>
              <div className="space-y-1">
                <div className="h-1.5 w-full rounded bg-white/20" />
                <div className="h-1.5 w-2/3 rounded bg-[#00F0A8]/40" />
                <div className="h-1.5 w-4/5 rounded bg-white/15" />
              </div>
            </div>
            <div className="col-span-2 flex flex-col justify-between rounded-lg border border-white/10 bg-white/[0.02] p-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[8px] text-[#F8FAFC]">Fuel / km</span>
                <span className="rounded bg-[#00F0A8]/15 px-1.5 py-0.5 font-mono text-[7px] text-[#00F0A8]">
                  MARGIN LIVE
                </span>
              </div>
              <svg viewBox="0 0 120 30" className="h-9 w-full" aria-hidden="true">
                <polyline
                  fill="none"
                  stroke="#00F0A8"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points="4,22 22,19 40,21 58,12 76,15 94,8 116,10"
                />
                <circle cx="94" cy="8" r="2.8" fill="#FF5C1A" />
              </svg>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

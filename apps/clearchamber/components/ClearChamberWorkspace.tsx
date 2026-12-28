"use client";

import * as React from "react";
import {
  detectJargon,
  type ClearChamberMode,
  type JargonDetectionResult,
} from "../lib/jargon_matcher";
import consumerRules from "../data/in_consumer_v1.json";

const SAMPLE_NOTICE =
  "Show cause notice issued for deficiency in service. Matter adjourned to 15/01/2027 (next vaidha). File counter affidavit with vakalatnama to avoid ex parte order.";

export function ClearChamberWorkspace({
  mode,
}: {
  mode: ClearChamberMode;
}) {
  const isFirm = mode === "b2b_firm";

  const [input, setInput] = React.useState("");
  const [result, setResult] = React.useState<JargonDetectionResult | null>(null);
  const [reviewConfirmed, setReviewConfirmed] = React.useState(false);
  const [showSimulation, setShowSimulation] = React.useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    // Run local 0-token jargon detection FIRST
    const localResult = detectJargon(trimmed);
    setResult(localResult);
    setReviewConfirmed(false);
    setShowSimulation(false);
  };

  const handleClear = () => {
    setInput("");
    setResult(null);
    setReviewConfirmed(false);
    setShowSimulation(false);
  };

  const handleDownload = () => {
    if (!result || !reviewConfirmed) return;

    const lines = [
      `ClearChamber Prep Summary (${mode})`,
      ...(isFirm ? [`Pack ID: ${result.pack_id}`] : []),
      "",
      "PLAIN-LANGUAGE SUMMARY",
      result.plain_summary,
      "",
      "DETECTED JARGON",
      ...(result.matches.length > 0
        ? result.matches.map((m) =>
            isFirm
              ? `- ${m.badge_label} | ${m.standard_legal_term} — ${m.plain_english} (${m.citation})`
              : `- ${m.badge_label}: ${m.plain_english}`,
          )
        : ["- None detected"]),
      "",
      "NEXT DATE / ACTION CHECKLIST",
      ...(result.next_vaidha ? [`Next Vaidha: ${result.next_vaidha.date_text}`] : ["Next Vaidha: Not detected"]),
      ...result.action_checklist.map((item) => `- [ ] ${item}`),
      "",
      "ClearChamber — AI Legal Simulation & Prep Workspace. Not a law firm.",
    ];

    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = isFirm
      ? `clearchamber-firm-${result.pack_id.toLowerCase()}.txt`
      : "clearchamber-prep-summary.txt";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#111111]">
      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-12 sm:px-8 sm:py-16">
        {/* Header */}
        <header className="border-b border-[#CBD5E1] pb-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#64748B]">
                {isFirm
                  ? "ClearChamber · B2B Firm Workspace"
                  : "ClearChamber · Citizen Notice Prep"}
              </p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl">
                {isFirm
                  ? "Structured Triage, Citations & Simulation"
                  : "Plain-English Court Notice Reader"}
              </h1>
            </div>

            {isFirm ? (
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded border border-[#111111] bg-[#111111] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#FFFFFF]">
                  b2b_firm
                </span>
                <span className="rounded border border-[#64748B] bg-[#FFFFFF] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#111111]">
                  {result?.pack_id ?? "IN-CPA-2019"}
                </span>
              </div>
            ) : null}
          </div>

          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#64748B] sm:text-base">
            {isFirm
              ? "Run zero-token local jargon detection first to surface standard legal terms, pack citations, hearing dates, and a single-round courtroom simulation outline."
              : "Paste a court message, summons note, or describe your issue to get a plain-English summary, next date checklist, and review-gated export."}
          </p>
        </header>

        {/* Single Input Form */}
        <form onSubmit={handleSubmit} className="mt-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label
              htmlFor="clearchamber-input"
              className="text-sm font-semibold text-[#111111]"
            >
              Paste a court message, summons note, or describe your issue
            </label>
            <div className="flex items-center gap-4 text-xs">
              <button
                type="button"
                onClick={() => setInput(SAMPLE_NOTICE)}
                className="font-medium text-[#64748B] underline underline-offset-4 hover:text-[#111111]"
              >
                Load sample
              </button>
              {input || result ? (
                <button
                  type="button"
                  onClick={handleClear}
                  className="text-[#64748B] hover:text-[#111111]"
                >
                  Clear
                </button>
              ) : null}
            </div>
          </div>

          <textarea
            id="clearchamber-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={5}
            placeholder="Paste a court message, summons note, or describe your issue"
            className="mt-3 w-full rounded-xl border border-[#CBD5E1] bg-[#FFFFFF] p-4 text-sm leading-relaxed text-[#111111] placeholder:text-[#64748B] focus:border-[#111111] focus:outline-none focus:ring-1 focus:ring-[#111111]"
          />

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-[11px] text-[#64748B]">
              Local detectJargon() runs first · 0 tokens
            </span>
            <button
              type="submit"
              disabled={!input.trim()}
              className="rounded-lg bg-[#111111] px-6 py-2.5 text-sm font-semibold text-[#FFFFFF] transition hover:bg-[#334155] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Analyze Notice
            </button>
          </div>
        </form>

        {/* Results: 3 Clean Cards */}
        {result ? (
          <div className="mt-10 space-y-6">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {/* Card A: Plain-Language Summary */}
              <section className="flex flex-col rounded-xl border border-[#CBD5E1] bg-[#FFFFFF] p-6 lg:col-span-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#64748B]">
                    Plain-Language Summary
                  </p>
                  <span className="font-mono text-[11px] text-[#64748B]">
                    {result.matches.length} term{result.matches.length === 1 ? "" : "s"} detected
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#111111] sm:text-[15px]">
                  {result.plain_summary}
                </p>

                {/* Jargon Badges */}
                {result.matches.length > 0 ? (
                  <>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {result.matches.map((m) => (
                        <span
                          key={m.term}
                          className={`rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium ${
                            m.severity === "urgent"
                              ? "border-[#111111] bg-[#111111] text-[#FFFFFF]"
                              : "border-[#CBD5E1] bg-[#F8FAFC] text-[#111111]"
                          }`}
                        >
                          {m.badge_label}
                        </span>
                      ))}
                    </div>

                    <ul className="mt-5 divide-y divide-[#E2E8F0] border-t border-[#E2E8F0]">
                      {result.matches.map((m) => (
                        <li key={m.term} className="py-3.5 last:pb-0">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <span className="text-sm font-semibold capitalize text-[#111111]">
                              {m.term}
                            </span>
                            <span className="font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
                              {m.category}
                            </span>
                          </div>
                          <p className="mt-1 text-sm leading-relaxed text-[#64748B]">
                            {m.plain_english}
                          </p>
                          {isFirm ? (
                            <div className="mt-2 rounded border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 font-mono text-[11px] text-[#111111]">
                              <span className="text-[#64748B]">standard_legal_term:</span>{" "}
                              {m.standard_legal_term}
                            </div>
                          ) : null}
                        </li>
                      ))}
                    </ul>
                  </>
                ) : null}
              </section>

              {/* Right Column: Card B + Card C */}
              <div className="space-y-6">
                {/* Card B: Next Date / Action Checklist */}
                <section className="rounded-xl border border-[#111111] bg-[#F8FAFC] p-6">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#64748B]">
                    Next Date / Action Checklist
                  </p>

                  <div className="mt-3 border-b border-[#CBD5E1] pb-4">
                    <p className="text-xs font-medium text-[#64748B]">Next Vaidha</p>
                    {result.next_vaidha ? (
                      <>
                        <p className="mt-1 text-2xl font-bold tracking-tight text-[#111111]">
                          {result.next_vaidha.date_text}
                        </p>
                        {result.next_vaidha.days_away !== null ? (
                          <p className="mt-0.5 font-mono text-xs text-[#64748B]">
                            {result.next_vaidha.days_away > 0
                              ? `In ${result.next_vaidha.days_away} day(s)`
                              : result.next_vaidha.days_away === 0
                                ? "Today"
                                : `${Math.abs(result.next_vaidha.days_away)} day(s) ago`}
                          </p>
                        ) : null}
                      </>
                    ) : (
                      <p className="mt-1 text-sm font-medium text-[#111111]">
                        Not detected yet
                      </p>
                    )}
                  </div>

                  <ul className="mt-4 space-y-2.5">
                    {result.action_checklist.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-snug text-[#111111]"
                      >
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#111111]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                {/* Card C: Human-Review Export Gate */}
                <section className="rounded-xl border border-[#CBD5E1] bg-[#FFFFFF] p-6">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#64748B]">
                    Human-Review Export Gate
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#64748B]">
                    Exports remain locked until you confirm every date, citation, and draft point against official records.
                  </p>

                  <label className="mt-4 flex cursor-pointer items-start gap-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-xs leading-relaxed text-[#111111]">
                    <input
                      type="checkbox"
                      checked={reviewConfirmed}
                      onChange={(e) => setReviewConfirmed(e.target.checked)}
                      className="mt-0.5 h-4 w-4 accent-[#111111]"
                    />
                    <span>
                      I have reviewed the summary and verified dates/facts against the official notice.
                    </span>
                  </label>

                  <button
                    type="button"
                    disabled={!reviewConfirmed}
                    onClick={handleDownload}
                    className="mt-4 w-full rounded-lg bg-[#111111] px-4 py-2.5 text-sm font-semibold text-[#FFFFFF] transition hover:bg-[#334155] disabled:cursor-not-allowed disabled:bg-[#E2E8F0] disabled:text-[#64748B]"
                  >
                    Download Prep Summary (.txt)
                  </button>
                </section>
              </div>
            </div>

            {/* B2B Firm Mode Only: Pack ID + Single-Round Simulation Outline Toggle */}
            {isFirm ? (
              <section className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#64748B]">
                      Firm Simulation Module · {result.pack_id}
                    </p>
                    <h2 className="mt-1 text-lg font-bold text-[#111111]">
                      Single-Round Courtroom Outline
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowSimulation((prev) => !prev)}
                    aria-expanded={showSimulation}
                    className="rounded-lg border border-[#111111] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#111111] transition hover:bg-[#111111] hover:text-[#FFFFFF]"
                  >
                    {showSimulation
                      ? "Hide Simulation Outline"
                      : "Show Plaintiff vs. Defense vs. Judge Outline"}
                  </button>
                </div>

                {showSimulation ? (
                  <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
                    <div className="rounded-lg border border-[#CBD5E1] bg-[#FFFFFF] p-4">
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                        Plaintiff / Complainant
                      </p>
                      <ul className="mt-2.5 space-y-2 text-sm text-[#111111]">
                        <li>Anchor cause of action dates and written notice trail.</li>
                        <li>
                          {result.consumer_flag.detected
                            ? `Establish jurisdiction under ${consumerRules.statute} (${consumerRules.limitation.citation}).`
                            : "Tie each claimed relief directly to exhibited documentary proof."}
                        </li>
                        <li>Anticipate procedural objections before listing date.</li>
                      </ul>
                    </div>

                    <div className="rounded-lg border border-[#CBD5E1] bg-[#FFFFFF] p-4">
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                        Defense / Respondent
                      </p>
                      <ul className="mt-2.5 space-y-2 text-sm text-[#111111]">
                        <li>Test limitation period, maintainability, and territorial jurisdiction.</li>
                        <li>
                          {result.matches.length > 0
                            ? `Respond specifically to ${result.matches
                                .slice(0, 2)
                                .map((m) => m.term)
                                .join(" & ")} procedural posture.`
                            : "Challenge evidentiary gaps and missing prior notice."}
                        </li>
                        <li>File timely counter-affidavit to prevent ex parte orders.</li>
                      </ul>
                    </div>

                    <div className="rounded-lg border border-[#111111] bg-[#111111] p-4 text-[#FFFFFF]">
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#CBD5E1]">
                        Bench / Judge Focus
                      </p>
                      <ul className="mt-2.5 space-y-2 text-sm text-[#FFFFFF]">
                        <li>Service completion, vakalatnama status, and compliance with prior dates.</li>
                        <li>Narrowest dispositive issue that avoids unnecessary adjournments.</li>
                        <li>
                          Next procedural direction
                          {result.next_vaidha ? ` tied to ${result.next_vaidha.date_text}` : ""}.
                        </li>
                      </ul>
                    </div>
                  </div>
                ) : null}
              </section>
            ) : null}
          </div>
        ) : null}
      </main>

      {/* Persistent Footer Banner */}
      <footer className="border-t border-[#CBD5E1] bg-[#111111] px-6 py-4 text-center text-xs font-medium tracking-wide text-[#FFFFFF]">
        ClearChamber — AI Legal Simulation &amp; Prep Workspace. Not a law firm.
      </footer>
    </div>
  );
}

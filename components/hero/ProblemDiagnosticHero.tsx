"use client";

import * as React from "react";
import { BookmarkCheck, Loader2, Terminal } from "lucide-react";

interface QuickFixPlan {
  ref_id: string;
  problem_text: string;
  headline: string;
  quick_fix_summary: string;
  steps: [string, string, string];
}

export function ProblemDiagnosticHero() {
  const [problem, setProblem] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [plan, setPlan] = React.useState<QuickFixPlan | null>(null);
  const [saving, setSaving] = React.useState(false);
  const [saved, setSaved] = React.useState(false);
  const [saveError, setSaveError] = React.useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = problem.trim();
    if (trimmed.length < 3) {
      setError("Tell us briefly what is slowing your team down.");
      return;
    }

    setLoading(true);
    setError(null);
    setSaveError(null);
    setSaved(false);
    setPlan(null);

    try {
      const response = await fetch("/api/diagnose", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ problem: trimmed }),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok) {
        setError(
          (data && typeof data.error === "string" && data.error) ||
            "Could not put together a quick fix plan right now. Please try again.",
        );
        return;
      }

      setPlan(data as QuickFixPlan);
    } catch {
      setError("Connection issue. Please try again in a moment.");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveBrief = async () => {
    if (!plan || saving || saved) return;
    setSaving(true);
    setSaveError(null);

    try {
      const response = await fetch("/api/briefs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ref_id: plan.ref_id,
          problem_text: plan.problem_text,
          quick_fix_summary: plan.quick_fix_summary,
          steps: plan.steps,
          notes: "",
        }),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok) {
        setSaveError(
          (data && typeof data.error === "string" && data.error) ||
            "Could not save your brief right now. Please try again.",
        );
        return;
      }

      setSaved(true);
    } catch {
      setSaveError("Connection issue while saving. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <section
      id="diagnose"
      className="mx-auto max-w-4xl scroll-mt-12 px-6 py-20 text-center md:px-10 sm:py-28"
    >
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[rgba(0,240,168,0.28)] bg-[rgba(0,240,168,0.08)] px-3.5 py-1">
        <span
          className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#00F0A8]"
          aria-hidden="true"
        />
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#00F0A8]">
          Live Lab Console · Diagnostic Intake
        </span>
      </div>

      <h2 className="font-display text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-[#F8FAFC] sm:text-5xl">
        What slows your team down?
      </h2>

      <p className="mx-auto mt-4 max-w-2xl text-base leading-[1.65] text-[#94A3B8]">
        Describe any messy workflow, paperwork bottleneck, or manual handoff in plain English. Get an instant 3-step automated system plan.
      </p>

      {/* Live lab console input shell */}
      <form
        onSubmit={handleSubmit}
        className="mx-auto mt-9 max-w-2xl overflow-hidden rounded-2xl border border-[rgba(255,255,255,0.14)] bg-[rgba(14,19,28,0.82)] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)] backdrop-blur-[14px] transition focus-within:border-[#FF5C1A] focus-within:shadow-[0_0_32px_rgba(255,92,26,0.22)]"
      >
        <div className="flex items-center justify-between border-b border-[rgba(255,255,255,0.08)] px-4 py-2.5 text-left">
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#94A3B8]">
            <Terminal className="h-3.5 w-3.5 text-[#00F0A8]" aria-hidden="true" />
            <span>boblabs://diagnose</span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#00F0A8]">
            Ready
          </span>
        </div>

        <div className="flex flex-col gap-3 p-3 sm:flex-row sm:items-center">
          <input
            type="text"
            value={problem}
            onChange={(event) => setProblem(event.target.value)}
            placeholder="e.g. Our team checks supplier invoices against receipts manually every week..."
            aria-label="Describe what slows your team down"
            className="w-full flex-1 rounded-xl bg-transparent px-3 py-3 text-sm text-[#F8FAFC] placeholder:text-[#94A3B8]/70 focus:outline-none sm:text-base"
          />
          <button
            type="submit"
            disabled={loading}
            className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#FF5C1A] px-6 py-3 text-sm font-bold text-[#07090E] shadow-[0_0_24px_rgba(255,92,26,0.35)] transition hover:bg-[#FF7840] disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Analyzing...
              </>
            ) : (
              "Run Diagnostic →"
            )}
          </button>
        </div>
      </form>

      {loading ? (
        <div
          role="status"
          aria-live="polite"
          className="mx-auto mt-6 inline-flex items-center gap-2.5 rounded-full border border-[rgba(255,255,255,0.12)] bg-[rgba(14,19,28,0.78)] px-5 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-[#94A3B8] backdrop-blur-[12px]"
        >
          <Loader2 className="h-4 w-4 animate-spin text-[#00F0A8]" aria-hidden="true" />
          Mapping automated system plan...
        </div>
      ) : null}

      {error ? (
        <p
          role="alert"
          className="mx-auto mt-5 max-w-xl rounded-xl border border-red-500/35 bg-red-950/50 px-4 py-3 text-sm text-red-200"
        >
          {error}
        </p>
      ) : null}

      {plan ? (
        <article className="mx-auto mt-10 max-w-2xl rounded-2xl border border-[rgba(255,255,255,0.14)] bg-[rgba(14,19,28,0.82)] p-6 text-left shadow-2xl backdrop-blur-[14px] sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FF5C1A]">
              System Build Plan
            </p>
            <span className="rounded-md border border-[rgba(0,240,168,0.28)] bg-[rgba(0,240,168,0.08)] px-2.5 py-1 font-mono text-[11px] text-[#00F0A8]">
              Ref #{plan.ref_id}
            </span>
          </div>

          <h3 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em] text-[#F8FAFC]">
            {plan.headline}
          </h3>

          <p className="mt-3 text-sm leading-[1.65] text-[#94A3B8] sm:text-base">
            {plan.quick_fix_summary}
          </p>

          <ol className="mt-6 space-y-3 border-t border-[rgba(255,255,255,0.10)] pt-6">
            {plan.steps.map((step, index) => (
              <li key={index} className="flex items-start gap-3.5">
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[rgba(0,240,168,0.35)] bg-[rgba(0,240,168,0.12)] font-mono text-xs font-semibold text-[#00F0A8]">
                  {index + 1}
                </span>
                <span className="text-sm leading-relaxed text-[#F8FAFC]/95 sm:text-[15px]">
                  {step}
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(255,255,255,0.10)] pt-5">
            <button
              type="button"
              onClick={handleSaveBrief}
              disabled={saving || saved}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#00F0A8] px-5 py-2.5 text-sm font-bold text-[#07090E] transition hover:bg-[#52F7C5] disabled:opacity-75"
            >
              {saved ? (
                <>
                  <BookmarkCheck className="h-4 w-4" aria-hidden="true" />
                  Saved to client_briefs
                </>
              ) : saving ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Saving...
                </>
              ) : (
                "Save this to my brief"
              )}
            </button>

            {saved ? (
              <span className="text-xs text-[#94A3B8]">
                Keep <span className="font-mono text-[#00F0A8]">{plan.ref_id}</span> handy when you reach out.
              </span>
            ) : null}
          </div>

          {saveError ? (
            <p role="alert" className="mt-3 text-sm text-red-300">
              {saveError}
            </p>
          ) : null}
        </article>
      ) : null}
    </section>
  );
}

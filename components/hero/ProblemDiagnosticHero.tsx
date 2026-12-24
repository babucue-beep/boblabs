"use client";

import * as React from "react";
import { BookmarkCheck, Loader2 } from "lucide-react";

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
      className="mx-auto max-w-4xl px-4 pt-16 pb-16 text-center sm:px-6 sm:pt-24 sm:pb-24"
    >
      <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
        What slows your team down?
      </h1>

      <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
        Describe any messy workflow, paperwork bottleneck, or manual handoff in plain English. We will show you a clear, practical way to fix it.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mx-auto mt-9 max-w-2xl rounded-2xl border border-border bg-surface p-2.5 shadow-sm transition focus-within:border-accent sm:p-3"
      >
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <input
            type="text"
            value={problem}
            onChange={(event) => setProblem(event.target.value)}
            placeholder="e.g. Our team spends hours checking supplier invoices against receipts every week..."
            aria-label="Describe what slows your team down"
            className="w-full flex-1 rounded-xl bg-transparent px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none sm:text-base"
          />
          <button
            type="submit"
            disabled={loading}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition hover:bg-accent-hover disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Working...
              </>
            ) : (
              "Show me how we'd fix it →"
            )}
          </button>
        </div>
      </form>

      {loading ? (
        <div
          role="status"
          aria-live="polite"
          className="mx-auto mt-6 inline-flex items-center gap-2.5 rounded-full border border-border bg-surface px-5 py-2.5 text-sm text-muted-foreground shadow-xs"
        >
          <Loader2 className="h-4 w-4 animate-spin text-accent" aria-hidden="true" />
          Looking up practical options...
        </div>
      ) : null}

      {error ? (
        <p
          role="alert"
          className="mx-auto mt-5 max-w-xl rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error}
        </p>
      ) : null}

      {plan ? (
        <article className="mx-auto mt-10 max-w-2xl rounded-2xl border border-border bg-surface p-6 text-left shadow-sm sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-accent">
              Quick Fix Plan
            </p>
            <span className="rounded-md bg-background px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
              Ref #{plan.ref_id}
            </span>
          </div>

          <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-foreground">
            {plan.headline}
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {plan.quick_fix_summary}
          </p>

          <ol className="mt-6 space-y-3 border-t border-border pt-6">
            {plan.steps.map((step, index) => (
              <li key={index} className="flex items-start gap-3.5">
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-subtle font-mono text-xs font-semibold text-accent">
                  {index + 1}
                </span>
                <span className="text-sm leading-relaxed text-foreground sm:text-[15px]">
                  {step}
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
            <button
              type="button"
              onClick={handleSaveBrief}
              disabled={saving || saved}
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition hover:bg-accent-hover disabled:opacity-75"
            >
              {saved ? (
                <>
                  <BookmarkCheck className="h-4 w-4" aria-hidden="true" />
                  Saved to your brief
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
              <span className="text-xs text-muted-foreground">
                Keep <span className="font-mono text-foreground">{plan.ref_id}</span> handy when you reach out.
              </span>
            ) : null}
          </div>

          {saveError ? (
            <p role="alert" className="mt-3 text-sm text-red-600">
              {saveError}
            </p>
          ) : null}
        </article>
      ) : null}
    </section>
  );
}

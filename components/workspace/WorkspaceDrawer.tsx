"use client";

import * as React from "react";
import {
  Check,
  Copy,
  Download,
  Lock,
  LogOut,
  RefreshCw,
  Save,
  X,
} from "lucide-react";

const STATUS_OPTIONS = [
  "New Inquiry",
  "Scoping",
  "Prototype",
  "Live",
] as const;

export interface ClientBrief {
  id: string | number;
  ref_id: string;
  problem_text: string;
  quick_fix_summary: string;
  steps?: string[] | null;
  status?: string | null;
  notes?: string | null;
  created_at?: string;
}

interface WorkspaceDrawerProps {
  open: boolean;
  onClose: () => void;
}

function formatBriefAsText(brief: ClientBrief): string {
  const lines = [
    `BobLabs Brief — ${brief.ref_id}`,
    `Status: ${brief.status || "New Inquiry"}`,
    brief.created_at
      ? `Created: ${new Date(brief.created_at).toLocaleString()}`
      : "",
    "",
    "Problem:",
    brief.problem_text,
    "",
    "Quick Fix Summary:",
    brief.quick_fix_summary,
  ];

  if (Array.isArray(brief.steps) && brief.steps.length > 0) {
    lines.push("", "Steps:");
    brief.steps.forEach((step, idx) => {
      lines.push(`${idx + 1}. ${step}`);
    });
  }

  if (brief.notes) {
    lines.push("", "Notes:", brief.notes);
  }

  return lines.filter((line) => line !== "").join("\n");
}

function triggerDownload(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

export function WorkspaceDrawer({ open, onClose }: WorkspaceDrawerProps) {
  const [controlKey, setControlKey] = React.useState("");
  const [activeKey, setActiveKey] = React.useState<string | null>(null);
  const [briefs, setBriefs] = React.useState<ClientBrief[]>([]);
  const [drafts, setDrafts] = React.useState<
    Record<string, { status: string; notes: string }>
  >({});
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [savingId, setSavingId] = React.useState<string | null>(null);
  const [savedId, setSavedId] = React.useState<string | null>(null);
  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const hydrateDrafts = (rows: ClientBrief[]) => {
    const next: Record<string, { status: string; notes: string }> = {};
    rows.forEach((row) => {
      next[String(row.id)] = {
        status: row.status || "New Inquiry",
        notes: row.notes || "",
      };
    });
    setDrafts(next);
  };

  const fetchBriefs = async (keyToUse: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/briefs", {
        method: "GET",
        headers: { "x-control-key": keyToUse },
        cache: "no-store",
      });

      const payload = await response.json().catch(() => null);
      if (!response.ok) {
        setError(
          (payload && typeof payload.error === "string" && payload.error) ||
            "Could not unlock workspace. Check your control key.",
        );
        if (response.status === 401) {
          setActiveKey(null);
        }
        return;
      }

      const rows = Array.isArray(payload) ? (payload as ClientBrief[]) : [];
      setBriefs(rows);
      hydrateDrafts(rows);
      setActiveKey(keyToUse);
    } catch {
      setError("Network error while loading briefs.");
    } finally {
      setLoading(false);
    }
  };

  const handleUnlock = async (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = controlKey.trim();
    if (!trimmed) {
      setError("Enter your workspace key to continue.");
      return;
    }
    await fetchBriefs(trimmed);
  };

  const handleLock = () => {
    setActiveKey(null);
    setControlKey("");
    setBriefs([]);
    setDrafts({});
    setError(null);
  };

  const updateDraft = (
    id: string | number,
    patch: Partial<{ status: string; notes: string }>,
  ) => {
    const key = String(id);
    setDrafts((prev) => ({
      ...prev,
      [key]: {
        status: prev[key]?.status ?? "New Inquiry",
        notes: prev[key]?.notes ?? "",
        ...patch,
      },
    }));
  };

  const handleSave = async (brief: ClientBrief) => {
    if (!activeKey) return;
    const key = String(brief.id);
    const draft = drafts[key] ?? {
      status: brief.status || "New Inquiry",
      notes: brief.notes || "",
    };

    setSavingId(key);
    setError(null);
    try {
      const response = await fetch("/api/briefs", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "x-control-key": activeKey,
        },
        body: JSON.stringify({
          id: brief.id,
          status: draft.status,
          notes: draft.notes,
        }),
      });

      const updated = await response.json().catch(() => null);
      if (!response.ok) {
        setError(
          (updated && typeof updated.error === "string" && updated.error) ||
            "Could not save changes.",
        );
        return;
      }

      setBriefs((prev) =>
        prev.map((row) =>
          String(row.id) === key ? { ...row, ...(updated as ClientBrief) } : row,
        ),
      );
      setSavedId(key);
      window.setTimeout(() => {
        setSavedId((current) => (current === key ? null : current));
      }, 2000);
    } catch {
      setError("Network error while saving brief.");
    } finally {
      setSavingId(null);
    }
  };

  const handleCopy = async (brief: ClientBrief) => {
    const key = String(brief.id);
    const draft = drafts[key];
    const text = formatBriefAsText({
      ...brief,
      status: draft?.status ?? brief.status,
      notes: draft?.notes ?? brief.notes,
    });
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(key);
      window.setTimeout(() => {
        setCopiedId((current) => (current === key ? null : current));
      }, 2000);
    } catch {
      setError("Clipboard permission denied. Use download instead.");
    }
  };

  const handleDownloadJson = (brief: ClientBrief) => {
    const draft = drafts[String(brief.id)];
    const payload = {
      ...brief,
      status: draft?.status ?? brief.status ?? "New Inquiry",
      notes: draft?.notes ?? brief.notes ?? "",
    };
    triggerDownload(
      `${brief.ref_id || "brief"}.json`,
      JSON.stringify(payload, null, 2),
      "application/json",
    );
  };

  const handleDownloadTxt = (brief: ClientBrief) => {
    const draft = drafts[String(brief.id)];
    const text = formatBriefAsText({
      ...brief,
      status: draft?.status ?? brief.status,
      notes: draft?.notes ?? brief.notes,
    });
    triggerDownload(
      `${brief.ref_id || "brief"}.txt`,
      text,
      "text/plain;charset=utf-8",
    );
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="BobLabs Workspace"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close workspace drawer"
        onClick={onClose}
        className="fixed inset-0 bg-foreground/30 backdrop-blur-[2px] transition-opacity"
      />

      {/* Drawer panel */}
      <aside className="relative z-10 flex h-full w-full max-w-xl flex-col border-l border-border bg-surface shadow-2xl">
        <div className="flex items-center justify-between border-b border-border px-6 py-5">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              Private Workspace
            </p>
            <h2 className="mt-0.5 font-display text-xl font-bold tracking-tight text-foreground">
              Saved Briefs
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {activeKey ? (
              <>
                <button
                  type="button"
                  onClick={() => fetchBriefs(activeKey)}
                  disabled={loading}
                  title="Refresh briefs"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition hover:border-accent hover:text-foreground disabled:opacity-50"
                >
                  <RefreshCw
                    className={`h-4 w-4 ${loading ? "animate-spin" : ""}`}
                    aria-hidden="true"
                  />
                </button>
                <button
                  type="button"
                  onClick={handleLock}
                  title="Lock workspace"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-background px-3 text-xs font-medium text-muted-foreground transition hover:border-accent hover:text-foreground"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  Lock
                </button>
              </>
            ) : null}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close drawer"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background text-foreground transition hover:border-accent"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {error ? (
            <div
              role="alert"
              className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {error}
            </div>
          ) : null}

          {!activeKey ? (
            <form onSubmit={handleUnlock} className="space-y-5 pt-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-subtle text-accent">
                <Lock className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-foreground">
                  Unlock saved client briefs
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  Enter your workspace passcode to review inquiries, update status, edit notes, and export summaries.
                </p>
              </div>
              <div>
                <label
                  htmlFor="workspace-control-key"
                  className="block font-mono text-[11px] uppercase tracking-wider text-muted-foreground"
                >
                  Control Key
                </label>
                <input
                  id="workspace-control-key"
                  type="password"
                  value={controlKey}
                  onChange={(event) => setControlKey(event.target.value)}
                  placeholder="Enter BOBLABS_CONTROL_KEY"
                  autoComplete="current-password"
                  className="mt-2 w-full rounded-xl border border-border-strong bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground transition hover:bg-accent-hover disabled:opacity-60"
              >
                {loading ? "Unlocking..." : "Unlock Workspace"}
              </button>
            </form>
          ) : briefs.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border-strong bg-background px-6 py-12 text-center">
              <p className="font-display text-base font-semibold text-foreground">
                No briefs saved yet
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                When someone saves a Quick Fix Plan from the homepage, it will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {briefs.map((brief) => {
                const key = String(brief.id);
                const draft = drafts[key] ?? {
                  status: brief.status || "New Inquiry",
                  notes: brief.notes || "",
                };
                const isSaving = savingId === key;
                const isSaved = savedId === key;
                const isCopied = copiedId === key;

                return (
                  <article
                    key={key}
                    className="rounded-2xl border border-border bg-background p-5 shadow-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-md bg-accent-subtle px-2.5 py-1 font-mono text-[11px] font-medium text-accent">
                        Ref #{brief.ref_id}
                      </span>
                      {brief.created_at ? (
                        <span className="font-mono text-[11px] text-muted-foreground">
                          {new Date(brief.created_at).toLocaleDateString()}
                        </span>
                      ) : null}
                    </div>

                    <div className="mt-4 space-y-3">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                          Problem
                        </p>
                        <p className="mt-1 text-sm font-medium leading-relaxed text-foreground">
                          {brief.problem_text}
                        </p>
                      </div>

                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                          Summary
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                          {brief.quick_fix_summary}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 grid grid-cols-1 gap-3 border-t border-border pt-4">
                      <div>
                        <label
                          htmlFor={`status-${key}`}
                          className="block font-mono text-[10px] uppercase tracking-wider text-muted-foreground"
                        >
                          Status
                        </label>
                        <select
                          id={`status-${key}`}
                          value={draft.status}
                          onChange={(event) =>
                            updateDraft(brief.id, { status: event.target.value })
                          }
                          className="mt-1.5 w-full rounded-lg border border-border-strong bg-surface px-3 py-2 text-sm text-foreground focus:border-accent focus:outline-none"
                        >
                          {STATUS_OPTIONS.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor={`notes-${key}`}
                          className="block font-mono text-[10px] uppercase tracking-wider text-muted-foreground"
                        >
                          Notes
                        </label>
                        <textarea
                          id={`notes-${key}`}
                          rows={3}
                          value={draft.notes}
                          onChange={(event) =>
                            updateDraft(brief.id, { notes: event.target.value })
                          }
                          placeholder="Add follow-up context or next steps..."
                          className="mt-1.5 w-full resize-y rounded-lg border border-border-strong bg-surface px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleSave(brief)}
                        disabled={isSaving}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-xs font-semibold text-accent-foreground transition hover:bg-accent-hover disabled:opacity-60"
                      >
                        {isSaved ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            Saved
                          </>
                        ) : (
                          <>
                            <Save className="h-3.5 w-3.5" aria-hidden="true" />
                            {isSaving ? "Saving..." : "Save"}
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleCopy(brief)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-3 py-2 text-xs font-medium text-foreground transition hover:border-accent"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            Copy Summary
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDownloadJson(brief)}
                        className="inline-flex items-center gap-1 rounded-lg border border-border-strong bg-surface px-3 py-2 font-mono text-[11px] font-medium text-foreground transition hover:border-accent"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        .json
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDownloadTxt(brief)}
                        className="inline-flex items-center gap-1 rounded-lg border border-border-strong bg-surface px-3 py-2 font-mono text-[11px] font-medium text-foreground transition hover:border-accent"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        .txt
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}

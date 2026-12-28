"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeft,
  CalendarClock,
  Check,
  Copy,
  FileSearch,
  FileText,
  Scale,
  ShieldCheck,
} from "lucide-react";

interface SampleNotice {
  id: string;
  label: string;
  tag: string;
  text: string;
}

const SAMPLE_NOTICES: SampleNotice[] = [
  {
    id: "consumer-show-cause",
    label: "Consumer Show Cause Notice",
    tag: "IN-CPA-2019",
    text: "Show cause notice issued for deficiency in service. Matter adjourned to 15/01/2027 (next vaidha). File counter affidavit with vakalatnama to avoid ex parte order.",
  },
  {
    id: "civil-summons",
    label: "Civil Court Summons & Adjournment",
    tag: "CPC",
    text: "Official summons served on respondent. Hearing adjourned to 28/02/2027. File written statement and sworn affidavit before the next hearing date.",
  },
  {
    id: "stay-order",
    label: "Interim Stay & Caveat Notice",
    tag: "Urgent",
    text: "Caveat petition filed under Section 148A. Interlocutory application seeking interim stay order listed on 10/01/2027. Bring prior notice copies and vakalatnama.",
  },
];

type NavTabId = "reader" | "samples" | "checklist" | "export";

const NAV_TABS: Array<{
  id: NavTabId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: "reader", label: "Notice Reader", icon: FileSearch },
  { id: "samples", label: "Sample Notices", icon: FileText },
  { id: "checklist", label: "Next-Date Checklist", icon: CalendarClock },
  { id: "export", label: "Review-Gated Export", icon: ShieldCheck },
];

export function ClearChamberShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isFirm = pathname?.startsWith("/clearchamber/firm");
  const [activeTab, setActiveTab] = React.useState<NavTabId>("reader");
  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  const handleTabClick = (tabId: NavTabId) => {
    setActiveTab(tabId);
    if (tabId === "reader") {
      const el = document.getElementById("clearchamber-input");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        el.focus({ preventScroll: true });
      }
      return;
    }
    if (tabId === "samples") {
      document
        .getElementById("clearchamber-samples-panel")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    if (tabId === "checklist") {
      const headings = Array.from(
        document.querySelectorAll(".clearchamber-workspace-host section p"),
      );
      const target = headings.find((node) =>
        node.textContent?.toLowerCase().includes("next date"),
      );
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
      } else {
        document
          .getElementById("clearchamber-input")
          ?.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }
    if (tabId === "export") {
      const headings = Array.from(
        document.querySelectorAll(".clearchamber-workspace-host section p"),
      );
      const target = headings.find((node) =>
        node.textContent?.toLowerCase().includes("export gate"),
      );
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
      } else {
        document
          .getElementById("clearchamber-input")
          ?.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  };

  const handleCopySample = async (sample: SampleNotice) => {
    try {
      await navigator.clipboard.writeText(sample.text);
      setCopiedId(sample.id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F6F9] text-[#0F172A]">
      {/* Standalone ClearChamber App Bar */}
      <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Logo Mark */}
          <Link
            href="/clearchamber"
            className="flex shrink-0 items-center gap-3 focus:outline-none"
            aria-label="ClearChamber home"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0F172A] font-mono text-sm font-bold tracking-tight text-white shadow-sm">
              CC
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-[15px] font-bold tracking-tight text-[#0F172A]">
                ClearChamber
              </span>
              <span className="mt-0.5 text-[10px] font-medium uppercase tracking-widest text-[#64748B]">
                Legal Notice Prep
              </span>
            </span>
          </Link>

          {/* Mode Switcher */}
          <nav
            aria-label="Workspace mode"
            className="hidden items-center rounded-lg border border-[#E2E8F0] bg-[#F1F5F9] p-1 sm:flex"
          >
            <Link
              href="/clearchamber"
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-all ${
                !isFirm
                  ? "bg-[#0F172A] text-white shadow-sm"
                  : "text-[#475569] hover:text-[#0F172A]"
              }`}
            >
              Citizen Notice Prep
            </Link>
            <Link
              href="/clearchamber/firm"
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-all ${
                isFirm
                  ? "bg-[#0F172A] text-white shadow-sm"
                  : "text-[#475569] hover:text-[#0F172A]"
              }`}
            >
              Firm Mode
            </Link>
          </nav>

          {/* Back Link */}
          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-[#64748B] transition-colors hover:bg-[#F1F5F9] hover:text-[#0F172A]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to BobLabs</span>
          </Link>
        </div>

        {/* Mobile Mode Switcher */}
        <div className="border-t border-[#F1F5F9] bg-white px-4 py-2 sm:hidden">
          <div className="grid grid-cols-2 gap-1 rounded-lg border border-[#E2E8F0] bg-[#F1F5F9] p-1">
            <Link
              href="/clearchamber"
              className={`rounded-md px-2 py-1.5 text-center text-xs font-semibold transition-all ${
                !isFirm
                  ? "bg-[#0F172A] text-white shadow-sm"
                  : "text-[#475569]"
              }`}
            >
              Citizen Notice Prep
            </Link>
            <Link
              href="/clearchamber/firm"
              className={`rounded-md px-2 py-1.5 text-center text-xs font-semibold transition-all ${
                isFirm
                  ? "bg-[#0F172A] text-white shadow-sm"
                  : "text-[#475569]"
              }`}
            >
              Firm Mode
            </Link>
          </div>
        </div>

        {/* Compact Top Menu Tabs */}
        <div className="border-t border-[#E2E8F0] bg-[#F8FAFC]">
          <div className="mx-auto flex max-w-6xl items-center gap-1 overflow-x-auto px-4 sm:px-6 lg:px-8">
            {NAV_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTabClick(tab.id)}
                  className={`inline-flex shrink-0 items-center gap-2 border-b-2 px-3.5 py-2.5 text-xs font-semibold transition-colors ${
                    isActive
                      ? "border-[#0F172A] text-[#0F172A]"
                      : "border-transparent text-[#64748B] hover:border-[#CBD5E1] hover:text-[#0F172A]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Elevated Workspace Canvas */}
      <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {/* Non-intrusive Legal Prep Notice Bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#CBD5E1]/80 bg-white px-4 py-3 text-xs text-[#475569] shadow-sm">
          <div className="flex items-center gap-2.5">
            <Scale className="h-4 w-4 shrink-0 text-[#0F172A]" aria-hidden="true" />
            <span>
              <strong className="font-semibold text-[#0F172A]">
                {isFirm ? "Firm Mode" : "Citizen Notice Prep"}
              </strong>{" "}
              · Zero-token local jargon detection runs first in your browser.
            </span>
          </div>
          <span className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[#475569]">
            Not Legal Advice
          </span>
        </div>

        {/* Elevated White Workspace Card */}
        <div className="clearchamber-workspace-host overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04),0_8px_24px_rgba(15,23,42,0.04)]">
          {children}
        </div>

        {/* Sample Notices Panel */}
        <section
          id="clearchamber-samples-panel"
          className="mt-8 scroll-mt-32 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-7"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#64748B]">
                Quick-Start Library
              </p>
              <h2 className="mt-1 text-base font-bold tracking-tight text-[#0F172A]">
                Sample Notices to Test
              </h2>
            </div>
            <p className="text-xs text-[#64748B]">
              Copy any sample below and paste it into the Notice Reader above.
            </p>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            {SAMPLE_NOTICES.map((sample) => {
              const isCopied = copiedId === sample.id;
              return (
                <div
                  key={sample.id}
                  className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 transition-colors hover:border-[#CBD5E1]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#0F172A]">
                        {sample.label}
                      </span>
                      <span className="shrink-0 rounded border border-[#CBD5E1] bg-white px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#475569]">
                        {sample.tag}
                      </span>
                    </div>
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#475569]">
                      {sample.text}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopySample(sample)}
                    className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-semibold text-[#0F172A] transition hover:border-[#0F172A] hover:bg-[#0F172A] hover:text-white"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy Sample
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Clear, Non-Intrusive Legal Disclaimer Footer */}
      <footer className="mt-auto border-t border-[#E2E8F0] bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-xs text-[#64748B] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="max-w-3xl leading-relaxed">
            <span className="font-semibold text-[#0F172A]">Legal Disclaimer:</span>{" "}
            ClearChamber provides plain-English notice preparation and workflow
            assistance only—not legal advice. Outputs should be reviewed by a
            qualified advocate before court filing.
          </div>
          <div className="shrink-0 font-mono text-[11px] text-[#64748B]">
            CC · ClearChamber
          </div>
        </div>
      </footer>
    </div>
  );
}

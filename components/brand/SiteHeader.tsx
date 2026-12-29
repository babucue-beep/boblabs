"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { WorkspaceDrawer } from "@/components/workspace/WorkspaceDrawer";

const DRAWER_LINKS = [
  { label: "Shipped Systems", href: "/#systems" },
  { label: "Start a Brief", href: "/#diagnose" },
  { label: "Why Bob", href: "/why-bob" },
  { label: "ClearChamber", href: "/clearchamber" },
  { label: "The Attic", href: "/attic" },
  { label: "Updates", href: "/updates" },
  { label: "Pitch", href: "/pitch" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [workspaceOpen, setWorkspaceOpen] = React.useState(false);

  React.useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  React.useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  if (pathname?.startsWith("/clearchamber")) {
    return null;
  }

  return (
    <>
      {/* Non-fixed floating top row — zero persistent bar while scrolling */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-40 flex items-start justify-between px-6 pt-6 md:px-10">
        {/* Bold flagship wordmark */}
        <Link
          href="/"
          aria-label={siteConfig.brand.name}
          onClick={() => setMenuOpen(false)}
          className="pointer-events-auto group inline-flex flex-col items-start focus:outline-none"
        >
          <span className="inline-flex items-center gap-2.5 leading-none">
            <span className="font-display text-2xl font-bold tracking-[-0.04em] sm:text-3xl md:text-[2.1rem]">
              <span className="text-[#F8F1EA]">BOB</span>
              <span className="text-[#E87A3E]">LABS</span>
            </span>
            <span
              className="h-2 w-2 rounded-full bg-[#2DD4A0] shadow-[0_0_10px_rgba(45,212,160,0.65)] transition-transform group-hover:scale-110"
              aria-hidden="true"
            />
          </span>
          <span className="mt-1 hidden font-mono text-[10px] uppercase tracking-[0.18em] text-[#B89EA5] md:block">
            APPLIED AI STUDIO
          </span>
        </Link>

        {/* Minimal floating top-right ≡ MENU pill */}
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-expanded={menuOpen}
          aria-controls="boblabs-nav-drawer"
          aria-label="Open navigation menu"
          className="pointer-events-auto inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-[rgba(255,224,194,0.12)] bg-[rgba(38,13,20,0.55)] px-4 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#F8F1EA] backdrop-blur-[12px] transition-colors hover:border-[#E87A3E]/60 hover:text-[#E87A3E]"
        >
          <Menu className="h-3.5 w-3.5 text-[#E87A3E]" aria-hidden="true" />
          <span>MENU</span>
        </button>
      </div>

      {/* Animated glassmorphic right-side navigation drawer */}
      <AnimatePresence>
        {menuOpen ? (
          <div className="fixed inset-0 z-50">
            <motion.button
              type="button"
              aria-label="Close navigation menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-[#120609]/70 backdrop-blur-sm"
            />

            <motion.aside
              id="boblabs-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="BobLabs Navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 right-0 flex w-full max-w-sm flex-col justify-between border-l border-[rgba(255,224,194,0.10)] bg-[#1A080D]/92 p-7 text-[#F8F1EA] shadow-2xl backdrop-blur-[18px] sm:p-9"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[rgba(255,224,194,0.10)] pb-5">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E87A3E]">
                    BobLabs · Studio Index
                  </span>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close menu"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(255,224,194,0.12)] text-[#F8F1EA] transition-colors hover:border-[#E87A3E] hover:text-[#E87A3E]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col" aria-label="Primary">
                  {DRAWER_LINKS.map((item, idx) => {
                    const isActive =
                      !item.href.startsWith("/#") && pathname?.startsWith(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className={`group flex items-center justify-between border-b border-[rgba(255,224,194,0.08)] py-4 transition-colors ${
                          isActive
                            ? "text-[#E87A3E]"
                            : "text-[#F8F1EA] hover:text-[#E87A3E]"
                        }`}
                      >
                        <span className="flex items-baseline gap-3">
                          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#B89EA5]">
                            0{idx + 1}
                          </span>
                          <span className="font-display text-xl font-semibold tracking-[-0.02em]">
                            {item.label}
                          </span>
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 text-[#B89EA5] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#E87A3E]"
                          aria-hidden="true"
                        />
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="space-y-4 border-t border-[rgba(255,224,194,0.10)] pt-5">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    setWorkspaceOpen(true);
                  }}
                  className="w-full rounded-full border border-[rgba(255,224,194,0.14)] bg-[rgba(38,13,20,0.65)] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F8F1EA] transition-colors hover:border-[#E87A3E]/60 hover:text-[#E87A3E]"
                >
                  Open Quick Workspace
                </button>
                <p className="font-mono text-[11px] tracking-wide text-[#B89EA5]">
                  Chennai, India · IST–GST Overlap
                </p>
              </div>
            </motion.aside>
          </div>
        ) : null}
      </AnimatePresence>

      <WorkspaceDrawer
        open={workspaceOpen}
        onClose={() => setWorkspaceOpen(false)}
      />
    </>
  );
}

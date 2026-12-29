"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { useLocale } from "@/components/providers/LocaleContext";
import { WorkspaceDrawer } from "@/components/workspace/WorkspaceDrawer";

const DRAWER_LINKS = [
  { label: "Shipped Systems", labelTa: "வெளியிட்ட அமைப்புகள்", href: "/#systems" },
  { label: "Start a Brief", labelTa: "திட்ட சுருக்கம் தொடங்க", href: "/#diagnose" },
  { label: "Why Bob", labelTa: "ஏன் பாப்?", href: "/why-bob" },
  { label: "ClearChamber", labelTa: "ClearChamber", href: "/clearchamber" },
  { label: "The Attic", labelTa: "குறிப்புகள்", href: "/attic" },
  { label: "Updates", labelTa: "புதுப்பிப்புகள்", href: "/updates" },
  { label: "Pitch", labelTa: "தொடர்புக்கு", href: "/pitch" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const { locale, toggleLocale } = useLocale();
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
      {/* Minimal floating top-left wordmark — NO fixed full-width header bar */}
      <Link
        href="/"
        aria-label={siteConfig.brand.name}
        onClick={() => setMenuOpen(false)}
        className="fixed left-5 top-5 z-40 inline-flex items-center gap-2 rounded-full border border-[rgba(255,224,194,0.10)] bg-[rgba(38,13,20,0.55)] px-3.5 py-2 backdrop-blur-[12px] transition-colors hover:border-[rgba(232,122,62,0.5)] sm:left-7 sm:top-6"
      >
        <span
          className="h-2 w-2 rounded-full bg-[#2DD4A0] shadow-[0_0_10px_rgba(45,212,160,0.65)]"
          aria-hidden="true"
        />
        <span className="font-display text-sm font-semibold tracking-[-0.02em] text-[#F8F1EA]">
          BobLabs
        </span>
      </Link>

      {/* Minimal floating top-right [EN / தமிழ்] toggle + ≡ MENU pill */}
      <div className="fixed right-5 top-5 z-40 flex items-center gap-2 sm:right-7 sm:top-6">
        <button
          type="button"
          onClick={toggleLocale}
          aria-label="Toggle language between English and Tamil"
          className="inline-flex h-9 items-center rounded-full border border-[rgba(255,224,194,0.10)] bg-[rgba(38,13,20,0.55)] px-3 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#B89EA5] backdrop-blur-[12px] transition-colors hover:border-[rgba(232,122,62,0.5)] hover:text-[#F8F1EA]"
        >
          <span className={locale === "en" ? "text-[#F8F1EA]" : "text-[#B89EA5]"}>
            EN
          </span>
          <span className="mx-1.5 text-[rgba(255,224,194,0.28)]">/</span>
          <span className={locale === "ta" ? "text-[#E87A3E]" : "text-[#B89EA5]"}>
            தமிழ்
          </span>
        </button>

        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-expanded={menuOpen}
          aria-controls="boblabs-nav-drawer"
          aria-label="Open navigation menu"
          className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-full border border-[rgba(255,224,194,0.10)] bg-[rgba(38,13,20,0.55)] px-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#F8F1EA] backdrop-blur-[12px] transition-colors hover:border-[#E87A3E]/60 hover:text-[#E87A3E]"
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
                            {locale === "ta" ? item.labelTa : item.label}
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
                  {locale === "ta" ? "விரைவு பணித்தளம் திற" : "Open Quick Workspace"}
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

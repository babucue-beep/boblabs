"use client";

import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site.config";

export function SiteFooter() {
  const pathname = usePathname();

  if (pathname?.startsWith("/clearchamber")) {
    return null;
  }

  const year = new Date().getFullYear() || 2026;
  const version = (process.env.NEXT_PUBLIC_APP_VERSION || "0.1.0").replace(
    /^v/i,
    "",
  );
  const sha = process.env.NEXT_PUBLIC_BUILD_SHA || "local";

  return (
    <footer className="border-t border-[rgba(255,255,255,0.12)] bg-[#07090E]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 text-center sm:flex-row md:px-10 sm:text-left">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#94A3B8]">
          © {year} Bob-Labs · v{version} ({sha})
        </p>

        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-[#94A3B8]">
          {siteConfig.socials.map((social) => (
            <a
              key={social.key}
              href={social.href}
              target={social.href.startsWith("http") ? "_blank" : undefined}
              rel={social.href.startsWith("http") ? "noreferrer" : undefined}
              className="inline-flex min-h-[40px] items-center px-1 transition-colors hover:text-[#00F0A8]"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

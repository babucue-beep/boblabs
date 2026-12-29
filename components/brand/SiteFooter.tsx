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
    <footer className="border-t border-[rgba(255,224,194,0.10)] bg-[#120609]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-10 text-center sm:flex-row sm:px-8 sm:text-left">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#B89EA5]">
          © {year} Bob-Labs · v{version} ({sha})
        </p>

        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-[#B89EA5]">
          {siteConfig.socials.map((social) => (
            <a
              key={social.key}
              href={social.href}
              target={social.href.startsWith("http") ? "_blank" : undefined}
              rel={social.href.startsWith("http") ? "noreferrer" : undefined}
              className="transition-colors hover:text-[#F8F1EA]"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

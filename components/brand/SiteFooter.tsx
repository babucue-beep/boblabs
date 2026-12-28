"use client";

import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site.config";

export function SiteFooter() {
  const pathname = usePathname();

  if (pathname?.startsWith("/clearchamber")) {
    return null;
  }

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-10 text-sm text-muted-foreground sm:flex-row sm:items-center sm:px-6">
        <div>
          <span className="font-medium text-foreground">{siteConfig.brand.name}</span>{" "}
          — {siteConfig.owner.displayName} ({siteConfig.owner.legalName})
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {siteConfig.socials.map((social) => (
            <a
              key={social.key}
              href={social.href}
              target={social.href.startsWith("http") ? "_blank" : undefined}
              rel={social.href.startsWith("http") ? "noreferrer" : undefined}
              className="py-1 transition-colors hover:text-foreground"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

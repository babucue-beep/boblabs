"use client";

import Link from "next/link";
import { siteConfig } from "@/config/site.config";
import { LogoVariants } from "@/components/brand/LogoVariants";
import { useBrand } from "@/components/providers/BrandContext";

export function SiteHeader() {
  const { logoVariant } = useBrand();

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="shrink-0" aria-label={siteConfig.brand.name}>
          <LogoVariants variant={logoVariant} size="md" />
        </Link>
        <nav className="flex items-center gap-1 sm:gap-2" aria-label="Primary">
          {siteConfig.navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

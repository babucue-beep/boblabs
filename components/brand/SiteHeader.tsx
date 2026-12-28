"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { LogoVariants } from "@/components/brand/LogoVariants";
import { useBrand } from "@/components/providers/BrandContext";
import { WorkspaceDrawer } from "@/components/workspace/WorkspaceDrawer";

export function SiteHeader() {
  const { logoVariant } = useBrand();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [workspaceOpen, setWorkspaceOpen] = React.useState(false);

  // Close mobile menu on route change
  React.useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  if (pathname?.startsWith("/clearchamber")) {
    return null;
  }

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border/80 bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link
            href="/"
            className="shrink-0"
            aria-label={siteConfig.brand.name}
            onClick={() => setMenuOpen(false)}
          >
            <LogoVariants variant={logoVariant} size="md" />
          </Link>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-2 md:flex">
            <nav className="flex items-center gap-1 lg:gap-2" aria-label="Primary">
              {siteConfig.navigation.map((item) => {
                const isActive =
                  !item.href.startsWith("/#") && pathname?.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-muted text-foreground"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <span className="mx-1 h-4 w-px bg-border" aria-hidden="true" />

            <button
              type="button"
              onClick={() => setWorkspaceOpen(true)}
              className="whitespace-nowrap rounded-lg border border-border-strong bg-surface px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-accent hover:text-foreground"
            >
              Workspace
            </button>
          </div>

          {/* Mobile actions */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={() => setWorkspaceOpen(true)}
              className="inline-flex h-9 items-center rounded-lg border border-border-strong bg-surface px-3 text-xs font-medium text-muted-foreground transition-colors hover:border-accent hover:text-foreground"
            >
              Workspace
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-foreground transition-colors hover:border-accent"
            >
              {menuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile dropdown navigation */}
        {menuOpen ? (
          <nav
            id="mobile-nav"
            aria-label="Mobile"
            className="border-t border-border bg-surface px-4 py-3 shadow-xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {siteConfig.navigation.map((item) => {
                const isActive =
                  !item.href.startsWith("/#") && pathname?.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`flex min-h-11 items-center rounded-lg px-3.5 py-2.5 text-base font-medium transition-colors ${
                      isActive
                        ? "bg-accent-subtle text-accent"
                        : "text-foreground hover:bg-muted"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </nav>
        ) : null}
      </header>

      <WorkspaceDrawer
        open={workspaceOpen}
        onClose={() => setWorkspaceOpen(false)}
      />
    </>
  );
}

import type { Metadata } from "next";
import { extraFontStylesheets, fontVariables } from "@/config/fonts.config";
import { siteConfig } from "@/config/site.config";
import { themesConfig, themeToCssVars } from "@/config/themes.config";
import { SiteHeader } from "@/components/brand/SiteHeader";
import { MotionProvider } from "@/components/motion/motion-provider";
import { BrandProvider } from "@/components/providers/BrandContext";
import "./globals.css";

function getMetadataBase(): URL {
  try {
    return new URL(siteConfig.url);
  } catch {
    return new URL("https://boblabs.vercel.app");
  }
}

export const metadata: Metadata = {
  title: {
    default: siteConfig.seo.defaultTitle,
    template: siteConfig.seo.titleTemplate,
  },
  description: siteConfig.brand.description,
  metadataBase: getMetadataBase(),
  openGraph: {
    type: siteConfig.seo.openGraphType,
    locale: siteConfig.seo.locale,
    siteName: siteConfig.brand.name,
    title: siteConfig.seo.defaultTitle,
    description: siteConfig.brand.description,
    url: siteConfig.url,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.defaultTitle,
    description: siteConfig.brand.description,
  },
};

const themeInitScript = `
(function () {
  try {
    var fallback = ${JSON.stringify(siteConfig.brand.activeTheme)};
    var valid = ${JSON.stringify(Object.keys(themesConfig.themes))};
    var raw = window.localStorage.getItem("boblabs-preview-config");
    var active = fallback;
    if (raw) {
      var parsed = JSON.parse(raw);
      if (parsed && parsed.previewMode && valid.indexOf(parsed.activeTheme) !== -1) {
        active = parsed.activeTheme;
      }
    }
    document.documentElement.setAttribute("data-theme", active);
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const activeTheme = themesConfig.themes[siteConfig.brand.activeTheme];
  const cssVars = themeToCssVars(activeTheme) as React.CSSProperties;

  return (
    <html
      lang="en"
      data-theme={activeTheme.id}
      style={cssVars}
      className={fontVariables}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        {extraFontStylesheets.map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
      </head>
      <body className="min-h-screen overflow-x-hidden bg-background text-foreground antialiased">
        <MotionProvider>
          <BrandProvider>
            <div className="flex min-h-screen flex-col">
              <SiteHeader />

              <main className="flex-1">{children}</main>

              <footer className="border-t border-border bg-surface/50">
                <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:px-6">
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
            </div>
          </BrandProvider>
        </MotionProvider>
      </body>
    </html>
  );
}

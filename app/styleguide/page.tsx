import type { Metadata } from "next";
import { LogoVariants } from "@/components/brand/LogoVariants";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { siteConfig } from "@/config/site.config";
import { LOGO_VARIANTS, themeList } from "@/config/themes.config";
import { toneList, tonesConfig } from "@/config/tones.config";

export const metadata: Metadata = {
  title: "Design System",
  description: `4 themes, 4 SVG logo variants, and 3 voice presets for ${siteConfig.brand.name}.`,
};

export default function StyleguidePage() {
  return (
    <div className="mx-auto max-w-6xl space-y-14 px-4 py-12 sm:px-6 sm:py-16">
      <Reveal>
        <div className="flex flex-col gap-4 border-b border-border pb-8">
          <Badge variant="accent" className="w-fit">
            02-design-system · 03-content-engine
          </Badge>
          <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-5xl">
            {siteConfig.brand.name} Config Studio
          </h1>
          <p className="max-w-2xl text-muted-foreground">
            Read-only showcase of the 4 CSS-variable themes, Google Font pairings, SVG logos, and
            voice presets. Zero colors, fonts, or copy strings are hardcoded inside UI components.
          </p>
        </div>
      </Reveal>

      <section className="space-y-4">
        <h2 className="font-display text-2xl font-semibold">4 Swappable SVG Logo Variants</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {LOGO_VARIANTS.map((logo) => (
            <Card key={logo.id}>
              <CardHeader>
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {logo.label}
                </CardTitle>
                <CardDescription>{logo.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex min-h-20 items-center justify-center rounded-md border border-border/60 bg-surface-elevated/60 mx-6 mb-6 p-4">
                <LogoVariants
                  variant={logo.id}
                  showWordmark={logo.id === "wordmark"}
                />
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl font-semibold">4 Theme &amp; Font Pairings</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {themeList.map((theme) => (
            <Card key={theme.id}>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>{theme.label}</span>
                  <span className="font-mono text-xs text-muted-foreground">{theme.id}</span>
                </CardTitle>
                <CardDescription>{theme.tagline}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2 text-xs text-muted-foreground">
                <div className="font-mono">
                  Display: <span className="text-foreground">{theme.fonts.display}</span> · Body:{" "}
                  <span className="text-foreground">{theme.fonts.body}</span> · Mono:{" "}
                  <span className="text-foreground">{theme.fonts.mono}</span>
                </div>
                <div className="font-mono">
                  Canvas: <span className="text-foreground">{theme.tokens.background}</span> · Accent:{" "}
                  <span className="text-foreground">{theme.tokens.accent}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl font-semibold">3 Voice / Tone Presets</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {toneList.map((tone) => (
            <Card
              key={tone.id}
              className={tone.id === tonesConfig.active ? "border-accent/60" : undefined}
            >
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <Badge variant={tone.id === tonesConfig.active ? "accent" : "muted"}>
                    {tone.search.promptLabel}
                  </Badge>
                  <span className="font-mono text-xs text-muted-foreground">{tone.id}</span>
                </div>
                <CardTitle className="pt-2">{tone.label}</CardTitle>
                <CardDescription>{tone.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <p className="font-display text-lg font-medium leading-snug text-foreground">
                  &ldquo;{tone.hero.headline}&rdquo;
                </p>
                <Input
                  readOnly
                  value={tone.search.placeholder}
                  aria-label={`${tone.label} search prompt preview`}
                />
                <div className="flex gap-2">
                  <Button size="sm">{tone.hero.primaryCta}</Button>
                  <Button size="sm" variant="outline">
                    {tone.hero.secondaryCta}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Mail, MessageCircle, MinusCircle, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { siteConfig } from "@/config/site.config";
import { whyUsConfig } from "@/config/why-us.config";

export const metadata: Metadata = {
  title: "Why Us?",
  description: `Benchmarks, comparison matrix, 4-pillar architecture, and engagement tiers for ${siteConfig.brand.name}.`,
};

export default function WhyUsPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-16 px-4 py-12 sm:px-6 sm:py-16">
      {/* Hero */}
      <header className="max-w-3xl space-y-4 border-b border-border pb-10">
        <Badge variant="accent">{whyUsConfig.badge}</Badge>
        <h1 className="font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl leading-[1.08]">
          {whyUsConfig.headline}
        </h1>
        <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
          {whyUsConfig.subheadline}
        </p>
      </header>

      {/* Benchmarks / Scorings */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
            Benchmarks &amp; Credibility
          </h2>
          <span className="font-mono text-xs text-muted-foreground">
            {siteConfig.owner.displayName} · {siteConfig.owner.location}
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {whyUsConfig.benchmarks.map((item) => (
            <Card key={item.label} className="h-full transition-colors hover:border-accent/50">
              <CardHeader>
                <div className="font-display text-3xl font-bold tracking-tight text-accent">
                  {item.figure}
                </div>
                <CardTitle className="text-base">{item.label}</CardTitle>
                <CardDescription>{item.detail}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>

        <p className="text-xs text-muted-foreground">{whyUsConfig.disclaimer}</p>
      </section>

      {/* Comparison Matrix */}
      <section className="space-y-4">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
            {whyUsConfig.comparisonTitle}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">{whyUsConfig.comparisonSubtitle}</p>
        </div>

        {/* Mobile stacked comparison cards */}
        <div className="space-y-3 md:hidden">
          {whyUsConfig.comparison.map((row) => (
            <Card key={row.dimension}>
              <CardHeader className="pb-3">
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  {row.dimension}
                </span>
              </CardHeader>
              <CardContent className="space-y-2.5 text-sm">
                <div className="flex items-start gap-2 text-muted-foreground">
                  <MinusCircle className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground/70" aria-hidden="true" />
                  <span>{row.generalist}</span>
                </div>
                <div className="flex items-start gap-2 font-medium text-foreground">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>{row.boblabs}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Desktop comparison table */}
        <div className="hidden overflow-x-auto rounded-xl border border-border bg-surface md:block">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-surface-elevated/60">
                <th className="px-5 py-3.5 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  Dimension
                </th>
                <th className="px-5 py-3.5 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  Generalist AI Consultants
                </th>
                <th className="px-5 py-3.5 font-mono text-xs uppercase tracking-wider text-accent">
                  {siteConfig.brand.name} (Systems Architect)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {whyUsConfig.comparison.map((row) => (
                <tr key={row.dimension}>
                  <td className="px-5 py-4 font-medium text-foreground">{row.dimension}</td>
                  <td className="px-5 py-4 text-muted-foreground">
                    <span className="inline-flex items-center gap-2">
                      <MinusCircle className="h-4 w-4 shrink-0 text-muted-foreground/70" aria-hidden="true" />
                      {row.generalist}
                    </span>
                  </td>
                  <td className="px-5 py-4 font-medium text-foreground">
                    <span className="inline-flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                      {row.boblabs}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 4-Pillar Architecture */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
          4-Pillar AI &amp; Automation Architecture
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {whyUsConfig.pillars.map((pillar) => (
            <Card key={pillar.num} className="h-full">
              <CardHeader>
                <span className="font-mono text-xs text-accent">{pillar.num}</span>
                <CardTitle className="text-xl">{pillar.title}</CardTitle>
                <CardDescription>{pillar.description}</CardDescription>
              </CardHeader>
              <CardContent className="border-t border-border/60 pt-4 font-mono text-xs text-muted-foreground">
                {pillar.stack}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* 4-Stage Execution Blueprint */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
          How Systems Get Shipped (Zero Black-Box AI)
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {whyUsConfig.blueprint.map((step) => (
            <Card key={step.num} className="h-full">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-accent">{step.num}</span>
                  <Badge variant="muted">{step.spec}</Badge>
                </div>
                <CardTitle className="pt-1 text-lg">{step.stage}</CardTitle>
                <CardDescription>{step.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* Engagement Tiers & Governance */}
      <section className="space-y-4">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
            Engagement Tiers &amp; Rate Card (INR)
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Start small with a 1-week bottleneck audit, or move straight into a 2–4 week MVP sprint.
          </p>
        </div>

        {/* Mobile stacked tier cards */}
        <div className="space-y-3 md:hidden">
          {whyUsConfig.engagementTiers.map((tier) => (
            <Card key={tier.tier}>
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="text-base">{tier.tier}</CardTitle>
                  <Badge variant="muted">{tier.duration}</Badge>
                </div>
                <div className="font-mono text-sm font-semibold text-accent">{tier.fee}</div>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                {tier.deliverable}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Desktop rate card table */}
        <div className="hidden overflow-x-auto rounded-xl border border-border bg-surface md:block">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-surface-elevated/60">
                <th className="px-5 py-3 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  Tier
                </th>
                <th className="px-5 py-3 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  Timeline
                </th>
                <th className="px-5 py-3 font-mono text-xs uppercase tracking-wider text-accent">
                  Indicative Fee
                </th>
                <th className="px-5 py-3 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  Deliverable
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {whyUsConfig.engagementTiers.map((tier) => (
                <tr key={tier.tier}>
                  <td className="px-5 py-3.5 font-medium text-foreground">{tier.tier}</td>
                  <td className="px-5 py-3.5 font-mono text-xs text-muted-foreground">
                    {tier.duration}
                  </td>
                  <td className="px-5 py-3.5 font-mono text-xs font-semibold text-foreground">
                    {tier.fee}
                  </td>
                  <td className="px-5 py-3.5 text-muted-foreground">{tier.deliverable}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Add-On Sprints</CardTitle>
            </CardHeader>
            <CardContent className="space-y-1.5 text-sm text-muted-foreground">
              {whyUsConfig.addOns.map((item) => (
                <div key={item}>{item}</div>
              ))}
              <p className="pt-2 text-xs text-muted-foreground">{whyUsConfig.feeNote}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <ShieldCheck className="h-4 w-4 text-accent" aria-hidden="true" />
                Governance &amp; Milestones
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex flex-wrap gap-2">
                {whyUsConfig.governance.payments.map((p) => (
                  <Badge key={p.label} variant="default">
                    {p.label} · {p.note}
                  </Badge>
                ))}
              </div>
              <p className="text-xs text-muted-foreground">
                {whyUsConfig.governance.methods} · {whyUsConfig.governance.warranty}
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Closing CTA */}
      <Card className="border-accent/40 bg-surface-elevated/70">
        <CardContent className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-semibold text-foreground">
              Let&rsquo;s map your highest-ROI bottleneck
            </h2>
            <p className="text-sm text-muted-foreground">
              30-minute scoping call — {siteConfig.contact.email} · {siteConfig.contact.phone}
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <Button asChild size="lg">
              <a href={siteConfig.contact.whatsapp} target="_blank" rel="noreferrer">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp
              </a>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <a href={siteConfig.contact.emailHref}>
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/#builds">
                See Builds
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

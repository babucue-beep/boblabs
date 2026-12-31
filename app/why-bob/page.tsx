import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Mail, MessageCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { siteConfig } from "@/config/site.config";
import { whyBobConfig } from "@/config/why-bob.config";
import { getProjects } from "@/lib/mdx";

export const metadata: Metadata = {
  title: "Why Bob",
  description: `How ${siteConfig.owner.displayName} (${siteConfig.brand.name}) turns business bottlenecks into deployed AI software — workflow, deliverables, timeline, and proof of work.`,
};

export default function WhyBobPage() {
  const projects = getProjects();
  const emailHref = `${siteConfig.contact.emailHref}?subject=${encodeURIComponent(
    `${siteConfig.brand.name}: Scope Request`,
  )}`;
  const whatsappHref = `${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
    `Hi ${siteConfig.owner.displayName} — I'd like to request a scope for a workflow bottleneck on ${siteConfig.brand.name}.`,
  )}`;

  return (
    <div className="mx-auto max-w-6xl space-y-14 px-4 pt-28 pb-12 sm:space-y-16 sm:px-6 sm:pt-32 sm:pb-16">
      {/* Why Bob? Intro */}
      <header className="max-w-3xl space-y-4 border-b border-border pb-10">
        <Badge variant="accent">{whyBobConfig.badge}</Badge>
        <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground leading-[1.12] sm:text-5xl">
          {whyBobConfig.headline}
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-lg">
          {whyBobConfig.subheadline}
        </p>

        <div className="grid gap-4 pt-4 md:grid-cols-3">
          {whyBobConfig.pillars.map((pillar) => (
            <Card key={pillar.title} className="h-full">
              <CardHeader className="space-y-2 p-5">
                <div className="flex items-center gap-2 text-accent">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <CardTitle className="text-base">{pillar.title}</CardTitle>
                </div>
                <CardDescription className="text-sm leading-relaxed">
                  {pillar.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </header>

      {/* 3-Step Workflow */}
      <section className="space-y-5">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {whyBobConfig.workflowTitle}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {whyBobConfig.workflowSubtitle}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3 sm:gap-5">
          {whyBobConfig.workflow.map((step) => (
            <Card key={step.num} className="h-full transition-colors hover:border-accent/50">
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-accent">{step.num}</span>
                  <Badge variant="muted">{step.timeline}</Badge>
                </div>
                <CardTitle className="pt-2 text-xl">{step.title}</CardTitle>
                <CardDescription className="leading-relaxed">
                  {step.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* Deliverables & Timeline Table (Zero Public Pricing) */}
      <section className="space-y-5">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {whyBobConfig.deliverablesTitle}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {whyBobConfig.deliverablesSubtitle}
          </p>
        </div>

        {/* Mobile stacked cards */}
        <div className="space-y-3 md:hidden">
          {whyBobConfig.deliverables.map((row) => (
            <Card key={row.track}>
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="text-base">{row.track}</CardTitle>
                  <Badge variant="muted">{row.timeline}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <p className="text-foreground">{row.deliverable}</p>
                <p className="text-xs text-muted-foreground">Best for: {row.bestFor}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Desktop table */}
        <div className="hidden overflow-x-auto rounded-xl border border-border bg-surface md:block">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-surface-elevated/60">
                <th className="px-5 py-3.5 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  Track
                </th>
                <th className="px-5 py-3.5 font-mono text-xs uppercase tracking-wider text-accent">
                  Timeline
                </th>
                <th className="px-5 py-3.5 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  Deliverable
                </th>
                <th className="px-5 py-3.5 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  Best For
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {whyBobConfig.deliverables.map((row) => (
                <tr key={row.track}>
                  <td className="px-5 py-4 font-medium text-foreground">{row.track}</td>
                  <td className="px-5 py-4 font-mono text-xs text-accent">{row.timeline}</td>
                  <td className="px-5 py-4 text-foreground">{row.deliverable}</td>
                  <td className="px-5 py-4 text-muted-foreground">{row.bestFor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Proof of Work */}
      <section className="space-y-5">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {whyBobConfig.proofTitle}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">{whyBobConfig.proofSubtitle}</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 sm:gap-5">
          {projects.map((project) => (
            <Card
              key={project.slug}
              className="group flex h-full flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/60"
            >
              <CardHeader>
                <div className="mb-1 flex items-center justify-between gap-2">
                  <Badge variant={project.featured ? "accent" : "muted"}>
                    {project.category}
                  </Badge>
                  <span className="font-mono text-[10px] uppercase text-muted-foreground">
                    {project.status}
                  </span>
                </div>
                <CardTitle className="text-xl transition-colors group-hover:text-accent">
                  <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                </CardTitle>
                <CardDescription className="text-sm leading-relaxed">
                  {project.tagline}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-border bg-background/70 px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:underline"
                >
                  Case study
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Direct Scope-Request CTAs */}
      <Card className="border-accent/40 bg-surface-elevated/70">
        <CardContent className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-semibold text-foreground">
              {whyBobConfig.cta.heading}
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
              {whyBobConfig.cta.body}
            </p>
            <p className="pt-1 font-mono text-xs text-muted-foreground">
              {siteConfig.contact.email} · {siteConfig.contact.phone}
            </p>
          </div>
          <div className="flex flex-col gap-2.5 sm:flex-row sm:shrink-0">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <a href={whatsappHref} target="_blank" rel="noreferrer">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {whyBobConfig.cta.whatsappLabel}
              </a>
            </Button>
            <Button asChild variant="secondary" size="lg" className="w-full sm:w-auto">
              <a href={emailHref}>
                <Mail className="h-4 w-4" aria-hidden="true" />
                {whyBobConfig.cta.emailLabel}
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

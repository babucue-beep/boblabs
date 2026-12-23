import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Github, Mail, MessageCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { siteConfig } from "@/config/site.config";
import { defaultToneId, tones } from "@/config/tones.config";
import { getProjects } from "@/lib/mdx";

export const metadata: Metadata = {
  title: "Founder Brief & Pitch",
  description: `VC, founder, and collaboration brief for ${siteConfig.owner.displayName} (${siteConfig.brand.name}).`,
};

export default function PitchPage() {
  const projects = getProjects();
  const copy = tones[siteConfig.brand.activeTone ?? defaultToneId];
  const vcCopy = tones.vc;

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 space-y-12">
      <header className="space-y-4 border-b border-border pb-8">
        <Badge variant="accent">{copy.sections.pitchTitle}</Badge>
        <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          {vcCopy.founderBrief.heading}
        </h1>
        <div className="max-w-2xl space-y-3 text-base leading-relaxed text-muted-foreground sm:text-lg">
          {vcCopy.founderBrief.body.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
        <p className="rounded-lg border border-accent/30 bg-accent-subtle/40 px-4 py-3 text-sm text-foreground">
          {vcCopy.founderBrief.callout}
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="font-display text-2xl font-semibold">
          {vcCopy.sections.buildsTitle}
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {projects.map((project) => (
            <Card key={project.slug} className="hover:border-accent/50 transition-colors">
              <CardHeader>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <Badge variant="muted">{project.category}</Badge>
                  <span className="font-mono text-[10px] uppercase text-muted-foreground">
                    {project.status}
                  </span>
                </div>
                <CardTitle className="text-xl">{project.title}</CardTitle>
                <CardDescription>{project.toneSummaries.vc}</CardDescription>
              </CardHeader>
              <CardContent>
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
                >
                  Open dossier
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <Card className="border-accent/40 bg-surface-elevated/70">
        <CardContent className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-semibold">
              {vcCopy.ctaFooter.heading}
            </h2>
            <p className="text-sm text-muted-foreground">
              {vcCopy.ctaFooter.body}
            </p>
            <p className="font-mono text-xs text-muted-foreground pt-1">
              {siteConfig.contact.email} · {siteConfig.contact.phone} · @{siteConfig.contact.githubHandle}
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
              <a href={siteConfig.contact.githubUrl} target="_blank" rel="noreferrer">
                <Github className="h-4 w-4" aria-hidden="true" />
                GitHub
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Download, Map, Mail, MessageCircle } from "lucide-react";
import { MdxContent } from "@/components/mdx/MdxContent";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { siteConfig } from "@/config/site.config";
import { getProjectBySlug, getProjects } from "@/lib/content";

export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.tagline,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const allProjects = getProjects();
  const currentIndex = allProjects.findIndex((p) => p.slug === slug);
  const project = currentIndex >= 0 ? allProjects[currentIndex] : undefined;
  if (!project) notFound();
  const nextProject =
    allProjects.length > 1
      ? allProjects[(currentIndex + 1) % allProjects.length]
      : null;
  const isCommutePlus = project.slug === "commute-plus";

  const whatsappHref = `${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
    `Hi ${siteConfig.owner.displayName} — I just read the ${project.title} case study on ${siteConfig.brand.name} and want to discuss a similar problem.`,
  )}`;
  const emailHref = `${siteConfig.contact.emailHref}?subject=${encodeURIComponent(
    `${siteConfig.brand.name}: Inquiry about ${project.title}`,
  )}`;

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 space-y-10">
      <Link
        href="/#builds"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Projects
      </Link>

      <header className="space-y-4 border-b border-border pb-8">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="accent">{project.category}</Badge>
          <Badge variant="muted" className="uppercase">
            {project.status}
          </Badge>
        </div>
        <div className="flex items-center gap-4">
          {isCommutePlus ? (
            <img
              src="/images/commute-plus-icon.png"
              alt="Commute+ logo"
              className="h-14 w-14 shrink-0 rounded-2xl border border-white/10 object-cover shadow-md"
            />
          ) : null}
          <div>
            <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-1 text-lg leading-relaxed text-muted-foreground">
              {project.tagline}
            </p>
          </div>
        </div>

        {isCommutePlus ? (
          <div className="flex flex-wrap gap-2.5 pt-2">
            <Button asChild>
              <a
                href="https://github.com/babucue-beep/boblabs/releases"
                target="_blank"
                rel="noreferrer"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Android APK
              </a>
            </Button>
            <Button asChild variant="secondary">
              <a href="#tech-specs">
                <Map className="h-4 w-4" aria-hidden="true" />
                Live Map &amp; Tech Specs
              </a>
            </Button>
          </div>
        ) : null}

        {project.metrics.length > 0 ? (
          <div className="grid gap-3 pt-4 sm:grid-cols-2">
            {project.metrics.map((metric) => (
              <Card key={metric.label}>
                <CardContent className="p-4">
                  <div className="font-mono text-xs uppercase text-muted-foreground">
                    {metric.label}
                  </div>
                  <div className="mt-1 font-display text-lg font-semibold text-foreground">
                    {metric.value}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : null}
      </header>

      {isCommutePlus ? (
        <section className="grid gap-4 sm:grid-cols-2">
          {[
            {
              title: "Multi-App & TN Meter Baseline",
              desc: "Uber, Ola, Rapido, and Namma Yatri compared directly against the official TN Auto Meter (₹50 / 1.8 km + ₹25/km; 1.5x night).",
            },
            {
              title: "Weather & 60-Min Surge Insights",
              desc: "Live Open-Meteo exposure alerts paired with a leave-now vs. wait sparkline.",
            },
            {
              title: "Spotter Loop Calibration",
              desc: "Crowdsourced actual fare logging in-app to gently tune future estimates per platform.",
            },
            {
              title: "Group Split Mode (1–6)",
              desc: "Auto-filters under-capacity vehicles, displays per-person split, and shares via WhatsApp.",
            },
          ].map((item) => (
            <Card key={item.title} className="border-white/10 bg-[#16161A]">
              <CardContent className="p-5">
                <h2 className="font-display text-base font-semibold text-white">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-white/70">
                  {item.desc}
                </p>
              </CardContent>
            </Card>
          ))}
        </section>
      ) : null}

      <section className="space-y-2">
        <MdxContent source={project.body} />
      </section>

      <section id="tech-specs" className="scroll-mt-24 space-y-3 border-t border-border pt-6">
        <h2 className="font-display text-lg font-semibold text-foreground">Stack &amp; Focus</h2>
        <div className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <Badge key={tech} variant="default">
              {tech}
            </Badge>
          ))}
        </div>
      </section>

      {nextProject ? (
        <div className="flex items-center justify-between border-t border-border pt-6">
          <Link
            href="/#builds"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Projects
          </Link>
          <Link
            href={`/projects/${nextProject.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover"
          >
            Next Project: {nextProject.title}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      ) : null}

      <Card className="border-accent/40 bg-surface-elevated/70">
        <CardContent className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-foreground">
              Facing a similar bottleneck?
            </h2>
            <p className="text-sm text-muted-foreground">
              Reach {siteConfig.owner.displayName} directly to discuss architecture or a sprint.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <Button asChild>
              <a href={whatsappHref} target="_blank" rel="noreferrer">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Book a Build / Contact Bob
              </a>
            </Button>
            <Button asChild variant="secondary">
              <a href={emailHref}>
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </article>
  );
}

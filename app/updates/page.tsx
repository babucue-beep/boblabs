import type { Metadata } from "next";
import { MdxContent } from "@/components/mdx/MdxContent";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { siteConfig } from "@/config/site.config";
import { getUpdates } from "@/lib/content";

export const metadata: Metadata = {
  title: "Updates / Now",
  description: `Reverse-chronological tech updates and shipping log from ${siteConfig.brand.name}.`,
};

export default function UpdatesPage() {
  const updates = getUpdates();

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 space-y-10">
      <header className="space-y-3 border-b border-border pb-8">
        <Badge variant="accent">Now Log</Badge>
        <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          Tech Updates &amp; Shipping Log
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          What&rsquo;s actively shipping at {siteConfig.brand.name}, ordered newest first.
        </p>
      </header>

      <div className="relative space-y-6 border-l border-border pl-6">
        {updates.map((entry) => (
          <div key={entry.slug} className="relative">
            <span
              className="absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-background bg-accent"
              aria-hidden="true"
            />
            <Card>
              <CardHeader>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <span className="font-mono text-xs text-muted-foreground">{entry.date}</span>
                  <Badge variant="muted" className="uppercase">
                    {entry.type}
                  </Badge>
                </div>
                <CardTitle className="text-2xl">{entry.title}</CardTitle>
                <CardDescription className="text-base">{entry.summary}</CardDescription>
              </CardHeader>
              <CardContent className="border-t border-border/60 pt-4">
                <MdxContent source={entry.body} />
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}

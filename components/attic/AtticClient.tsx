"use client";

import * as React from "react";
import { MdxContent } from "@/components/mdx/MdxContent";
import { useBrand } from "@/components/providers/BrandContext";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { tones, defaultToneId } from "@/config/tones.config";
import type { AtticNote } from "@/lib/content";
import { cn } from "@/lib/utils";

export function AtticClient({
  notes,
  tags,
}: {
  notes: AtticNote[];
  tags: string[];
}) {
  const { toneId } = useBrand();
  const activeTone = tones[toneId ?? defaultToneId];
  const [selectedTag, setSelectedTag] = React.useState<string>("all");

  const filtered = React.useMemo(() => {
    if (selectedTag === "all") return notes;
    return notes.filter((n) => n.tags.includes(selectedTag));
  }, [notes, selectedTag]);

  const tagCounts = React.useMemo(() => {
    const counts: Record<string, number> = {};
    for (const note of notes) {
      for (const tag of note.tags) {
        counts[tag] = (counts[tag] ?? 0) + 1;
      }
    }
    return counts;
  }, [notes]);

  return (
    <div className="space-y-10">
      <div className="space-y-4 border-b border-border pb-8">
        <Badge variant="accent">MDX Scratch-Notes Diary</Badge>
        <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          {activeTone.sections.atticTitle}
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          {activeTone.sections.atticSubtitle}
        </p>

        {/* Interactive Tag Filter Chips */}
        <div className="flex flex-wrap gap-2 pt-2" role="group" aria-label="Filter notes by tag">
          <button
            type="button"
            onClick={() => setSelectedTag("all")}
            aria-pressed={selectedTag === "all"}
            className={cn(
              "rounded-full border px-3.5 py-1.5 font-mono text-xs font-medium transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer",
              selectedTag === "all"
                ? "border-accent bg-accent text-accent-foreground"
                : "border-border bg-surface text-muted-foreground hover:border-accent/60 hover:text-foreground",
            )}
          >
            All ({notes.length})
          </button>
          {tags.map((tag) => {
            const isSelected = selectedTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(isSelected ? "all" : tag)}
                aria-pressed={isSelected}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 font-mono text-xs font-medium transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer",
                  isSelected
                    ? "border-accent bg-accent text-accent-foreground"
                    : "border-border bg-surface text-muted-foreground hover:border-accent/60 hover:text-foreground",
                )}
              >
                #{tag} ({tagCounts[tag] ?? 0})
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-6" aria-live="polite">
        <p className="font-mono text-xs text-muted-foreground">
          Showing {filtered.length} {filtered.length === 1 ? "note" : "notes"}
          {selectedTag !== "all" ? ` tagged #${selectedTag}` : ""}
        </p>

        {filtered.map((note) => (
          <Card
            key={note.slug}
            className="transition-all duration-200 hover:border-accent/50 hover:bg-surface-elevated/40"
          >
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                <span className="font-mono text-xs text-muted-foreground">{note.date}</span>
                <div className="flex flex-wrap gap-1.5">
                  {note.tags.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setSelectedTag(tag)}
                      className="rounded-full border border-border bg-muted px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground transition-colors hover:border-accent hover:text-foreground cursor-pointer"
                    >
                      #{tag}
                    </button>
                  ))}
                </div>
              </div>
              <CardTitle className="text-2xl">{note.title}</CardTitle>
              {note.summary ? (
                <CardDescription className="text-base">{note.summary}</CardDescription>
              ) : null}
            </CardHeader>
            <CardContent className="border-t border-border/60 pt-5">
              <MdxContent source={note.body} />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

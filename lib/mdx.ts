import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { ToneId } from "@/config/tones.config";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  title: string;
  slug: string;
  tagline: string;
  status: string;
  featured: boolean;
  order: number;
  category: string;
  liveUrl?: string;
  apiUrl?: string;
  bottleneckTags: string[];
  metrics: ProjectMetric[];
  stack: string[];
  toneSummaries: Record<ToneId, string>;
  body: string;
}

export interface AtticNote {
  title: string;
  slug: string;
  date: string;
  summary: string;
  tags: string[];
  bottleneckTags: string[];
  status: string;
  featured: boolean;
  body: string;
}

export interface UpdateEntry {
  title: string;
  slug: string;
  date: string;
  type: string;
  summary: string;
  body: string;
}

const CONTENT_ROOT = path.join(process.cwd(), "content");

function readMdxDir(subdir: string) {
  const dir = path.join(CONTENT_ROOT, subdir);
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"))
    .map((filename) => {
      const fullPath = path.join(dir, filename);
      const raw = fs.readFileSync(fullPath, "utf8");
      const { data, content } = matter(raw);
      return {
        data: data as Record<string, unknown>,
        body: content.trim(),
        filename,
      };
    });
}

export function getProjects(): ProjectItem[] {
  return readMdxDir("projects")
    .map(({ data, body, filename }) => {
      const slug = String(data.slug ?? filename.replace(/\.mdx?$/, ""));
      const rawTones = (data.toneSummaries ?? {}) as Record<string, string>;
      const fallbackSummary = String(data.summary ?? data.tagline ?? "");
      return {
        title: String(data.title ?? slug),
        slug,
        tagline: String(data.tagline ?? ""),
        status: String(data.status ?? "active"),
        featured: Boolean(data.featured ?? true),
        order: Number(data.order ?? 99),
        category: String(data.category ?? "Applied AI"),
        liveUrl: data.liveUrl ? String(data.liveUrl) : undefined,
        apiUrl: data.apiUrl ? String(data.apiUrl) : undefined,
        bottleneckTags: Array.isArray(data.bottleneckTags)
          ? data.bottleneckTags.map(String)
          : Array.isArray(data.keywords)
            ? data.keywords.map(String)
            : [],
        metrics: Array.isArray(data.metrics)
          ? (data.metrics as ProjectMetric[])
          : [],
        stack: Array.isArray(data.stack) ? data.stack.map(String) : [],
        toneSummaries: {
          everyday: rawTones.everyday ?? fallbackSummary,
          vc: rawTones.vc ?? fallbackSummary,
          builder: rawTones.builder ?? fallbackSummary,
        },
        body,
      };
    })
    .sort((a, b) => a.order - b.order);
}

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return getProjects().find((project) => project.slug === slug);
}

export function getAtticNotes(): AtticNote[] {
  return readMdxDir("attic")
    .map(({ data, body, filename }) => ({
      title: String(data.title ?? filename),
      slug: String(data.slug ?? filename.replace(/\.mdx?$/, "")),
      date: String(data.date ?? ""),
      summary: String(data.summary ?? ""),
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      bottleneckTags: Array.isArray(data.bottleneckTags)
        ? data.bottleneckTags.map(String)
        : [],
      status: String(data.status ?? "working-note"),
      featured: Boolean(data.featured ?? false),
      body,
    }))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getAllAtticTags(): string[] {
  const tags = new Set<string>();
  for (const note of getAtticNotes()) {
    for (const tag of note.tags) tags.add(tag);
  }
  return Array.from(tags).sort();
}

export function getUpdates(): UpdateEntry[] {
  return readMdxDir("updates")
    .map(({ data, body, filename }) => ({
      title: String(data.title ?? filename),
      slug: String(data.slug ?? filename.replace(/\.mdx?$/, "")),
      date: String(data.date ?? ""),
      type: String(data.type ?? "update"),
      summary: String(data.summary ?? ""),
      body,
    }))
    .sort((a, b) => b.date.localeCompare(a.date));
}

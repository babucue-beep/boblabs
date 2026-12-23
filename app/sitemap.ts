import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site.config";
import { getProjects } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, "");
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/why-bob`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/attic`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/updates`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${base}/pitch`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/styleguide`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = getProjects().map((project) => ({
    url: `${base}/projects/${project.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [...staticRoutes, ...projectRoutes];
}

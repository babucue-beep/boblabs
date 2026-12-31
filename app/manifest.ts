import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site.config";
import { themesConfig } from "@/config/themes.config";

export default function manifest(): MetadataRoute.Manifest {
  const theme = themesConfig.themes[siteConfig.brand.activeTheme].tokens;
  return {
    name: "BobLabs — Applied AI Systems Studio",
    short_name: "BobLabs",
    description: siteConfig.brand.description,
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: theme.background,
    theme_color: theme.background,
    icons: [
      {
        src: "/icon-192",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}

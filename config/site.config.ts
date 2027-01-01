import type { ThemeId } from "@/config/themes.config";
import type { ToneId } from "@/config/tones.config";

const DEFAULT_SITE_URL = "https://boblabs-flame.vercel.app";

function resolveSiteUrl(raw?: string): string {
  const trimmed = raw?.trim();
  if (!trimmed || !/^https?:\/\//i.test(trimmed)) {
    return DEFAULT_SITE_URL;
  }
  try {
    return new URL(trimmed).toString().replace(/\/$/, "");
  } catch {
    return DEFAULT_SITE_URL;
  }
}

export const siteConfig = {
  name: "BobLabs",
  brand: {
    name: "BobLabs",
    tagline: "Applied AI Systems & Document Intelligence Studio",
    description:
      "Flagship personal brand, applied AI lab, and interactive pitch site for Ram Bob (Ramesh Babu R). Turning operational bottlenecks into shipped systems.",
    activeTheme: "midnight-carbon" as ThemeId,
    activeFontPairing: "midnight-carbon" as ThemeId,
    activeLogo: "monogram" as "wordmark" | "monogram" | "lens" | "stamp",
    activeTone: "everyday" as ToneId,
  },
  tagline: "Applied AI Systems & Document Intelligence Studio",
  search: {
    placeholder: "What's the bottleneck in your business today?",
    curiosityChips: [
      { label: "Property deed checks", targetSlug: "cleardeed" },
      { label: "Freight dispatch chaos", targetSlug: "haulix" },
      { label: "Research & PDF overload", targetSlug: "scholara-x" },
      { label: "Chennai survey maps", targetSlug: "cadastral" },
    ],
  },
  owner: {
    displayName: "Ram Bob",
    legalName: "Ramesh Babu R",
    role: "Applied AI Builder & Technical Partner",
    location: "Chennai, India",
  },
  founder: {
    name: "Ram Bob",
    displayName: "Ram Bob",
    legalName: "Ramesh Babu R",
    email: "babucue@gmail.com",
    phone: "+91 93458 73163",
    whatsappUrl: "https://wa.me/919345873163",
    location: "Chennai, India",
  },
  urls: {
    cleardeed: "https://cleardeed-chennai.vercel.app",
    scholaraX: "https://scholara-x-g61v.vercel.app",
    cleartrade: "https://cleartrade-chi.vercel.app",
  },
  contact: {
    email: "babucue@gmail.com",
    emailHref: "mailto:babucue@gmail.com",
    phone: "+91 93458 73163",
    phoneHref: "tel:+919345873163",
    whatsapp: "https://wa.me/919345873163",
    githubHandle: "babucue-beep",
    githubUrl: "https://github.com/babucue-beep",
    linkedinUrl: "https://www.linkedin.com/in/babucue-beep",
    contraUrl: "https://contra.com/babucue-beep",
    upworkUrl: "https://www.upwork.com/freelancers/babucue-beep",
  },
  socials: [
    { id: "github", key: "github", label: "GitHub", href: "https://github.com/babucue-beep" },
    { id: "linkedin", key: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/babucue-beep" },
    { id: "contra", key: "contra", label: "Contra", href: "https://contra.com/babucue-beep" },
    { id: "upwork", key: "upwork", label: "Upwork", href: "https://www.upwork.com/freelancers/babucue-beep" },
    { id: "whatsapp", key: "whatsapp", label: "WhatsApp", href: "https://wa.me/919345873163" },
    { id: "email", key: "email", label: "Email", href: "mailto:babucue@gmail.com" },
  ],
  url: resolveSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  nav: [
    { label: "Projects", href: "/#builds" },
    { label: "Why Bob", href: "/why-bob" },
    { label: "The Attic", href: "/attic" },
    { label: "Updates", href: "/updates" },
    { label: "Pitch", href: "/pitch" },
  ],
  navigation: [
    { label: "Projects", href: "/#builds" },
    { label: "Why Bob", href: "/why-bob" },
    { label: "The Attic", href: "/attic" },
    { label: "Updates", href: "/updates" },
    { label: "Pitch", href: "/pitch" },
  ],
  features: {
    analytics: Boolean(process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID),
    semanticEmbeddings: false,
    themeToggle: true,
    atticSearch: true,
  },
  analytics: {
    umamiWebsiteId: process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID ?? "",
    umamiScriptUrl:
      process.env.NEXT_PUBLIC_UMAMI_SCRIPT_URL ?? "https://cloud.umami.is/script.js",
  },
  seo: {
    titleTemplate: "%s — BobLabs",
    defaultTitle: "BobLabs — Applied AI Lab by Ram Bob (Ramesh Babu R)",
    openGraphType: "website" as const,
    locale: "en_IN",
  },
} as const;

export type SiteConfig = typeof siteConfig;

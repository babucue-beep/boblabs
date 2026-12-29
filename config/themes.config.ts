/**
 * Four swappable CSS-variable themes + Google Font pairings for BobLabs.
 * Switch `defaultThemeId` here (or via data-theme on <html>) to rebrand the
 * entire site without editing any UI component.
 */
export type ThemeId =
  | "midnight-carbon"
  | "burgundy-ink"
  | "architectural-slate-cobalt"
  | "obsidian-copper"
  | "midnight-violet"
  | "carbon-volt"
  | "warm-editorial-dark";

export type LogoVariantId = "wordmark" | "monogram" | "lens" | "stamp";

export const LOGO_VARIANTS: Array<{
  id: LogoVariantId;
  label: string;
  description: string;
}> = [
  {
    id: "wordmark",
    label: "Wordmark",
    description: "Clean display wordmark with accent signal dot.",
  },
  {
    id: "monogram",
    label: "Monogram",
    description: "Sharp [BL] terminal badge with subtle accent border.",
  },
  {
    id: "lens",
    label: "Curiosity Lens",
    description: "Geometric lens mark symbolizing problem to solution.",
  },
  {
    id: "stamp",
    label: "Stacked Stamp",
    description: "Compact BOB / LABS studio stamp for headers & decks.",
  },
];

export interface ThemeFonts {
  id: string;
  label: string;
  display: string;
  body: string;
  mono: string;
  displayVar: string;
  bodyVar: string;
  monoVar: string;
  googleFontsUrl: string;
}

export interface ThemeTokens {
  background: string;
  surface: string;
  surfaceElevated: string;
  foreground: string;
  muted: string;
  mutedForeground: string;
  border: string;
  borderStrong: string;
  accent: string;
  accentHover: string;
  accentForeground: string;
  accentSubtle: string;
  ring: string;
}

export interface ThemeDefinition {
  id: ThemeId;
  name: string;
  label: string;
  tagline: string;
  defaultLogo: LogoVariantId;
  fonts: ThemeFonts;
  tokens: ThemeTokens;
}

export const themesConfig = {
  defaultThemeId: "midnight-carbon" as ThemeId,
  storageKey: "boblabs-theme-id",
  themes: {
    "midnight-carbon": {
      id: "midnight-carbon",
      name: "Midnight Carbon Lab",
      label: "Midnight Carbon Lab",
      tagline: "High-voltage Midnight Carbon canvas with Signal Orange and Electric Lab Mint.",
      defaultLogo: "wordmark",
      fonts: {
        id: "midnight-carbon",
        label: "Space Grotesk + Inter + JetBrains Mono",
        display: "Space Grotesk",
        body: "Inter",
        mono: "JetBrains Mono",
        displayVar: "--font-space-grotesk",
        bodyVar: "--font-inter",
        monoVar: "--font-jetbrains-mono",
        googleFontsUrl:
          "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap",
      },
      tokens: {
        background: "#07090E",
        surface: "rgba(14, 19, 28, 0.72)",
        surfaceElevated: "rgba(20, 27, 40, 0.86)",
        foreground: "#F8FAFC",
        muted: "rgba(255, 255, 255, 0.06)",
        mutedForeground: "#94A3B8",
        border: "rgba(255, 255, 255, 0.12)",
        borderStrong: "rgba(255, 255, 255, 0.22)",
        accent: "#FF5C1A",
        accentHover: "#FF7840",
        accentForeground: "#07090E",
        accentSubtle: "rgba(255, 92, 26, 0.14)",
        ring: "#FF5C1A",
      },
    },
    "burgundy-ink": {
      id: "burgundy-ink",
      name: "Deep Burgundy Ink",
      label: "Deep Burgundy Ink",
      tagline: "Deep burgundy darkroom canvas, burnished copper accent, and precision emerald live signals.",
      defaultLogo: "monogram",
      fonts: {
        id: "burgundy-ink",
        label: "Space Grotesk + Inter + JetBrains Mono",
        display: "Space Grotesk",
        body: "Inter",
        mono: "JetBrains Mono",
        displayVar: "--font-space-grotesk",
        bodyVar: "--font-inter",
        monoVar: "--font-jetbrains-mono",
        googleFontsUrl:
          "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap",
      },
      tokens: {
        background: "#120609",
        surface: "rgba(38, 13, 20, 0.55)",
        surfaceElevated: "rgba(48, 16, 25, 0.72)",
        foreground: "#F8F1EA",
        muted: "rgba(255, 224, 194, 0.08)",
        mutedForeground: "#B89EA5",
        border: "rgba(255, 224, 194, 0.10)",
        borderStrong: "rgba(255, 224, 194, 0.18)",
        accent: "#E87A3E",
        accentHover: "#F2915B",
        accentForeground: "#120609",
        accentSubtle: "rgba(232, 122, 62, 0.14)",
        ring: "#E87A3E",
      },
    },
    "architectural-slate-cobalt": {
      id: "architectural-slate-cobalt",
      name: "Architectural Slate & Cobalt",
      label: "Architectural Slate & Cobalt",
      tagline: "Cool mist canvas, crisp slate typography, and cobalt blue focus.",
      defaultLogo: "monogram",
      fonts: {
        id: "architectural-slate-cobalt",
        label: "Space Grotesk + Inter + JetBrains Mono",
        display: "Space Grotesk",
        body: "Inter",
        mono: "JetBrains Mono",
        displayVar: "--font-space-grotesk",
        bodyVar: "--font-inter",
        monoVar: "--font-jetbrains-mono",
        googleFontsUrl:
          "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap",
      },
      tokens: {
        background: "#F1F5F9",
        surface: "#FFFFFF",
        surfaceElevated: "#FFFFFF",
        foreground: "#0F172A",
        muted: "#E2E8F0",
        mutedForeground: "#475569",
        border: "#E2E8F0",
        borderStrong: "#CBD5E1",
        accent: "#2563EB",
        accentHover: "#1D4ED8",
        accentForeground: "#FFFFFF",
        accentSubtle: "#EFF6FF",
        ring: "#2563EB",
      },
    },
    "obsidian-copper": {
      id: "obsidian-copper",
      name: "Obsidian Copper",
      label: "Obsidian Copper",
      tagline: "Industrial precision with warm copper signal.",
      defaultLogo: "monogram",
      fonts: {
        id: "obsidian-copper",
        label: "Space Grotesk + Inter",
        display: "Space Grotesk",
        body: "Inter",
        mono: "JetBrains Mono",
        displayVar: "--font-space-grotesk",
        bodyVar: "--font-inter",
        monoVar: "--font-jetbrains-mono",
        googleFontsUrl:
          "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap",
      },
      tokens: {
        background: "#09090B",
        surface: "#121216",
        surfaceElevated: "#18181D",
        foreground: "#F4F4F5",
        muted: "#1E1E24",
        mutedForeground: "#A1A1AA",
        border: "#27272A",
        borderStrong: "#3F3F46",
        accent: "#D97706",
        accentHover: "#F59E0B",
        accentForeground: "#09090B",
        accentSubtle: "#2A1B08",
        ring: "#D97706",
      },
    },
    "midnight-violet": {
      id: "midnight-violet",
      name: "Midnight Violet",
      label: "Midnight Violet",
      tagline: "Deep midnight slate with electric violet clarity.",
      defaultLogo: "monogram",
      fonts: {
        id: "midnight-violet",
        label: "Plus Jakarta Sans + Inter",
        display: "Plus Jakarta Sans",
        body: "Inter",
        mono: "Geist Mono",
        displayVar: "--font-plus-jakarta-sans",
        bodyVar: "--font-inter",
        monoVar: "--font-geist-mono",
        googleFontsUrl:
          "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700&family=Inter:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap",
      },
      tokens: {
        background: "#08080F",
        surface: "#10101C",
        surfaceElevated: "#171728",
        foreground: "#F3F2FF",
        muted: "#1D1D31",
        mutedForeground: "#9F9EC2",
        border: "#262642",
        borderStrong: "#3B3B63",
        accent: "#8B5CF6",
        accentHover: "#A78BFA",
        accentForeground: "#08080F",
        accentSubtle: "#1F1538",
        ring: "#8B5CF6",
      },
    },
    "carbon-volt": {
      id: "carbon-volt",
      name: "Carbon Volt",
      label: "Carbon Volt",
      tagline: "High-contrast carbon canvas with sharp volt energy.",
      defaultLogo: "lens",
      fonts: {
        id: "carbon-volt",
        label: "Syne + Manrope",
        display: "Syne",
        body: "Manrope",
        mono: "Space Mono",
        displayVar: "--font-syne",
        bodyVar: "--font-manrope",
        monoVar: "--font-space-mono",
        googleFontsUrl:
          "https://fonts.googleapis.com/css2?family=Syne:wght@600;700&family=Manrope:wght@400;500;600&family=Space+Mono:wght@400;700&display=swap",
      },
      tokens: {
        background: "#0A0A0A",
        surface: "#141414",
        surfaceElevated: "#1C1C1C",
        foreground: "#FAFAFA",
        muted: "#222222",
        mutedForeground: "#A3A3A3",
        border: "#2B2B2B",
        borderStrong: "#404040",
        accent: "#EAB308",
        accentHover: "#FACC15",
        accentForeground: "#0A0A0A",
        accentSubtle: "#2B2205",
        ring: "#EAB308",
      },
    },
    "warm-editorial-dark": {
      id: "warm-editorial-dark",
      name: "Warm Editorial Dark",
      label: "Warm Editorial Dark",
      tagline: "Espresso charcoal paired with terracotta editorial serif.",
      defaultLogo: "stamp",
      fonts: {
        id: "warm-editorial-dark",
        label: "Instrument Serif + Inter",
        display: "Instrument Serif",
        body: "Inter",
        mono: "IBM Plex Mono",
        displayVar: "--font-instrument-serif",
        bodyVar: "--font-inter",
        monoVar: "--font-ibm-plex-mono",
        googleFontsUrl:
          "https://fonts.googleapis.com/css2?family=Instrument+Serif&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap",
      },
      tokens: {
        background: "#11100E",
        surface: "#1A1815",
        surfaceElevated: "#23201C",
        foreground: "#F5F2EC",
        muted: "#272420",
        mutedForeground: "#ADA69A",
        border: "#322E28",
        borderStrong: "#474139",
        accent: "#E07A5F",
        accentHover: "#EB947C",
        accentForeground: "#11100E",
        accentSubtle: "#2E1A15",
        ring: "#E07A5F",
      },
    },
  } satisfies Record<ThemeId, ThemeDefinition>,
} as const;

export const themes = themesConfig.themes;
export const defaultThemeId = themesConfig.defaultThemeId;
export const themeList: ThemeDefinition[] = Object.values(themesConfig.themes);

export function themeToCssVars(theme: ThemeDefinition): Record<string, string> {
  return {
    "--bg-canvas": theme.tokens.background,
    "--bg-surface": theme.tokens.surface,
    "--bg-surface-elevated": theme.tokens.surfaceElevated,
    "--text-primary": theme.tokens.foreground,
    "--text-secondary": theme.tokens.mutedForeground,
    "--text-muted": theme.tokens.mutedForeground,
    "--border-subtle": theme.tokens.border,
    "--accent": theme.tokens.accent,
    "--accent-soft": theme.tokens.accentSubtle,
    "--accent-contrast": theme.tokens.accentForeground,
    "--font-display": `var(${theme.fonts.displayVar}), ui-sans-serif, system-ui, sans-serif`,
    "--font-body": `var(${theme.fonts.bodyVar}), ui-sans-serif, system-ui, sans-serif`,
    "--font-mono": `var(${theme.fonts.monoVar}), ui-monospace, monospace`,
  };
}

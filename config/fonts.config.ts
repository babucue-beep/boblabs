import {
  Geist_Mono,
  Instrument_Serif,
  Inter,
  JetBrains_Mono,
  Manrope,
  Plus_Jakarta_Sans,
  Space_Grotesk,
  Syne,
} from "next/font/google";

/**
 * All Google Font pairings referenced by config/themes.config.ts.
 * Variable fonts are bundled via `next/font/google` and attached to <html>.
 * Static-weight mono fonts (Space Mono, IBM Plex Mono) are exposed via
 * `extraFontStylesheets` and CSS custom properties so switching data-theme
 * swaps all 4 font pairings cleanly without breaking offline/CI builds.
 */
export const fontInter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const fontSpaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const fontJetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const fontPlusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const fontGeistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const fontSyne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

export const fontManrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const fontInstrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-instrument-serif",
  display: "swap",
});

export const extraFontStylesheets = [
  "https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap",
] as const;

export const fontVariables = [
  fontInter.variable,
  fontSpaceGrotesk.variable,
  fontJetBrainsMono.variable,
  fontPlusJakartaSans.variable,
  fontGeistMono.variable,
  fontSyne.variable,
  fontManrope.variable,
  fontInstrumentSerif.variable,
].join(" ");

export const fontMeta = {
  sans: "Theme-driven body font (Inter / Manrope)",
  display: "Theme-driven display font (Space Grotesk / Plus Jakarta Sans / Syne / Instrument Serif)",
  mono: "Theme-driven mono font (JetBrains Mono / Geist Mono / Space Mono / IBM Plex Mono)",
} as const;

/**
 * Single source of truth for BobLabs visual tokens.
 * Swap palettes here to rebrand the entire site without touching /components.
 * Values are mirrored as CSS custom properties in app/globals.css.
 */
export interface ThemePalette {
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
  success: string;
  warning: string;
  destructive: string;
}

export const themeConfig = {
  defaultMode: "dark" as "light" | "dark",
  storageKey: "boblabs-theme",
  radius: {
    sm: "0.5rem",
    md: "0.75rem",
    lg: "1rem",
    xl: "1.5rem",
    pill: "9999px",
  },
  palettes: {
    light: {
      background: "#f8f9fa",
      surface: "#ffffff",
      surfaceElevated: "#f1f3f5",
      foreground: "#0f1419",
      muted: "#edf0f3",
      mutedForeground: "#53606e",
      border: "#e2e6ea",
      borderStrong: "#c8d0d8",
      accent: "#0d9488",
      accentHover: "#0f766e",
      accentForeground: "#ffffff",
      accentSubtle: "#e6f7f5",
      ring: "#0d9488",
      success: "#16a34a",
      warning: "#d97706",
      destructive: "#dc2626",
    },
    dark: {
      background: "#090b0f",
      surface: "#11151c",
      surfaceElevated: "#181e28",
      foreground: "#f4f6f8",
      muted: "#1c232e",
      mutedForeground: "#98a4b3",
      border: "#232b38",
      borderStrong: "#354154",
      accent: "#2dd4bf",
      accentHover: "#5eead4",
      accentForeground: "#042f2e",
      accentSubtle: "#0f2e2b",
      ring: "#2dd4bf",
      success: "#4ade80",
      warning: "#fbbf24",
      destructive: "#f87171",
    },
  } satisfies Record<"light" | "dark", ThemePalette>,
} as const;

export type ThemeMode = keyof typeof themeConfig.palettes;

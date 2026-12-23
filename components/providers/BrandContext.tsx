"use client";

import * as React from "react";
import { siteConfig } from "@/config/site.config";
import { themesConfig, type ThemeId } from "@/config/themes.config";
import { tonesConfig, type ToneId } from "@/config/tones.config";
import type { LogoVariant } from "@/components/brand/LogoVariants";

export interface BrandSelection {
  activeTheme: ThemeId;
  activeFontPairing: ThemeId;
  activeLogo: LogoVariant;
  activeTone: ToneId;
  tagline: string;
}

interface BrandContextValue {
  themeId: ThemeId;
  setThemeId: (id: ThemeId) => void;
  fontPairingId: ThemeId;
  setFontPairingId: (id: ThemeId) => void;
  logoVariant: LogoVariant;
  setLogoVariant: (variant: LogoVariant) => void;
  toneId: ToneId;
  setToneId: (id: ToneId) => void;
  tagline: string;
  setTagline: (value: string) => void;
  previewMode: boolean;
  setPreviewMode: (enabled: boolean) => void;
  resetToConfigDefaults: () => void;
  getActiveConfigJson: () => string;
}

const BrandContext = React.createContext<BrandContextValue | null>(null);

const PREVIEW_STORAGE_KEY = "boblabs-preview-config";

const DEFAULT_SELECTION: BrandSelection = {
  activeTheme: siteConfig.brand.activeTheme,
  activeFontPairing: siteConfig.brand.activeFontPairing,
  activeLogo: siteConfig.brand.activeLogo,
  activeTone: siteConfig.brand.activeTone,
  tagline: siteConfig.brand.tagline,
};

function applyThemeAttributes(themeId: ThemeId, fontPairingId: ThemeId) {
  const root = document.documentElement;
  root.setAttribute("data-theme", themeId);
  const fonts = themesConfig.themes[fontPairingId]?.fonts;
  if (fonts) {
    root.style.setProperty(
      "--theme-font-display",
      `var(${fonts.displayVar}), ui-sans-serif, system-ui, sans-serif`,
    );
    root.style.setProperty(
      "--theme-font-sans",
      `var(${fonts.bodyVar}), ui-sans-serif, system-ui, sans-serif`,
    );
    root.style.setProperty(
      "--theme-font-mono",
      `var(${fonts.monoVar}), ui-monospace, monospace`,
    );
  }
}

function clearInlineFontOverrides() {
  const root = document.documentElement;
  root.style.removeProperty("--theme-font-display");
  root.style.removeProperty("--theme-font-sans");
  root.style.removeProperty("--theme-font-mono");
}

export function BrandProvider({ children }: { children: React.ReactNode }) {
  const [selection, setSelection] = React.useState<BrandSelection>(DEFAULT_SELECTION);
  const [previewMode, setPreviewModeState] = React.useState(false);

  // Hydrate preview overrides ONLY when preview mode was explicitly saved by owner
  React.useEffect(() => {
    try {
      const raw = window.localStorage.getItem(PREVIEW_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as Partial<BrandSelection> & { previewMode?: boolean };
      if (!parsed.previewMode) return;

      const next: BrandSelection = {
        activeTheme:
          parsed.activeTheme && parsed.activeTheme in themesConfig.themes
            ? parsed.activeTheme
            : DEFAULT_SELECTION.activeTheme,
        activeFontPairing:
          parsed.activeFontPairing && parsed.activeFontPairing in themesConfig.themes
            ? parsed.activeFontPairing
            : DEFAULT_SELECTION.activeFontPairing,
        activeLogo:
          parsed.activeLogo &&
          ["wordmark", "monogram", "lens", "stamp"].includes(parsed.activeLogo)
            ? parsed.activeLogo
            : DEFAULT_SELECTION.activeLogo,
        activeTone:
          parsed.activeTone && parsed.activeTone in tonesConfig.presets
            ? parsed.activeTone
            : DEFAULT_SELECTION.activeTone,
        tagline:
          typeof parsed.tagline === "string" && parsed.tagline.trim().length > 0
            ? parsed.tagline
            : DEFAULT_SELECTION.tagline,
      };
      setPreviewModeState(true);
      setSelection(next);
      applyThemeAttributes(next.activeTheme, next.activeFontPairing);
    } catch {
      // ignore corrupted storage
    }
  }, []);

  const persist = React.useCallback((next: BrandSelection, enabled: boolean) => {
    try {
      if (enabled) {
        window.localStorage.setItem(
          PREVIEW_STORAGE_KEY,
          JSON.stringify({ ...next, previewMode: true }),
        );
      } else {
        window.localStorage.removeItem(PREVIEW_STORAGE_KEY);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const updateSelection = React.useCallback(
    (patch: Partial<BrandSelection>) => {
      setSelection((prev) => {
        const next = { ...prev, ...patch };
        applyThemeAttributes(next.activeTheme, next.activeFontPairing);
        setPreviewModeState(true);
        persist(next, true);
        return next;
      });
    },
    [persist],
  );

  const setPreviewMode = React.useCallback(
    (enabled: boolean) => {
      setPreviewModeState(enabled);
      if (enabled) {
        persist(selection, true);
        applyThemeAttributes(selection.activeTheme, selection.activeFontPairing);
      } else {
        persist(DEFAULT_SELECTION, false);
        setSelection(DEFAULT_SELECTION);
        document.documentElement.setAttribute("data-theme", DEFAULT_SELECTION.activeTheme);
        clearInlineFontOverrides();
      }
    },
    [persist, selection],
  );

  const resetToConfigDefaults = React.useCallback(() => {
    setSelection(DEFAULT_SELECTION);
    setPreviewModeState(false);
    persist(DEFAULT_SELECTION, false);
    document.documentElement.setAttribute("data-theme", DEFAULT_SELECTION.activeTheme);
    clearInlineFontOverrides();
  }, [persist]);

  const getActiveConfigJson = React.useCallback(() => {
    return JSON.stringify(
      {
        brand: {
          name: siteConfig.brand.name,
          tagline: selection.tagline,
          activeTheme: selection.activeTheme,
          activeFontPairing: selection.activeFontPairing,
          activeLogo: selection.activeLogo,
          activeTone: selection.activeTone,
        },
      },
      null,
      2,
    );
  }, [selection]);

  const value = React.useMemo<BrandContextValue>(
    () => ({
      themeId: selection.activeTheme,
      setThemeId: (id) => updateSelection({ activeTheme: id }),
      fontPairingId: selection.activeFontPairing,
      setFontPairingId: (id) => updateSelection({ activeFontPairing: id }),
      logoVariant: selection.activeLogo,
      setLogoVariant: (variant) => updateSelection({ activeLogo: variant }),
      toneId: selection.activeTone,
      setToneId: (id) => updateSelection({ activeTone: id }),
      tagline: selection.tagline,
      setTagline: (value) => updateSelection({ tagline: value }),
      previewMode,
      setPreviewMode,
      resetToConfigDefaults,
      getActiveConfigJson,
    }),
    [selection, previewMode, updateSelection, setPreviewMode, resetToConfigDefaults, getActiveConfigJson],
  );

  return <BrandContext.Provider value={value}>{children}</BrandContext.Provider>;
}

export function useBrand() {
  const ctx = React.useContext(BrandContext);
  if (!ctx) {
    throw new Error("useBrand must be used inside BrandProvider");
  }
  return ctx;
}

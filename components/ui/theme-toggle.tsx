"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { themeConfig, type ThemeMode } from "@/config/theme.config";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const [mode, setMode] = React.useState<ThemeMode>(themeConfig.defaultMode);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
    const root = document.documentElement;
    setMode(root.classList.contains("dark") ? "dark" : "light");
  }, []);

  const toggle = () => {
    const next: ThemeMode = mode === "dark" ? "light" : "dark";
    setMode(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    try {
      window.localStorage.setItem(themeConfig.storageKey, next);
    } catch {
      // ignore storage errors in restricted contexts
    }
  };

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={toggle}
      aria-label={mounted ? `Switch to ${mode === "dark" ? "light" : "dark"} theme` : "Toggle theme"}
    >
      {mounted && mode === "dark" ? (
        <Sun className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4" aria-hidden="true" />
      )}
    </Button>
  );
}

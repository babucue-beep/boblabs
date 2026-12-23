# Workflow 02 — Design System & Config Foundation

**Prerequisite:** User approval of `docs/tool-stack-decision.md`.

**Objective:** Establish the zero-rework `/config` foundation and Tailwind semantic token system so the entire BobLabs brand (theme, typography, SVG logos, tone) can be swapped without editing UI components.

## Steps
1. **Bootstrap `/config`:**
   - `config/site.config.ts` — identity (`Ram Bob` / `Ramesh Babu R`), GitHub (`babucue-beep`), email (`babucue@gmail.com`), phone (`+91 93458 73163`), URLs, SEO defaults, feature flags.
   - `config/theme.config.ts` — light/dark semantic color tokens, radii, elevation, spacing scale.
   - `config/fonts.config.ts` — `next/font/google` declarations with CSS variables bound to `<html>`.
   - `config/logos.config.tsx` — BobLabs inline SVG mark, wordmark, and monochrome variants using `currentColor`.
   - `config/tone.config.ts` — active copy tone selector and metadata.
2. **Wire Tailwind CSS & `globals.css`:**
   - Map CSS custom properties to semantic utility classes (`surface`, `foreground`, `muted`, `subtle`, `accent`, `accent-foreground`).
   - Add focus-ring defaults and smooth theme switching.
3. **Build Core UI Primitives (`/components/ui`):**
   - Install/scaffold approved primitives (e.g., Button, Card, Input, Badge, Dialog, Command/Combobox, ThemeToggle).
   - Ensure zero hardcoded colors, fonts, or copy.
4. **Build Motion Primitives (`/components/motion`):**
   - Global `<MotionProvider>` with `reducedMotion="user"`.
   - Reusable reveal, stagger, and shared-layout transition primitives.

## Deliverable
- Working `/config/*`, `globals.css`, `/components/ui/*`, `/components/motion/*`.
- Visual style-guide preview route (optional, dev-only or `/styleguide`) confirming theme toggle, typography scale, contrast, and SVG logo rendering.

## Gate
- Verify `tsc --noEmit` passes and zero raw hex codes or hardcoded brand strings exist in `/components`.

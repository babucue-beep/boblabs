# BobLabs — Antigravity Architecture & Orchestration Rules

> **Scope:** Flagship personal brand, applied AI lab, and interactive sales pitch site for **Ram Bob (Ramesh Babu R)** — GitHub: `babucue-beep` | Email: `babucue@gmail.com` | Phone: `+91 93458 73163`.
> **Mission:** Zero-rework, config-driven Next.js (App Router) + Tailwind CSS architecture. Every visual token, font, SVG brand mark, and content tone is swappable in `/config` and `/content` without touching UI components.

---

## 1. Non-Negotiable Architecture Rules

1. **Framework:** Next.js (App Router, TypeScript strict mode) + Tailwind CSS.
2. **Server-First:** Default to React Server Components (RSC). Add `'use client'` strictly to leaf components that require interactivity, state, browser APIs, or Framer Motion.
3. **Config-Driven Separation (Zero Hardcoding):**
   - **Never** hardcode hex colors, RGB/HSL values, font families, brand names, contact strings, social links, SVG logo paths, or copy inside `/components` or `/app`.
   - **Always** consume tokens from CSS variables mapped via Tailwind and typed registries in `/config`.
   - **Always** load narrative copy, case studies, tone presets, and `The Attic` MDX posts from `/content`.
4. **Canonical Directory Layout:**
   ```text
   /app               # App Router pages, layouts, metadata, OG routes, API routes
   /components        # Pure, config-consuming UI primitives & feature sections
     /ui              # Design-system primitives (buttons, cards, inputs, dialogs)
     /motion          # Reusable Framer Motion wrappers (respecting reduced-motion)
     /sections        # Page sections composed from /ui + /content
   /config            # Single source of truth for brand, theme, fonts, nav, routing
     site.config.ts   # Identity, contact details, SEO defaults, socials, feature flags
     theme.config.ts  # Semantic color palettes, radii, shadows, spacing tokens
     fonts.config.ts  # next/font definitions & CSS variable bindings
     logos.config.tsx # Inline SVG logo marks, wordmarks, favicon metadata
     routes.config.ts # Bottleneck router keywords, intents, and target routes/CTAs
     tone.config.ts   # Active voice/tone selector ("direct" | "executive" | "builder")
   /content           # Structured copy & MDX knowledge base
     /copy            # Typed JSON/TS copy dictionaries keyed by tone preset
     /attic           # MDX essays, teardowns, experiments, lab notes ("The Attic")
     /case-studies    # Structured applied-AI proof artifacts & metrics
   /lib               # Pure utilities (MDX loader, local search/router, analytics, cn)
   /docs              # Architecture decisions, tool stack, QA checklists
   /.antigravity      # Rules & 5-stage orchestration workflows
   ```
5. **Zero-Rework Guarantee:**
   - Rebranding the site (colors, typography, logo, voice tone, or contact details) must be possible by editing **only** `/config/*` and `/content/*`—zero edits inside `/components/*`.
   - Changing a dependency or tool requires updating `docs/tool-stack-decision.md` and obtaining explicit approval before installing packages.

---

## 2. Styling, Themes & Typography Rules

- Use **semantic design tokens** (`bg-surface`, `text-foreground`, `text-muted`, `border-subtle`, `bg-accent`, `text-accent-foreground`)—never raw Tailwind palette names like `bg-blue-600` or arbitrary hex values (`bg-[#0f172a]`) inside components.
- Support light/dark mode (or multiple curated theme presets) via CSS custom properties declared in `globals.css` and synchronized with `/config/theme.config.ts`.
- Fonts are declared **exclusively** in `/config/fonts.config.ts` using `next/font/google` (or `next/font/local`) and attached as CSS variables on `<html>`.
- SVG logos and brand marks live strictly in `/config/logos.config.tsx` and inherit `currentColor` so theme switching works automatically.

---

## 3. Content & Tone Engine Rules

- Every user-facing string (headlines, CTAs, search placeholders, empty states, footer notes) resolves through `/content/copy` using the active preset in `/config/tone.config.ts`.
- **The Attic** (knowledge hub / essays / AI lab notes) is authored in MDX under `/content/attic/` with validated frontmatter (`title`, `slug`, `date`, `summary`, `tags`, `bottleneckTags`, `status`, `featured`).
- Contact and identity fields (`Ram Bob`, `Ramesh Babu R`, `babucue-beep`, `babucue@gmail.com`, `+91 93458 73163`) are imported solely from `/config/site.config.ts`.

---

## 4. Motion, Accessibility & Performance Standards

- **Motion:** Respect `prefers-reduced-motion` globally via `<MotionConfig reducedMotion="user">`. Prefer GPU-composited properties (`transform`, `opacity`). Keep micro-interactions crisp (150–300ms).
- **Accessibility:** Semantic HTML5 landmarks, keyboard-navigable interactive elements, visible focus rings using semantic tokens, WCAG AA contrast minimum (4.5:1 body, 3:1 large text), meaningful `alt` text and `aria-*` attributes.
- **Performance:** Zero layout shift (CLS < 0.1), lazy-load below-the-fold heavy widgets, avoid large client-side JS bundles for features that can run in RSC or at build time (e.g., MDX compilation, bottleneck index precomputation).

---

## 5. Interactive Bottleneck Search Bar Rule

- The flagship `"What's the bottleneck in your business today?"` bar must work **locally with zero mandatory API key or paid LLM call per keystroke**.
- Combine deterministic keyword/synonym weighting with optional fuzzy/BM25/TF-IDF client-side scoring against `/config/routes.config.ts` and `/content/attic` + `/content/case-studies`.
- Optional future semantic upgrade (e.g., precomputed embeddings or serverless AI fallback) must remain behind a clean adapter interface in `/lib/router/` and a feature flag in `/config/site.config.ts`.

---

## 6. Workflow & Approval Gates

1. Follow `.antigravity/workflows/` in order (`01` → `05`).
2. **Stop for explicit user approval** after `01-tool-scout` (`docs/tool-stack-decision.md`) before installing npm packages.
3. No unrequested paid services, API keys, or third-party lock-in without user sign-off.
4. Before declaring any phase done, verify TypeScript types, build output, and link/config integrity.

---

## 7. Security & Hygiene

- Never commit secrets, `.env` files, or API keys. Provide `.env.example` documenting optional keys only.
- Validate all external URLs, MDX frontmatter, and form inputs with `zod` (or equivalent schema validator).
- Do not inject unsanitized HTML (`dangerouslySetInnerHTML`) except through vetted MDX/static compilers.

# Workflow 04 — Site Builder

**Prerequisite:** Completion of `03-content-engine`.

**Objective:** Assemble the flagship **BobLabs** interactive sales pitch site, personal brand presence, and `The Attic` knowledge hub using only `/config`, `/content`, and `/components`.

## Core Pages & Flows
1. **Home / Flagship Pitch (`/`):**
   - Crisp Hero with Ram Bob / BobLabs positioning, logo from `logos.config.tsx`, and copy from active tone preset.
   - Interactive **`"What's the bottleneck in your business today?"`** search & routing bar with instant ranked suggestions, quick-select chips, and smooth Framer Motion result transitions.
   - Applied AI capabilities & proof/case-study cards.
   - Featured notes from `The Attic`.
   - Direct conversion section (email, phone, GitHub from `site.config.ts`).
2. **`The Attic` (`/attic` & `/attic/[slug]`):**
   - Filterable archive by tag/bottleneck category.
   - Clean reading layout with prose styling, syntax-highlighted code blocks, reading time, and sticky TOC.
3. **Case Studies / Lab (`/work` & `/work/[slug]`):**
   - Deep-dive interactive pitch artifacts showing problem → architecture → outcome.
4. **About / Contact (`/about` or integrated drawer/page):**
   - Ram Bob (`Ramesh Babu R`) bio, applied AI philosophy, and frictionless contact CTAs.
5. **Dynamic OG Images (`/app/opengraph-image.tsx` & route-level OG):**
   - Generate crisp 1200×630 PNG social cards powered by `site.config.ts` and `theme.config.ts`.
6. **Analytics Integration (`/lib/analytics`):**
   - Privacy-friendly script + lightweight event wrapper (`trackBottleneckQuery`, `trackCaseStudyOpen`, `trackContactClick`).

## Gate
- Every page renders via RSC where possible; zero hardcoded brand/theme values; responsive on mobile, tablet, and desktop; smooth keyboard and motion UX.

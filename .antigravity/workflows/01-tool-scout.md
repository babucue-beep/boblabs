# Workflow 01 — Tool Scout

**Objective:** Research, evaluate, and recommend a modern, mostly free-tier tool stack for **BobLabs** before installing any dependencies.

## Required Evaluation Areas
1. **UI Components & Styling Primitives:** Accessible, copy-own or lightweight React primitives that pair cleanly with Tailwind CSS and CSS-variable themes.
2. **Motion & Transitions:** Framer Motion setup (bundle size, App Router compatibility, reduced-motion support, page/layout transitions).
3. **MDX Content Engine (`The Attic`):** File-based MDX authoring, frontmatter validation, syntax highlighting, TOC generation, and zero-runtime-bloat compilation for Next.js App Router.
4. **Local Keyword / Semantic Routing:** Client-side / build-time search & intent routing for the flagship `"What's the bottleneck in your business today?"` bar (zero paid API cost per keystroke, instant UX, extensible to embeddings later).
5. **Analytics:** Privacy-first, lightweight, free-tier analytics compatible with Next.js App Router (plus optional custom bottleneck-query event tracking).
6. **OG Image Generation:** Dynamic, brand-consistent Open Graph images pulling directly from `/config` theme/brand tokens.

## Selection Criteria
- **Free-tier first:** Zero mandatory recurring cost to launch and scale early traffic.
- **Zero-rework / Config-driven:** Must integrate cleanly with `/config` tokens and `/content` data without hardcoding.
- **Maintenance & DX:** Actively maintained, strong TypeScript support, clean Next.js App Router compatibility.
- **Performance:** Minimal client JS footprint; prefer build-time or Edge/RSC execution.

## Deliverable
- Write `docs/tool-stack-decision.md` containing:
  - Executive summary table (category, primary pick, runner-up, license/pricing tier, why it wins)
  - Detailed rationale per category
  - Proposed npm dependencies list (runtime vs. dev)
  - Optional future upgrades behind feature flags
  - Clear **Approval Gate** checklist

## Gate
**STOP** after saving `docs/tool-stack-decision.md` and wait for explicit user approval before running `npm install` or scaffolding packages.

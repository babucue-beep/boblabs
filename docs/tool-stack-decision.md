# BobLabs — Tool Stack Decision (`01-tool-scout`)

> **Status:** ✅ **Approved** — Proceeding with `02-design-system` installation and config foundation.
> **Prepared for:** Ram Bob (Ramesh Babu R) — `babucue-beep` | `babucue@gmail.com` | `+91 93458 73163`
> **Architecture Goal:** Zero-rework, config-driven Next.js (App Router, TypeScript) + Tailwind CSS site with a mostly free-tier, low-bundle, actively maintained stack.

---

## Executive Summary

| Category | Primary Recommendation | Runner-Up | Cost / Tier | Why It Wins for BobLabs |
| :--- | :--- | :--- | :--- | :--- |
| **UI Components** | **shadcn/ui** (Radix UI primitives) + **lucide-react** + **cva** + **cmdk** | Headless UI / Base UI | Free / MIT | Copy-own source lives in `/components/ui`, natively uses CSS custom properties (perfect for `/config/theme.config.ts`), zero runtime theme lock-in, accessible out of the box. |
| **Motion & Transitions** | **`motion`** (`motion/react`) with `<LazyMotion features={domAnimation}>` | `framer-motion` (alias) | Free / MIT | Official successor to Framer Motion (v15+, React 19 & App Router ready). `<LazyMotion>` trims client JS; `<MotionConfig reducedMotion="user">` enforces accessibility globally. |
| **MDX Content (`The Attic`)** | **Content Collections** (`@content-collections/core` + `@content-collections/next`) + **Shiki** (`rehype-pretty-code`) | Velite / `@next/mdx` | Free / MIT | Actively maintained Contentlayer successor with Zod-powered frontmatter validation, full TypeScript types, build-time compilation, and zero CMS cost. |
| **Bottleneck Search & Routing** | **`minisearch`** + custom intent/synonym weights in `/config/routes.config.ts` | `fuse.js` (ultra-light ~4 KB) | Free / MIT | Tiny zero-dependency engine with field boosting, prefix search, fuzzy typo tolerance, and instant local scoring (< 10 ms). Zero API cost per keystroke. |
| **Analytics** | **Umami Cloud** (Hobby free tier) via `/lib/analytics.ts` adapter | Cloudflare Web Analytics / Vercel Web Analytics | Free (100k events/mo, 1 site) | Privacy-first, cookie-free, works on *any* host (not locked to Vercel), and supports custom events (`trackBottleneckQuery`, `trackContactClick`). |
| **OG Image Generation** | **Built-in `next/og` (`ImageResponse`)** | `@vercel/og` (standalone) | Free (built into Next.js) | Zero extra dependencies. Reads brand name, tagline, and colors directly from `/config/site.config.ts` and `/config/theme.config.ts` at build/request time. |

---

## Detailed Evaluation by Category

### 1. UI Components & Styling Primitives
- **Primary:** **shadcn/ui** (built on **Radix UI**), **`class-variance-authority`**, **`clsx`**, **`tailwind-merge`**, **`lucide-react`**, and **`cmdk`** (for keyboard-navigable bottleneck command palette UX).
- **Why:**
  - Components are copied into `/components/ui`, so we can strictly enforce `.antigravity/rules.md` (semantic CSS variables only, zero hardcoded hex colors or brand strings).
  - Full WAI-ARIA keyboard & screen-reader support via Radix primitives.
  - `lucide-react` is tree-shakable and pairs cleanly with `currentColor` theming.
- **Runner-up:** *Headless UI* or *Base UI* — viable, but shadcn/ui gives faster velocity with Tailwind CSS and a larger ecosystem of accessible patterns.

### 2. Framer Motion Transitions (`motion`)
- **Primary:** **`motion`** (importing from `motion/react`), wrapped globally in:
  ```tsx
  <LazyMotion features={domAnimation}>
    <MotionConfig reducedMotion="user">{children}</MotionConfig>
  </LazyMotion>
  ```
- **Why:**
  - `motion` is the actively maintained independent package for Framer Motion (same API, full React 18/19 + Next.js App Router support).
  - Using `LazyMotion` with `m.*` components keeps the animation runtime lean and avoids layout shift (CLS = 0).
  - Isolating motion inside `/components/motion/*` keeps page components Server Components by default.
- **Note:** Avoid installing both `motion` and `framer-motion` directly to prevent duplicate intent; `motion` is the modern import path (`motion/react`).

### 3. MDX Content Engine (`The Attic`)
- **Primary:** **Content Collections** (`@content-collections/core`, `@content-collections/next`, `@content-collections/mdx`) + **`zod`** + **`remark-gfm`** + **`rehype-slug`** + **`rehype-autolink-headings`** + **`rehype-pretty-code`** (powered by **`shiki`**).
- **Why:**
  - Strong type safety: every essay/lab note in `/content/attic/*.mdx` is validated against a strict Zod schema at build time (`title`, `slug`, `date`, `summary`, `tags`, `bottleneckTags`, `status`, `featured`).
  - Zero external CMS fees; version-controlled right in GitHub (`babucue-beep`).
  - Shiki produces crisp build-time syntax highlighting with dual light/dark themes and zero client-side highlighter JS.
- **Runner-up:** *Velite* (also Zod-based and great, slightly smaller Next.js ecosystem integration) or raw `@next/mdx` (simpler, but lacks built-in collection querying and frontmatter validation).

### 4. Local Keyword / Semantic Routing (`"What's the bottleneck in your business today?"`)
- **Primary:** **`minisearch`** + deterministic synonym/intent layer in `/config/routes.config.ts` (all behind a clean adapter in `/lib/router/`).
- **Why:**
  - Works 100% locally with **zero API keys and zero per-keystroke latency/cost**.
  - Supports **field-level boosting** (e.g., `bottleneckKeywords` > `title` > `tags` > `summary`), **prefix matching** (search-as-you-type), and **fuzzy matching** (typo resilience).
  - Indexes three unified sources generated at build time:
    1. Business bottleneck intents & service routes (`/config/routes.config.ts`)
    2. Case studies (`/content/case-studies`)
    3. `The Attic` MDX notes (`/content/attic`)
- **Runner-up:** **`fuse.js`** (~4 KB gzipped) — smaller bundle, slightly weaker multi-term relevance ranking than `minisearch`.
- **Optional Future Upgrade (Feature-Flagged):** **`@orama/orama`** (~22 KB) for hybrid keyword + vector search using precomputed build-time embeddings, or an opt-in server route for LLM synthesis.

### 5. Analytics (Privacy-First, Free Tier)
- **Primary:** **Umami Cloud (Hobby Free Tier)** wrapped in `/lib/analytics.ts`.
  - **Free tier:** Up to **100,000 events/month**, 1 website, 6-month retention, **cookie-free** (no intrusive GDPR banner required).
  - **Key advantage for BobLabs:** Supports custom events (`bottleneck_search`, `bottleneck_route_selected`, `attic_post_read`, `contact_clicked`) so Ram Bob can see *which business bottlenecks visitors actually type*.
  - Self-hosting Umami is also free/MIT later if traffic outgrows the Hobby tier.
- **Runner-ups:**
  - **Cloudflare Web Analytics** (free, unlimited pageviews, no custom event funnels).
  - **Vercel Web Analytics** (free Hobby tier, easiest zero-config setup if hosted on Vercel, though locked to Vercel).
- **Config safeguard:** `/lib/analytics.ts` checks `siteConfig.features.analytics` and silently no-ops in local dev or when env vars are unset.

### 6. OG Image Generation
- **Primary:** **Built-in `next/og` (`ImageResponse` via Satori)** inside `/app/opengraph-image.tsx` and `/app/attic/[slug]/opengraph-image.tsx`.
- **Why:**
  - Zero extra npm dependencies and zero third-party SaaS bills.
  - Dynamically renders crisp `1200×630` PNG social preview cards pulling brand name, colors, and taglines straight from `/config/site.config.ts` and `/config/theme.config.ts`.
  - Consistent visual identity across LinkedIn, X/Twitter, WhatsApp, and Slack shares.

---

## Proposed Dependency Manifest (For Approval)

> **Not installed yet.** Once approved, these will be installed during Workflow `02-design-system` / `03-content-engine`.

### Core Runtime Dependencies
- `next`, `react`, `react-dom` (App Router baseline)
- `clsx`, `tailwind-merge`, `class-variance-authority`
- `lucide-react` (icons)
- `cmdk` (command/search bar UX)
- `@radix-ui/react-dialog`, `@radix-ui/react-slot` (plus any additional primitives needed by shadcn/ui components)
- `motion` (`motion/react` animations)
- `minisearch` (local bottleneck search & routing)
- `zod` (config, form & content schema validation)
- `@content-collections/core`, `@content-collections/next`, `@content-collections/mdx` (MDX engine)
- `remark-gfm`, `rehype-slug`, `rehype-autolink-headings`, `rehype-pretty-code`, `shiki` (MDX prose & code highlighting)

### Dev Dependencies
- `typescript`, `@types/node`, `@types/react`, `@types/react-dom`
- `tailwindcss`, `@tailwindcss/postcss` (or `postcss` + `autoprefixer` per chosen Tailwind version)
- `eslint`, `eslint-config-next`

### Optional (Zero-Package / Env-Only)
- **Umami Cloud** script tag injected via `NEXT_PUBLIC_UMAMI_WEBSITE_ID` (optional)
- **Google Fonts** loaded via built-in `next/font/google` in `/config/fonts.config.ts`
- **OG Images** generated via built-in `next/og`

---

## Approval Gate

Before I scaffold Next.js or install any packages, please confirm:

1. **Approve the primary stack** above (`shadcn/ui` + `motion` + `Content Collections` + `minisearch` + `Umami Cloud` + `next/og`), **or** tell me any swaps you prefer (e.g., `fuse.js` over `minisearch`, `Cloudflare`/`Vercel Analytics` over `Umami`, or `Velite` over `Content Collections`).
2. **Hosting preference** (e.g., **Vercel** or **Google Cloud Run** — helpful for analytics & deploy configuration in `05-qa-deploy`).
3. **Green light** to proceed to **`02-design-system`** and install dependencies.

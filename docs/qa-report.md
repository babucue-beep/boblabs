# BobLabs — Final QA & Deployment Report

> **Date:** December 23, 2026
> **Status:** ✅ **Ready to Ship** — Zero TypeScript, ESLint, or MDX compilation errors.
> **Owner:** Ram Bob (Ramesh Babu R) — `babucue-beep/boblabs` → `https://boblabs.vercel.app`

---

## 1. Dependencies & Content Audit

| Item | Status | Details |
| :--- | :---: | :--- |
| **Next.js (App Router) + TS + Tailwind v4** | ✅ Installed | `next@15.5.31`, React 19, strict TypeScript, Tailwind CSS v4 |
| **`gray-matter` & `next-mdx-remote`** | ✅ Installed | Added and wired into canonical [`lib/mdx.ts`](file:///home/antigravity/lib/mdx.ts) |
| **`content/projects/*.mdx`** | ✅ Verified | `cleardeed.mdx`, `haulix.mdx`, `scholara-x.mdx`, `cadastral.mdx` |
| **`content/attic/*.mdx`** | ✅ Verified | **6** reverse-chronological notes with inline YAML tag arrays (`#learnings`, `#debug-logs`, `#rabbit-holes`, `#boblabs`, `#cleardeed`, `#haulix`, `#ocr`, etc.) |
| **`content/updates/*.mdx`** | ✅ Verified | **3** Dec 2026 entries (`2026-12-22-foundation.mdx`, `2026-12-23-design-system.mdx`, `2026-12-23-content-seed.mdx`) |

---

## 2. Core Pages & Architecture Verification

- **`app/layout.tsx`:** Calls `themeToCssVars(activeTheme)` and applies all CSS variables + Google Font pairing from `config/themes.config.ts` directly onto `<html>`. Zero floating theme, font, logo, or tone switchers exist on any public route.
- **`app/page.tsx`:** Clean curiosity-first landing page with `<ProblemRouter />`, featured builds grid, **The Attic**, and **Founder Brief / Pitch** cards.
- **`app/projects/[slug]/page.tsx`:** Statically generated (`generateStaticParams`) case studies for `cleardeed`, `haulix`, `scholara-x`, and `cadastral`.
- **`app/attic/page.tsx`:** Reads all `.mdx` files from `content/attic/` via `lib/mdx.ts` (`gray-matter`), sorted reverse-chronologically, with client-side tag filter pills.
- **`app/updates/page.tsx`:** Reverse-chronological Tech Updates / Now log backed by `content/updates/*.mdx`.
- **`app/pitch/page.tsx`:** Founder Brief & VC/collaboration pitch pulling copy from `config/tones.config.ts` and direct Email, WhatsApp, and GitHub links from `config/site.config.ts`.

---

## 3. Hidden Control Panel (`/control`) Security Audit

| Guard | Status | Details |
| :--- | :---: | :--- |
| **`middleware.ts` passcode gate** | ✅ Pass | Protects `/control/:path*` (except `/control/login`) via `boblabs_control` HttpOnly cookie compared against `process.env.BOBLABS_CONTROL_KEY`; fails closed when unset. Sets `X-Robots-Tag: noindex, nofollow, noarchive`. |
| **`/api/control/login` (`POST`/`DELETE`)** | ✅ Pass | Accepts `{ key }`, sets 7-day HttpOnly cookie, and clears on `DELETE`. |
| **`app/control/layout.tsx` metadata** | ✅ Pass | Exports `robots: { index: false, follow: false }`. |
| **Navigation & `sitemap.xml` exclusion** | ✅ Pass | Verified `HIDDEN_CONTROL_CLEAN` and `SITEMAP_EXCLUDED_OK`. Disallowed in `app/robots.ts`. |

---

## 4. WCAG 2.1 Dark-Mode Contrast Audit (All 4 Themes)

| Theme | `fg` / `bg` | `muted` / `bg` | `muted` / `surface` | `accent` / `bg` | `accentFg` / `accent` | Grade |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Obsidian Copper** | `18.10:1` | `7.76:1` | `7.29:1` | `6.24:1` | `6.24:1` | **AA+** (AAA body) |
| **Midnight Violet** | `18.02:1` | `7.74:1` | `7.32:1` | `4.71:1` | `4.71:1` | **AA** (AAA body) |
| **Carbon Volt** | `18.97:1` | `7.85:1` | `7.30:1` | `10.32:1` | `10.32:1` | **AAA** |
| **Warm Editorial Dark** | `17.02:1` | `7.88:1` | `7.34:1` | `6.45:1` | `6.45:1` | **AA+** (AAA body) |

---

## 5. Production Build Snapshot (`npm run build`)

`npx tsc --noEmit && npm run build` completed cleanly (**exit code `0`**, **19/19 routes + Middleware `34.2 kB`**):

| Route | Type | Size | First Load JS |
| :--- | :---: | :---: | :---: |
| `/` | Static | `3.14 kB` | `115 kB` |
| `/attic` | Static | `11.2 kB` | `120 kB` |
| `/pitch` | Static | `165 B` | `106 kB` |
| `/updates` | Static | `139 B` | `103 kB` |
| `/styleguide` | Static | `13.3 kB` | `143 kB` |
| `/control` | Static | `3.54 kB` | `116 kB` |
| `/control/login` | Static | `2.24 kB` | `105 kB` |
| `/api/control/login` | Dynamic | `139 B` | `103 kB` |
| `/api/control/logout` | Dynamic | `139 B` | `103 kB` |
| `/projects/cleardeed` | SSG | `165 B` | `106 kB` |
| `/projects/haulix` | SSG | `165 B` | `106 kB` |
| `/projects/scholara-x` | SSG | `165 B` | `106 kB` |
| `/projects/cadastral` | SSG | `165 B` | `106 kB` |
| `/opengraph-image` | Static | `139 B` | `103 kB` |
| `/sitemap.xml` | Static | `139 B` | `103 kB` |
| `/robots.txt` | Static | `139 B` | `103 kB` |

---

## 6. Deploy to Vercel (`boblabs.vercel.app`) & Set `BOBLABS_CONTROL_KEY`

### Step 1 — Push to GitHub (`babucue-beep/boblabs`)
```bash
git init
git add .
git commit -m "feat: BobLabs flagship site, MDX content engine, and hidden /control cPanel"
git branch -M main
git remote add origin https://github.com/babucue-beep/boblabs.git
git push -u origin main
```

### Step 2 — Import & Name Project in Vercel
1. Go to [vercel.com/new](https://vercel.com/new) signed in as **`babucue-beep`**.
2. Import **`babucue-beep/boblabs`** (Framework: **Next.js**, default Build/Output settings).
3. Set the Project Name to **`boblabs`** so the production domain is **`boblabs.vercel.app`**.

### Step 3 — Configure Environment Variables (Required for `/control`)
In **Vercel → Project Settings → Environment Variables**, add:
- **`BOBLABS_CONTROL_KEY`** = *(a strong private passcode — required to unlock `/control`)*
- **`NEXT_PUBLIC_SITE_URL`** = `https://boblabs.vercel.app`
- *(Optional)* **`NEXT_PUBLIC_UMAMI_WEBSITE_ID`** = *(your Umami Cloud Hobby free-tier ID)*

For local development, add `BOBLABS_CONTROL_KEY=your-local-passcode` to `.env.local` (already gitignored).

### Step 4 — Deploy & Verify
1. Click **Deploy**.
2. Smoke-test:
   - `https://boblabs.vercel.app/` (clean public hero + bottleneck search bar, zero switchers)
   - `https://boblabs.vercel.app/projects/cleardeed`, `/projects/haulix`, `/projects/scholara-x`, `/projects/cadastral`
   - `https://boblabs.vercel.app/attic` (filter tags), `/updates`, `/pitch`
   - `https://boblabs.vercel.app/control` (redirects to `/control/login`, unlocks with `BOBLABS_CONTROL_KEY`)
   - `https://boblabs.vercel.app/sitemap.xml` (no `/control`) and `/opengraph-image` (1200×630 PNG)

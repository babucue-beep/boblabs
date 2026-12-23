# Workflow 05 — QA & Deploy

**Prerequisite:** Completion of `04-site-builder`.

**Objective:** Validate quality, accessibility, performance, SEO, config-swap integrity, and ship BobLabs safely.

## Verification Checklist
1. **Static & Build Checks:**
   - `npx tsc --noEmit` (zero type errors)
   - `npm run lint` (zero lint errors)
   - `npm run build` (clean production build, static generation of `The Attic` routes verified)
2. **Zero-Rework Audit:**
   - Confirm no raw hex colors, hardcoded fonts, or hardcoded contact details (`babucue@gmail.com`, `+91 93458 73163`) appear inside `/components` or `/app`.
   - Test swapping active tone in `config/tone.config.ts` and toggling theme mode.
3. **Functional QA:**
   - Test `"What's the bottleneck in your business today?"` bar with exact keywords, fuzzy typos, empty queries, and keyboard navigation (ArrowUp/Down, Enter, Escape).
   - Verify all `The Attic` MDX posts render with valid syntax highlighting and TOC links.
   - Confirm OG image endpoints return valid `1200×630` PNG images.
   - Confirm contact links (`mailto:`, `tel:`, GitHub) resolve accurately from `site.config.ts`.
4. **Accessibility & Performance:**
   - Check keyboard focus states, heading hierarchy, color contrast (WCAG AA), and `prefers-reduced-motion`.
   - Confirm Core Web Vitals targets (minimal client JS, zero CLS).
5. **SEO & Metadata:**
   - Verify `sitemap.ts`, `robots.ts`, canonical URLs, Open Graph tags, and Twitter card tags.
6. **Deployment:**
   - Push to GitHub (`babucue-beep`) and deploy to chosen host (e.g., Vercel or Google Cloud Run) after user confirmation.
   - Configure analytics environment variables (if applicable) and verify live production URLs + OG previews.

## Deliverable
- `docs/qa-report.md` summarizing check results, Lighthouse/CWV notes, and live deployment status.

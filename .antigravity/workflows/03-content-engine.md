# Workflow 03 — Content Engine (`The Attic` & Tone System)

**Prerequisite:** Completion of `02-design-system`.

**Objective:** Build the strictly typed content layer, tone-switching dictionary, structured case studies, MDX engine for **The Attic**, and the local routing index for the bottleneck search bar.

## Steps
1. **Tone-Driven Copy Dictionary (`/content/copy`):**
   - Define typed schemas for Hero, Value Props, Bottleneck Search prompts, Services/Offers, About (`Ram Bob`), Contact CTAs, and Footer.
   - Author initial tone presets (e.g., `direct`, `executive`, `builder`) selectable via `config/tone.config.ts`.
2. **Case Studies (`/content/case-studies`):**
   - Create typed schema (problem, bottleneck tags, intervention, measured outcome, stack, visual/artifact link).
   - Seed initial applied-AI proof artifacts for Ram Bob / BobLabs.
3. **`The Attic` MDX Pipeline (`/content/attic` + `/lib/mdx`):**
   - Define frontmatter schema (`title`, `slug`, `date`, `summary`, `tags`, `bottleneckTags`, `readingTime`, `status`, `featured`).
   - Implement build-time / RSC loader with syntax highlighting and automatic TOC extraction.
   - Validate all MDX frontmatter at build time (fail fast on missing fields).
4. **Bottleneck Router Index (`/config/routes.config.ts` + `/lib/router`):**
   - Map real business bottlenecks (lead gen, ops automation, reporting, support triage, AI readiness, product prototyping, etc.) to recommended BobLabs solutions, case studies, `The Attic` posts, and CTAs.
   - Build pure local scoring engine combining synonym/keyword boosts with fuzzy/BM25 matching.

## Deliverable
- Typed copy dictionaries, seed MDX entries in `/content/attic/`, validated case studies, and tested `/lib/router` module returning ranked results in < 10ms locally.

## Gate
- Schema validation passes for all content and MDX files; changing `tone.config.ts` switches site voice cleanly with zero component edits.

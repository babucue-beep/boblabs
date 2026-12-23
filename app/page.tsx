import Link from 'next/link';
import { siteConfig } from '@/config/site.config';
import { tones, defaultToneId } from '@/config/tones.config';
import { ProblemRouter } from '@/components/search/ProblemRouter';

interface BuildCard {
  slug: string;
  title: string;
  tagline: string;
  status: string;
  summary: string;
  stack: string[];
  liveUrl?: string;
}

const FEATURED_BUILDS: BuildCard[] = [
  {
    slug: 'cleardeed',
    title: 'ClearDeed',
    tagline: 'AI property title verification & document intelligence',
    status: 'Live · Scoping V2',
    summary:
      'Parses Tamil & English EC, Sale Deed, and TSLR/Patta scans into Parent-Deed chains, discrepancy flags, and PII-free buyer share links.',
    stack: ['FastAPI', 'Gemini API', 'Supabase', 'Next.js'],
    liveUrl: siteConfig.urls.cleardeed,
  },
  {
    slug: 'haulix',
    title: 'Haulix',
    tagline: 'Commercial truck fleet management & Gemini OCR',
    status: 'Live',
    summary:
      'Extracts structured data from crumpled diesel slips, toll receipts, and LR/Bilty docs with fuel-vs-km anomaly checks.',
    stack: ['Next.js', 'FastAPI', 'Gemini OCR', 'Supabase'],
  },
  {
    slug: 'scholara-x',
    title: 'Scholara X & Co-Lab',
    tagline: 'CBSE Class 10 interactive exam drills & cheat sheets',
    status: 'Live',
    summary:
      '57 chapters across 6 subjects with Assertion-Reason drills, Mistake Mirror tracking, and printable 1-page Night-Before Cheat Sheets.',
    stack: ['Next.js', 'Supabase', 'Playwright', 'Vercel'],
    liveUrl: siteConfig.urls.scholaraX,
  },
  {
    slug: 'cadastral',
    title: 'Chennai Cadastral Survey Pipeline',
    tagline: 'Historical-to-real-time land & registry mapping',
    status: 'Pilot Corridor',
    summary:
      'Piloting the Kilpauk–Purasaiwalkam corridor, uniting TSLR extracts and TNREGINET encumbrance records across PostGIS and Neo4j.',
    stack: ['PostGIS', 'Neo4j', 'Python', 'PostgreSQL'],
  },
];

export default function HomePage() {
  const copy = tones[defaultToneId];

  return (
    <div
      style={{
        backgroundColor: 'var(--bg-canvas)',
        color: 'var(--text-primary)',
        fontFamily: 'var(--font-body)',
      }}
    >
      {/* Hero + Curiosity Entry Search Bar */}
      <section className="mx-auto max-w-4xl px-6 pt-20 pb-20 text-center sm:pt-28 sm:pb-24">
        <h1
          className="text-4xl font-bold tracking-tight sm:text-6xl leading-[1.1]"
          style={{
            fontFamily: 'var(--font-display)',
            color: 'var(--text-primary)',
          }}
        >
          {copy.hero.headline}
        </h1>

        {(siteConfig.tagline as string) &&
          !(siteConfig.tagline as string).includes('EDITABLE_TAGLINE_PLACEHOLDER') &&
          (siteConfig.tagline as string) !== 'Tagline goes here' && (
            <p
              className="mt-4 font-mono text-xs uppercase tracking-widest"
              style={{
                color: 'var(--accent)',
                fontFamily: 'var(--font-mono)',
              }}
            >
              {siteConfig.tagline}
            </p>
          )}

        <p
          className="mx-auto mt-5 max-w-2xl text-base leading-relaxed sm:text-lg"
          style={{ color: 'var(--text-secondary)' }}
        >
          {copy.hero.subheadline}
        </p>

        {/* Diagnostic Search Bar */}
        <div className="mt-10">
          <ProblemRouter toneId={defaultToneId} />
        </div>
      </section>

      {/* Proven Solutions / Builds Grid */}
      <section
        id="builds"
        className="mx-auto max-w-6xl scroll-mt-20 border-t px-6 py-20"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              className="text-2xl font-bold tracking-tight sm:text-3xl"
              style={{
                fontFamily: 'var(--font-display)',
                color: 'var(--text-primary)',
              }}
            >
              {copy.sections.buildsTitle}
            </h2>
            <p
              className="mt-2 text-sm"
              style={{ color: 'var(--text-secondary)' }}
            >
              {copy.sections.buildsSubtitle}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {FEATURED_BUILDS.map((build) => (
            <article
              key={build.slug}
              className="group flex flex-col justify-between rounded-2xl border p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="font-mono text-[10px] uppercase tracking-wider"
                    style={{
                      color: 'var(--accent)',
                      fontFamily: 'var(--font-mono)',
                    }}
                  >
                    {build.status}
                  </span>
                  {build.liveUrl && (
                    <a
                      href={build.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[11px] underline underline-offset-4 hover:opacity-80"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Live ↗
                    </a>
                  )}
                </div>

                <h3
                  className="mt-3 text-xl font-bold tracking-tight"
                  style={{
                    fontFamily: 'var(--font-display)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {build.title}
                </h3>
                <p
                  className="mt-1 text-xs"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {build.tagline}
                </p>

                <p
                  className="mt-4 text-sm leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {build.summary}
                </p>
              </div>

              <div
                className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-4"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div className="flex flex-wrap gap-1.5">
                  {build.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border px-2 py-0.5 font-mono text-[10px]"
                      style={{
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-secondary)',
                        fontFamily: 'var(--font-mono)',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/projects/${build.slug}`}
                  className="text-xs font-medium transition group-hover:translate-x-0.5"
                  style={{ color: 'var(--accent)' }}
                >
                  Read case study →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Secondary Rooms: The Attic & Founder Pitch */}
      <section
        className="mx-auto max-w-6xl border-t px-6 py-20"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* The Attic Card */}
          <Link
            href="/attic"
            className="group rounded-2xl border p-8 transition hover:border-[var(--accent)]"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <span
              className="font-mono text-[11px] uppercase tracking-wider"
              style={{
                color: 'var(--text-muted)',
                fontFamily: 'var(--font-mono)',
              }}
            >
              Scratch-Notes Diary
            </span>
            <h2
              className="mt-2 text-2xl font-bold tracking-tight"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {copy.sections.atticTitle}
            </h2>
            <p
              className="mt-2 text-sm leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              {copy.sections.atticSubtitle}
            </p>
            <span
              className="mt-6 inline-block text-xs font-medium transition group-hover:translate-x-0.5"
              style={{ color: 'var(--accent)' }}
            >
              Browse notes →
            </span>
          </Link>

          {/* Founder Brief / Pitch Card */}
          <Link
            href="/pitch"
            className="group rounded-2xl border p-8 transition hover:border-[var(--accent)]"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <span
              className="font-mono text-[11px] uppercase tracking-wider"
              style={{
                color: 'var(--text-muted)',
                fontFamily: 'var(--font-mono)',
              }}
            >
              Founder &amp; Collab
            </span>
            <h2
              className="mt-2 text-2xl font-bold tracking-tight"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {copy.sections.pitchTitle}
            </h2>
            <p
              className="mt-2 text-sm leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              {copy.founderBrief.callout}
            </p>
            <span
              className="mt-6 inline-block text-xs font-medium transition group-hover:translate-x-0.5"
              style={{ color: 'var(--accent)' }}
            >
              Read the brief →
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}

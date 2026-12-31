'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { siteConfig } from '@/config/site.config';
import { tones, defaultToneId, type ToneId } from '@/config/tones.config';
import { useBrand } from '@/components/providers/BrandContext';

export interface ProjectRoute {
  slug: string;
  title: string;
  tagline: string;
  problem: string;
  solution: string;
  stack: string[];
  keywords: string[];
  liveUrl?: string;
  href: string;
}

const PROJECT_ROUTES: ProjectRoute[] = [
  {
    slug: 'cleardeed',
    title: 'ClearDeed',
    tagline: 'AI property title verification & document intelligence',
    problem:
      'Property title checks are buried in dense Tamil/English EC, Sale Deed, and TSLR/Patta scans with hidden mortgage gaps.',
    solution:
      'Extracts structured data with Gemini, maps Parent-Deed chains, flags discrepancies, and generates PII-free buyer share links.',
    stack: ['FastAPI', 'Gemini API', 'Supabase', 'Next.js'],
    keywords: [
      'land',
      'property',
      'deed',
      'title',
      'ec',
      'encumbrance',
      'sale deed',
      'tslr',
      'patta',
      'chennai',
      'broker',
      'mortgage',
      'conveyancing',
      'uk',
      'us',
      'hmlr',
      'document',
      'verification',
      'legal',
    ],
    liveUrl: siteConfig.urls.cleardeed,
    href: '/projects/cleardeed',
  },
  {
    slug: 'cleartrade',
    title: 'ClearTrade',
    tagline: 'Forex & bullion trading terminal, CRM, risk desk & double-entry ledger',
    problem:
      'Pitching a multi-asset brokerage workflow normally needs expensive liquidity sandboxes, backend stacks, and admin tooling before one order hits a ledger.',
    solution:
      'Zero-install browser suite combining a live Canvas 2D terminal, Trader’s Room (KYC & PSP simulator), CRM & Risk Desk (A-Book/B-Book), and balanced double-entry GL ledger with CSV export.',
    stack: ['HTML5', 'Canvas 2D', 'Double-Entry GL', 'Vercel'],
    keywords: [
      'cleartrade',
      'forex',
      'bullion',
      'xauusd',
      'trading',
      'terminal',
      'brokerage',
      'crm',
      'risk desk',
      'a-book',
      'b-book',
      'kyc',
      'psp',
      'ledger',
      'double-entry',
      'settlement',
      'fintech',
      'gold',
      'margin',
    ],
    liveUrl: siteConfig.urls.cleartrade,
    href: '/projects/cleartrade',
  },
  {
    slug: 'clearneet',
    title: 'ClearNEET',
    tagline: 'Calm, fear-free NEET practice app built around NCERT clarity',
    problem:
      'NEET prep apps overwhelm students with noisy dashboards and anxiety-inducing timers that distract from daily NCERT practice.',
    solution:
      'Student-first Next.js app bundling a 66-question NCERT bank for standalone preview with a FastAPI + SQLite API and Supabase-ready schema.',
    stack: ['Next.js', 'TypeScript', 'FastAPI', 'SQLite'],
    keywords: [
      'clearneet',
      'neet',
      'ncert',
      'biology',
      'physics',
      'chemistry',
      'medical',
      'practice',
      'calm',
      'student',
      'edtech',
    ],
    href: '/projects/clearneet',
  },
  {
    slug: 'cadastral',
    title: 'Chennai Cadastral Survey Pipeline',
    tagline: 'Historical-to-real-time land & registry mapping',
    problem:
      'Linking historical land records to live urban parcels is fragmented across registries, PDFs, and maps.',
    solution:
      'Geospatial ETL piloting the Kilpauk–Purasaiwalkam corridor, uniting TSLR extracts and TNREGINET records in PostGIS and Neo4j.',
    stack: ['PostGIS', 'Neo4j', 'Python', 'PostgreSQL'],
    keywords: [
      'map',
      'maps',
      'gis',
      'survey',
      'cadastral',
      'postgis',
      'neo4j',
      'graph',
      'kilpauk',
      'purasaiwalkam',
      'corridor',
      'parcel',
      'tnreginet',
      'geospatial',
    ],
    href: '/projects/cadastral',
  },
  {
    slug: 'scholara-x',
    title: 'Scholara X & Co-Lab',
    tagline: 'CBSE Class 10 interactive exam drills & cheat sheets',
    problem:
      'Students drown in passive notes instead of practicing high-stakes Assertion-Reason traps and step-marking rubrics.',
    solution:
      'Covers 57 chapters across 6 subjects with interactive drills, Mistake Mirror tracking, and printable 1-page Night-Before Cheat Sheets.',
    stack: ['Next.js', 'Supabase', 'Playwright', 'Vercel'],
    keywords: [
      'exam',
      'cbse',
      'class 10',
      'student',
      'study',
      'school',
      'tuition',
      'edtech',
      'notes',
      'syllabus',
      'cheat sheet',
      'drill',
      'quiz',
      'learning',
      'scholara',
      'research',
      'pdf',
      'revision',
      'overload',
      'co-lab',
    ],
    liveUrl: siteConfig.urls.scholaraX,
    href: '/projects/scholara-x',
  },
  {
    slug: 'haulix',
    title: 'Haulix',
    tagline: 'Commercial truck fleet management & Gemini OCR',
    problem:
      'Small commercial fleet operators lose margins to manual tracking of diesel slips, toll receipts, and LR/Bilty paperwork.',
    solution:
      'Parses crumpled receipts with Gemini OCR, runs fuel-vs-km anomaly checks, and surfaces per-trip margin visibility.',
    stack: ['Next.js', 'FastAPI', 'Gemini OCR', 'Supabase'],
    keywords: [
      'fleet',
      'truck',
      'diesel',
      'fuel',
      'slip',
      'toll',
      'receipt',
      'lr',
      'bilty',
      'ocr',
      'logistics',
      'freight',
      'dispatch',
      'cargo',
      'trip',
      'margin',
      'driver',
      'transport',
      'whatsapp',
    ],
    href: '/projects/haulix',
  },
];

function matchProject(rawQuery: string): ProjectRoute | null {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return null;

  let best: ProjectRoute | null = null;
  let bestScore = 0;

  for (const project of PROJECT_ROUTES) {
    let score = 0;
    if (project.title.toLowerCase().includes(q)) score += 6;
    if (project.slug === q) score += 6;
    for (const kw of project.keywords) {
      if (kw.length <= 3) {
        const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        if (new RegExp(`\\b${escaped}\\b`, 'i').test(q)) {
          score += 2;
        }
      } else if (q.includes(kw)) {
        score += 3;
      } else if (kw.includes(q) && q.length >= 3) {
        score += 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = project;
    }
  }

  return bestScore > 0 ? best : null;
}

export interface ProblemRouterProps {
  toneId?: ToneId;
  className?: string;
}

export function ProblemRouter({
  toneId: propToneId,
  className = '',
}: ProblemRouterProps) {
  const { toneId: contextToneId } = useBrand();
  const activeToneId = propToneId ?? contextToneId ?? defaultToneId;
  const copy = tones[activeToneId] ?? tones[defaultToneId];
  const [inputValue, setInputValue] = useState('');

  const activeQuery = inputValue.trim();

  const matchedProject = useMemo(
    () => matchProject(activeQuery),
    [activeQuery]
  );

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    // Matching is live on every keystroke; keep submit preventing full page reload.
  }

  function handleChipClick(label: string) {
    setInputValue((prev) => (prev === label ? '' : label));
  }

  function handleReset() {
    setInputValue('');
  }

  const mailtoHref = `mailto:${siteConfig.founder.email}?subject=${encodeURIComponent(
    `BobLabs Bottleneck: ${activeQuery.slice(0, 60)}`
  )}&body=${encodeURIComponent(
    `Hi Ram Bob,\n\nI entered this bottleneck on BobLabs:\n"${activeQuery}"\n\nWould love to explore if we can solve it.\n`
  )}`;
  const whatsappHref = `${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
    `Hi Ram Bob, I submitted this bottleneck on BobLabs:\n"${activeQuery}"`
  )}`;

  return (
    <div className={`w-full max-w-2xl mx-auto ${className}`}>
      {/* Prompt Label */}
      <p
        className="mb-3 text-center font-mono text-xs uppercase tracking-widest"
        style={{
          color: 'var(--muted-foreground)',
          fontFamily: 'var(--font-mono)',
        }}
      >
        {copy.search.promptLabel}
      </p>

      {/* Diagnostic Search Bar */}
      <form
        onSubmit={handleSearch}
        className="group relative flex flex-col gap-2 rounded-2xl border p-2 shadow-sm transition-all duration-200 focus-within:border-[var(--accent)] focus-within:shadow-[0_0_0_3px_color-mix(in_srgb,var(--accent)_18%,transparent)] sm:flex-row sm:items-center"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--border)',
        }}
      >
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder={copy.search.placeholder}
          aria-label={copy.search.placeholder}
          className="w-full bg-transparent px-3.5 py-3 text-base outline-none placeholder:text-[var(--muted-foreground)] sm:px-4 sm:py-2.5"
          style={{
            color: 'var(--foreground)',
            fontFamily: 'var(--font-sans)',
          }}
        />
        <div className="flex items-center gap-2 sm:shrink-0">
          {activeQuery ? (
            <button
              type="button"
              onClick={handleReset}
              aria-label="Clear search query"
              className="flex-1 rounded-xl border border-[var(--border)] px-3.5 py-2.5 font-mono text-xs text-[var(--muted-foreground)] transition-colors hover:bg-[var(--surface-elevated)] hover:text-[var(--foreground)] sm:flex-none sm:border-transparent sm:px-2.5 sm:py-2 cursor-pointer"
            >
              Clear
            </button>
          ) : null}
          <button
            type="submit"
            className="flex-1 rounded-xl px-5 py-2.5 text-sm font-medium transition-all duration-200 hover:opacity-90 active:scale-[0.98] sm:flex-none cursor-pointer"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-foreground)',
            }}
          >
            {copy.search.submitLabel}
          </button>
        </div>
      </form>

      {/* Clickable Curiosity Chips */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        {siteConfig.search.curiosityChips.map((chip) => {
          const isSelected = activeQuery.toLowerCase() === chip.label.toLowerCase();
          return (
            <button
              key={chip.targetSlug}
              type="button"
              onClick={() => handleChipClick(chip.label)}
              aria-pressed={isSelected}
              className="min-h-9 rounded-full border px-3.5 py-1.5 font-mono text-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--foreground)] active:translate-y-0 cursor-pointer"
              style={{
                borderColor: isSelected ? 'var(--accent)' : 'var(--border)',
                backgroundColor: isSelected ? 'var(--accent)' : 'var(--surface-elevated)',
                color: isSelected ? 'var(--accent-foreground)' : 'var(--muted-foreground)',
                fontFamily: 'var(--font-mono)',
              }}
            >
              {chip.label}
            </button>
          );
        })}
      </div>

      {/* Live Result Card */}
      {activeQuery && (
        <div
          role="region"
          aria-live="polite"
          className="mt-8 rounded-2xl border p-6 text-left space-y-4 transition-all duration-200"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: matchedProject ? 'var(--accent)' : 'var(--border-strong)',
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <span
              className="font-mono text-[11px] uppercase tracking-wider"
              style={{ color: 'var(--accent)' }}
            >
              {matchedProject ? 'Matched Solution' : copy.search.noMatchCta}
            </span>
            <button
              type="button"
              onClick={handleReset}
              className="rounded-md px-2 py-1 font-mono text-xs text-[var(--muted-foreground)] transition-colors hover:bg-[var(--surface-elevated)] hover:text-[var(--foreground)] cursor-pointer"
            >
              Clear ×
            </button>
          </div>

          {matchedProject ? (
            <>
              <div>
                <h3
                  className="text-2xl font-semibold tracking-tight"
                  style={{ fontFamily: 'var(--font-display)', color: 'var(--foreground)' }}
                >
                  {matchedProject.title}
                </h3>
                <p className="mt-1 text-sm text-[var(--muted-foreground)]">
                  {matchedProject.tagline}
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 text-sm">
                <div className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-4">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted-foreground)] mb-1">
                    Problem
                  </p>
                  <p className="text-[var(--foreground)]/90 leading-relaxed">
                    {matchedProject.problem}
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-4">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent)] mb-1">
                    Solution
                  </p>
                  <p className="text-[var(--foreground)]/90 leading-relaxed">
                    {matchedProject.solution}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {matchedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-[var(--border)] bg-[var(--surface-elevated)] px-2 py-0.5 font-mono text-[11px] text-[var(--muted-foreground)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href={matchedProject.href}
                  className="rounded-xl px-4 py-2 text-sm font-medium transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--accent-foreground)',
                  }}
                >
                  Open Case Study →
                </Link>
                {matchedProject.liveUrl && (
                  <a
                    href={matchedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-xl border border-[var(--border-strong)] px-4 py-2 text-sm font-medium text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
                  >
                    Live Demo ↗
                  </a>
                )}
              </div>
            </>
          ) : (
            <>
              <div>
                <h3
                  className="text-xl font-semibold tracking-tight"
                  style={{ fontFamily: 'var(--font-display)', color: 'var(--foreground)' }}
                >
                  {copy.search.noMatchTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)]">
                  {copy.search.noMatchBody}
                </p>
              </div>
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl px-4 py-2 text-sm font-medium transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--accent-foreground)',
                  }}
                >
                  Send on WhatsApp →
                </a>
                <a
                  href={mailtoHref}
                  className="rounded-xl border border-[var(--border-strong)] px-4 py-2 text-sm font-medium text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
                >
                  Send via Email
                </a>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

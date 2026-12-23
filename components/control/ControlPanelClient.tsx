'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  themes,
  themeList,
  themeToCssVars,
  type ThemeId,
} from '@/config/themes.config';
import { siteConfig } from '@/config/site.config';
import { LogoVariants, LOGO_VARIANTS } from '@/components/brand/LogoVariants';
import { useBrand } from '@/components/providers/BrandContext';

type ToneId = 'everyday' | 'vc' | 'builder';

const TONE_OPTIONS: Array<{
  id: ToneId;
  label: string;
  description: string;
  sampleHeadline: string;
}> = [
  {
    id: 'everyday',
    label: 'Everyday Problem Solver',
    description: 'Plain-English, friction-to-solution clarity.',
    sampleHeadline: 'Everyday business bottlenecks, turned into working tools.',
  },
  {
    id: 'vc',
    label: 'VC / Founder Pitch',
    description: 'Tight, scalable market & execution framing.',
    sampleHeadline: 'Applied AI systems built for high-friction document & ops markets.',
  },
  {
    id: 'builder',
    label: 'Raw Builder / Lab Log',
    description: 'Candid, curiosity-driven engineering notes.',
    sampleHeadline: 'Digging into messy problems until they ship as code.',
  },
];

export function ControlPanelClient() {
  const router = useRouter();
  const {
    themeId,
    setThemeId,
    logoVariant,
    setLogoVariant,
    toneId,
    setToneId,
    tagline,
    setTagline,
  } = useBrand();
  const [copied, setCopied] = useState(false);

  const activeTheme = themes[themeId as ThemeId];
  const activeTone =
    TONE_OPTIONS.find((t) => t.id === toneId) ?? TONE_OPTIONS[0];
  const cssVars = themeToCssVars(activeTheme) as React.CSSProperties;

  // Load Google Fonts dynamically for live preview inside /control
  useEffect(() => {
    const linkId = `boblabs-font-${activeTheme.fonts.id}`;
    if (!document.getElementById(linkId)) {
      const link = document.createElement('link');
      link.id = linkId;
      link.rel = 'stylesheet';
      link.href = activeTheme.fonts.googleFontsUrl;
      document.head.appendChild(link);
    }
  }, [activeTheme]);

  function getExportJson() {
    return JSON.stringify(
      {
        themeId,
        logoVariant,
        toneId,
        tagline,
        fonts: activeTheme.fonts.id,
        updatedAt: new Date().toISOString(),
      },
      null,
      2
    );
  }

  async function handleCopyConfig() {
    await navigator.clipboard.writeText(getExportJson());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  async function handleLogout() {
    await fetch('/api/control/login', { method: 'DELETE' });
    router.push('/control/login');
    router.refresh();
  }

  return (
    <main className="min-h-screen bg-[#09090B] text-[#FAFAFA] px-6 py-10">
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Top Bar */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#27272A] pb-6">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-xl font-bold tracking-tight">
                BobLabs Control Panel
              </h1>
              <span className="rounded-full border border-[#D97706]/40 bg-[#D97706]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#F59E0B]">
                Private · noindex
              </span>
            </div>
            <p className="mt-1 text-xs text-[#A1A1AA]">
              Preview themes, fonts, SVG logos, and copy tones here. Public
              visitors never see this panel or any switcher UI.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="rounded-lg border border-[#27272A] bg-[#111114] px-3.5 py-2 text-xs text-[#A1A1AA] hover:text-[#FAFAFA]"
            >
              View Live Site →
            </Link>
            <button
              onClick={handleLogout}
              className="rounded-lg border border-[#27272A] px-3.5 py-2 text-xs text-[#A1A1AA] hover:border-red-500/50 hover:text-red-400"
            >
              Lock Panel
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Controls */}
          <div className="space-y-6 lg:col-span-5">
            {/* 1. Theme & Font Selector */}
            <section className="rounded-xl border border-[#27272A] bg-[#111114] p-5">
              <h2 className="mb-3 font-mono text-xs uppercase tracking-wider text-[#71717A]">
                1. Theme &amp; Font Pairing
              </h2>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {themeList.map((t) => {
                  const selected = t.id === themeId;
                  return (
                    <button
                      key={t.id}
                      onClick={() => {
                        setThemeId(t.id);
                        setLogoVariant(t.defaultLogo);
                      }}
                      className={`rounded-lg border p-3 text-left transition ${
                        selected
                          ? 'border-[#D97706] bg-[#18181C]'
                          : 'border-[#27272A] bg-[#09090B] hover:border-[#3F3F46]'
                      }`}
                    >
                      <div className="mb-1.5 flex items-center justify-between">
                        <span className="text-xs font-semibold text-[#FAFAFA]">
                          {t.name}
                        </span>
                        <span
                          className="h-3 w-3 rounded-full"
                          style={{ backgroundColor: t.tokens.accent }}
                        />
                      </div>
                      <p className="font-mono text-[10px] text-[#71717A]">
                        {t.fonts.label} · {t.tokens.accent}
                      </p>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* 2. Logo Variant Picker */}
            <section className="rounded-xl border border-[#27272A] bg-[#111114] p-5">
              <h2 className="mb-3 font-mono text-xs uppercase tracking-wider text-[#71717A]">
                2. Logo Variant
              </h2>
              <div className="grid grid-cols-2 gap-2.5">
                {LOGO_VARIANTS.map((item) => {
                  const selected = item.id === logoVariant;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setLogoVariant(item.id)}
                      className={`rounded-lg border p-3 text-left transition ${
                        selected
                          ? 'border-[#D97706] bg-[#18181C]'
                          : 'border-[#27272A] bg-[#09090B] hover:border-[#3F3F46]'
                      }`}
                    >
                      <div className="mb-1.5 flex items-center min-h-[28px]" style={cssVars}>
                        <LogoVariants variant={item.id} size="sm" />
                      </div>
                      <span className="font-mono text-[10px] text-[#71717A]">
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* 3. Content Tone Mode */}
            <section className="rounded-xl border border-[#27272A] bg-[#111114] p-5">
              <h2 className="mb-3 font-mono text-xs uppercase tracking-wider text-[#71717A]">
                3. Content Tone Preset
              </h2>
              <div className="space-y-2">
                {TONE_OPTIONS.map((tone) => {
                  const selected = tone.id === toneId;
                  return (
                    <button
                      key={tone.id}
                      onClick={() => setToneId(tone.id)}
                      className={`w-full rounded-lg border p-3 text-left transition ${
                        selected
                          ? 'border-[#D97706] bg-[#18181C]'
                          : 'border-[#27272A] bg-[#09090B] hover:border-[#3F3F46]'
                      }`}
                    >
                      <div className="text-xs font-semibold text-[#FAFAFA]">
                        {tone.label}
                      </div>
                      <div className="mt-0.5 text-[11px] text-[#71717A]">
                        {tone.description}
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* 4. Editable Tagline */}
            <section className="rounded-xl border border-[#27272A] bg-[#111114] p-5">
              <label
                htmlFor="tagline-input"
                className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#71717A]"
              >
                4. Tagline (Editable Anytime)
              </label>
              <input
                id="tagline-input"
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                placeholder="Define your tagline when ready..."
                className="w-full rounded-lg border border-[#27272A] bg-[#09090B] px-3.5 py-2.5 text-sm text-[#FAFAFA] focus:border-[#D97706] focus:outline-none"
              />
            </section>
          </div>

          {/* Right: Live Sandboxed Preview + Export JSON */}
          <div className="space-y-6 lg:col-span-7">
            <section
              className="rounded-2xl border p-8 transition-colors duration-300"
              style={{
                ...cssVars,
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
                fontFamily: 'var(--font-body)',
              }}
            >
              <div className="mb-10 flex items-center justify-between">
                <LogoVariants variant={logoVariant} size="md" />
                <span
                  className="font-mono text-[11px] uppercase tracking-wider"
                  style={{
                    color: 'var(--text-muted)',
                    fontFamily: 'var(--font-mono)',
                  }}
                >
                  Live Preview
                </span>
              </div>

              <h2
                className="text-3xl font-bold tracking-tight leading-tight sm:text-4xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {activeTone.sampleHeadline}
              </h2>

              <p
                className="mt-3 text-sm"
                style={{ color: 'var(--text-secondary)' }}
              >
                {tagline || 'Tagline placeholder'}
              </p>

              {/* Mock Curiosity Search Bar */}
              <div
                className="mt-7 flex items-center justify-between rounded-xl border px-4 py-3.5"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <span
                  className="text-sm"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {siteConfig.search.placeholder}
                </span>
                <span
                  className="rounded-lg px-3 py-1.5 text-xs font-medium"
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--accent-contrast)',
                  }}
                >
                  Find →
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {siteConfig.search.curiosityChips.slice(0, 3).map((chip) => (
                  <span
                    key={chip.targetSlug}
                    className="rounded-full border px-3 py-1 font-mono text-[11px]"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      backgroundColor: 'var(--bg-surface-elevated)',
                      color: 'var(--text-secondary)',
                      fontFamily: 'var(--font-mono)',
                    }}
                  >
                    {chip.label}
                  </span>
                ))}
              </div>
            </section>

            {/* Export Active Config */}
            <section className="rounded-xl border border-[#27272A] bg-[#111114] p-5">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="font-mono text-xs uppercase tracking-wider text-[#71717A]">
                  Active Config JSON
                </h2>
                <button
                  onClick={handleCopyConfig}
                  className="rounded-lg bg-[#D97706] px-3.5 py-1.5 text-xs font-medium text-[#09090B] hover:bg-[#F59E0B]"
                >
                  {copied ? 'Copied!' : 'Copy Active Config JSON'}
                </button>
              </div>
              <pre className="overflow-x-auto rounded-lg border border-[#27272A] bg-[#09090B] p-4 font-mono text-xs text-[#A1A1AA]">
                {getExportJson()}
              </pre>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}

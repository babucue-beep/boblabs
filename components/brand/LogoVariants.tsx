'use client';

import React from 'react';
import type { LogoVariantId } from '@/config/themes.config';

export type LogoVariant = LogoVariantId;

export interface LogoProps {
  variant?: LogoVariantId;
  className?: string;
  showWordmark?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const SIZE_MAP = {
  sm: { icon: 24, text: 'text-base', stamp: 'text-[10px]' },
  md: { icon: 30, text: 'text-xl', stamp: 'text-xs' },
  lg: { icon: 40, text: 'text-3xl', stamp: 'text-sm' },
} as const;

export function LogoVariants({
  variant = 'wordmark',
  className = '',
  showWordmark = true,
  size = 'md',
}: LogoProps) {
  const s = SIZE_MAP[size];

  // 1. Wordmark Only — "BobLabs." with accent signal dot
  if (variant === 'wordmark') {
    return (
      <span
        className={`inline-flex items-baseline gap-0.5 select-none tracking-tight font-bold ${s.text} ${className}`}
        style={{
          fontFamily: 'var(--font-display)',
          color: 'var(--text-primary)',
        }}
        aria-label="BobLabs"
      >
        <span>Bob</span>
        <span style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>
          Labs
        </span>
        <span
          className="inline-block rounded-full ml-0.5 mb-0.5"
          style={{
            width: size === 'lg' ? 8 : size === 'md' ? 6 : 5,
            height: size === 'lg' ? 8 : size === 'md' ? 6 : 5,
            backgroundColor: 'var(--accent)',
          }}
        />
      </span>
    );
  }

  // 2. Terminal Monogram — sharp bordered [BL] mark
  if (variant === 'monogram') {
    return (
      <span
        className={`inline-flex items-center gap-2.5 select-none ${className}`}
        aria-label="BobLabs"
      >
        <svg
          width={s.icon}
          height={s.icon}
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect
            x="1.5"
            y="1.5"
            width="33"
            height="33"
            rx="6"
            fill="var(--accent-soft)"
            stroke="var(--accent)"
            strokeWidth="1.5"
          />
          <text
            x="18"
            y="22.5"
            textAnchor="middle"
            fill="var(--text-primary)"
            fontSize="13"
            fontWeight="700"
            letterSpacing="-0.5"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            BL
          </text>
          <circle cx="29" cy="7" r="2" fill="var(--accent)" />
        </svg>

        {showWordmark && (
          <span
            className={`font-bold tracking-tight ${s.text}`}
            style={{
              fontFamily: 'var(--font-display)',
              color: 'var(--text-primary)',
            }}
          >
            BobLabs
          </span>
        )}
      </span>
    );
  }

  // 3. Curiosity Lens Mark — minimal geometric node/lens symbolizing problem -> solution
  if (variant === 'lens') {
    return (
      <span
        className={`inline-flex items-center gap-2.5 select-none ${className}`}
        aria-label="BobLabs"
      >
        <svg
          width={s.icon}
          height={s.icon}
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <circle
            cx="15.5"
            cy="15.5"
            r="9.5"
            stroke="var(--text-primary)"
            strokeWidth="2.2"
          />
          <circle cx="15.5" cy="15.5" r="3.5" fill="var(--accent)" />
          <line
            x1="22.5"
            y1="22.5"
            x2="30"
            y2="30"
            stroke="var(--accent)"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </svg>

        {showWordmark && (
          <span
            className={`font-bold tracking-tight ${s.text}`}
            style={{
              fontFamily: 'var(--font-display)',
              color: 'var(--text-primary)',
            }}
          >
            BobLabs
          </span>
        )}
      </span>
    );
  }

  // 4. Stacked Stamp — compact BOB / LABS badge for headers, decks & favicons
  return (
    <span
      className={`inline-flex items-center gap-2.5 select-none ${className}`}
      aria-label="BobLabs"
    >
      <span
        className={`inline-flex flex-col items-center justify-center leading-none px-2 py-1 rounded border ${s.stamp}`}
        style={{
          fontFamily: 'var(--font-mono)',
          borderColor: 'var(--border-subtle)',
          backgroundColor: 'var(--bg-surface-elevated)',
          color: 'var(--text-primary)',
        }}
      >
        <span className="font-bold tracking-[0.18em]">BOB</span>
        <span
          className="font-medium tracking-[0.18em] mt-0.5"
          style={{ color: 'var(--accent)' }}
        >
          LABS
        </span>
      </span>

      {showWordmark && (
        <span
          className={`font-semibold tracking-tight ${s.text}`}
          style={{
            fontFamily: 'var(--font-display)',
            color: 'var(--text-primary)',
          }}
        >
          BobLabs
        </span>
      )}
    </span>
  );
}

export const LOGO_VARIANTS: Array<{
  id: LogoVariantId;
  label: string;
  description: string;
}> = [
  {
    id: 'wordmark',
    label: 'Wordmark',
    description: 'Clean display wordmark with accent signal dot.',
  },
  {
    id: 'monogram',
    label: 'Monogram',
    description: 'Sharp [BL] terminal badge with subtle accent border.',
  },
  {
    id: 'lens',
    label: 'Curiosity Lens',
    description: 'Geometric lens mark symbolizing problem to solution.',
  },
  {
    id: 'stamp',
    label: 'Stacked Stamp',
    description: 'Compact BOB / LABS studio stamp for headers & decks.',
  },
];

export const logoVariantList = LOGO_VARIANTS;

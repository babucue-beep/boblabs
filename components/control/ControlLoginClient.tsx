'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LogoVariants } from '@/components/brand/LogoVariants';

export function ControlLoginClient() {
  const router = useRouter();
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/control/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: passcode }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Access denied.');
        setLoading(false);
        return;
      }

      router.push('/control');
      router.refresh();
    } catch {
      setError('Network error. Please try again.');
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-6 bg-[#09090B] text-[#FAFAFA]">
      <div className="w-full max-w-sm rounded-xl border border-[#27272A] bg-[#111114] p-7">
        <div className="mb-6 flex items-center justify-between">
          <LogoVariants variant="monogram" size="sm" />
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#71717A]">
            cPanel
          </span>
        </div>

        <h1 className="text-lg font-semibold tracking-tight mb-1">
          Site Control Access
        </h1>
        <p className="text-xs text-[#A1A1AA] mb-5">
          Private workspace for BobLabs themes, fonts, logos, and tone presets.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="passcode"
              className="block font-mono text-[11px] uppercase tracking-wider text-[#71717A] mb-1.5"
            >
              Control Key
            </label>
            <input
              id="passcode"
              type="password"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="Enter BOBLABS_CONTROL_KEY"
              autoFocus
              required
              className="w-full rounded-lg border border-[#27272A] bg-[#09090B] px-3.5 py-2.5 text-sm text-[#FAFAFA] placeholder:text-[#52525B] focus:border-[#D97706] focus:outline-none"
            />
          </div>

          {error && (
            <p className="text-xs text-red-400 font-mono" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-[#D97706] px-4 py-2.5 text-sm font-medium text-[#09090B] transition hover:bg-[#F59E0B] disabled:opacity-50"
          >
            {loading ? 'Verifying…' : 'Unlock Control Panel'}
          </button>
        </form>
      </div>
    </main>
  );
}

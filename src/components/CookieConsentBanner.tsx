/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { Cookie, Settings2, X } from 'lucide-react';
import { CookiePreferences, PageView } from '../types.ts';

const STORAGE_KEY = 'demitech_cookie_consent_v1';

interface CookieConsentBannerProps {
  onNavigate: (page: PageView) => void;
}

function readStoredPreferences(): CookiePreferences | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookiePreferences>;
    if (typeof parsed.analytics !== 'boolean' || typeof parsed.marketing !== 'boolean') {
      return null;
    }
    return {
      necessary: true,
      analytics: parsed.analytics,
      marketing: parsed.marketing,
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export const CookieConsentBanner: React.FC<CookieConsentBannerProps> = ({ onNavigate }) => {
  const [visible, setVisible] = useState(false);
  const [customising, setCustomising] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    const existing = readStoredPreferences();
    if (!existing) {
      setVisible(true);
    } else {
      setAnalytics(existing.analytics);
      setMarketing(existing.marketing);
    }

    const handleOpen = () => {
      const current = readStoredPreferences();
      if (current) {
        setAnalytics(current.analytics);
        setMarketing(current.marketing);
      }
      setCustomising(true);
      setVisible(true);
    };

    window.addEventListener('demitech:open-cookie-prefs', handleOpen);
    return () => window.removeEventListener('demitech:open-cookie-prefs', handleOpen);
  }, []);

  const savePreferences = (nextAnalytics: boolean, nextMarketing: boolean) => {
    const prefs: CookiePreferences = {
      necessary: true,
      analytics: nextAnalytics,
      marketing: nextMarketing,
      updatedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
      window.dispatchEvent(new CustomEvent('demitech:cookie-prefs-updated', { detail: prefs }));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
    setAnalytics(nextAnalytics);
    setMarketing(nextMarketing);
    setCustomising(false);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie and privacy preferences"
      className="fixed bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-xl z-[70] bg-zinc-950 text-white border border-zinc-800 shadow-2xl p-5 sm:p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-2.5 text-teal-300 text-xs font-semibold uppercase tracking-[0.14em]">
          <Cookie className="w-4 h-4 shrink-0" />
          Privacy & Cookie Preferences
        </div>
        <button
          type="button"
          onClick={() => setVisible(false)}
          aria-label="Close cookie preferences"
          className="text-zinc-400 hover:text-white p-1 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <p className="mt-3 text-xs sm:text-sm text-zinc-300 leading-relaxed">
        We use strictly necessary browser storage for forms, calculators, and ticket tracking. Optional analytics and marketing storage remain off unless you choose to enable them. Read our{' '}
        <button
          type="button"
          onClick={() => onNavigate('cookie-policy')}
          className="underline text-white hover:text-teal-300"
        >
          Cookie Policy
        </button>{' '}
        and{' '}
        <button
          type="button"
          onClick={() => onNavigate('privacy-policy')}
          className="underline text-white hover:text-teal-300"
        >
          Privacy Policy
        </button>
        .
      </p>

      {customising && (
        <div className="mt-4 border-t border-zinc-800 pt-4 space-y-3">
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="text-xs font-semibold text-white">Strictly Necessary</div>
              <div className="text-[11px] text-zinc-400">Required for navigation, forms, and preference storage.</div>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-teal-300">Always On</span>
          </div>

          <label className="flex items-center justify-between gap-4 cursor-pointer">
            <div>
              <div className="text-xs font-semibold text-white">Analytics (Optional)</div>
              <div className="text-[11px] text-zinc-400">Aggregated insights to improve guides and page speed.</div>
            </div>
            <input
              type="checkbox"
              checked={analytics}
              onChange={(e) => setAnalytics(e.target.checked)}
              className="w-4 h-4 accent-teal-500"
            />
          </label>

          <label className="flex items-center justify-between gap-4 cursor-pointer">
            <div>
              <div className="text-xs font-semibold text-white">Marketing (Optional)</div>
              <div className="text-[11px] text-zinc-400">Reserved for future opt-in campaign attribution.</div>
            </div>
            <input
              type="checkbox"
              checked={marketing}
              onChange={(e) => setMarketing(e.target.checked)}
              className="w-4 h-4 accent-teal-500"
            />
          </label>
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-2.5">
        {customising ? (
          <>
            <button
              type="button"
              onClick={() => savePreferences(analytics, marketing)}
              className="bg-teal-600 hover:bg-teal-500 text-white px-4 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors min-h-[44px]"
            >
              Save Preferences
            </button>
            <button
              type="button"
              onClick={() => savePreferences(false, false)}
              className="border border-zinc-700 hover:border-zinc-500 text-zinc-200 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors min-h-[44px]"
            >
              Reject Optional
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={() => savePreferences(true, true)}
              className="bg-white hover:bg-zinc-200 text-zinc-950 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors min-h-[44px]"
            >
              Accept All
            </button>
            <button
              type="button"
              onClick={() => savePreferences(false, false)}
              className="border border-zinc-700 hover:border-zinc-500 text-zinc-200 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors min-h-[44px]"
            >
              Reject Optional
            </button>
            <button
              type="button"
              onClick={() => setCustomising(true)}
              className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-white px-3 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors min-h-[44px]"
            >
              <Settings2 className="w-3.5 h-3.5" />
              Customise
            </button>
          </>
        )}
      </div>
    </div>
  );
};

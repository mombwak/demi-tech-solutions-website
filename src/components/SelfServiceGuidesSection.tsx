/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useState } from 'react';
import {
  Search,
  Wrench,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  LifeBuoy,
  X,
} from 'lucide-react';
import { PageView, SupportCategory, TroubleshootingGuide } from '../types.ts';
import { TROUBLESHOOTING_GUIDES } from '../data/knowledgeGuides.ts';

interface SelfServiceGuidesSectionProps {
  onNavigate?: (page: PageView) => void;
  onOpenSupport?: (category: SupportCategory) => void;
}

const GUIDE_CATEGORIES = [
  'All',
  'Windows & PC',
  'Networking & Wi-Fi',
  'Email & Cloud',
  'POS & ERP',
  'CCTV & Security',
  'Solar & Power',
  'Backups & Access',
] as const;

export const SelfServiceGuidesSection: React.FC<SelfServiceGuidesSectionProps> = ({
  onNavigate,
  onOpenSupport,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeGuide, setActiveGuide] = useState<TroubleshootingGuide | null>(null);

  const filteredGuides = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TROUBLESHOOTING_GUIDES.filter((guide) => {
      const catMatch = selectedCategory === 'All' || guide.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        guide.title.toLowerCase().includes(q) ||
        guide.summary.toLowerCase().includes(q) ||
        guide.symptoms.some((s) => s.toLowerCase().includes(q)) ||
        guide.category.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section id="self-service-guides" className="mt-16 pt-16 border-t border-zinc-200">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-teal-800 mb-3">
            <Wrench className="w-4 h-4 text-teal-700" />
            Self-Service Troubleshooting Centre
          </div>
          <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950">
            14 Safe First-Check Field Guides
          </h3>
          <p className="mt-2.5 text-sm sm:text-base text-zinc-600 max-w-2xl leading-relaxed">
            Run safe, non-destructive diagnostics for common Windows, Wi-Fi, Outlook, POS, CCTV, SQL, ERPNext, and solar inverter faults before escalating to an engineer.
          </p>
        </div>

        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search guides (e.g. Wi-Fi, CCTV, eTIMS)"
            aria-label="Search troubleshooting guides"
            className="w-full pl-10 pr-4 py-2.5 border border-zinc-300 bg-white text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-teal-700 min-h-[44px]"
          />
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-8">
        {GUIDE_CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`px-3.5 py-2 text-xs font-semibold tracking-wide border transition-colors min-h-[40px] ${
                active
                  ? 'bg-zinc-950 text-white border-zinc-950'
                  : 'bg-white text-zinc-700 border-zinc-300 hover:border-zinc-900 hover:text-zinc-950'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {filteredGuides.length === 0 ? (
        <div className="border border-zinc-200 bg-zinc-50 p-10 text-center">
          <p className="text-sm text-zinc-600 mb-4">
            No troubleshooting guide matched your search. You can still submit your symptom directly for triage.
          </p>
          <button
            type="button"
            onClick={() => onOpenSupport ? onOpenSupport('Other Technical Issue') : onNavigate?.('support')}
            className="inline-flex items-center gap-2 bg-zinc-950 text-white px-5 py-3 text-xs font-semibold uppercase tracking-wider hover:bg-teal-800 transition-colors min-h-[44px]"
          >
            <LifeBuoy className="w-4 h-4" />
            Open Support Ticket
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredGuides.map((guide) => (
            <article
              key={guide.id}
              className="border border-zinc-200 bg-white hover:border-zinc-900 transition-colors flex flex-col justify-between p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-teal-800">
                    {guide.category}
                  </span>
                  {guide.safetyWarning && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-amber-800">
                      <AlertTriangle className="w-3 h-3" />
                      Safety Note
                    </span>
                  )}
                </div>
                <h4 className="text-lg font-semibold text-zinc-950 leading-snug mb-2">
                  {guide.title}
                </h4>
                <p className="text-sm text-zinc-600 leading-relaxed mb-4">
                  {guide.summary}
                </p>
                <div className="text-xs text-zinc-500">
                  <span className="font-semibold text-zinc-800">Top symptom:</span> {guide.symptoms[0]}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-zinc-100 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActiveGuide(guide)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-950 hover:text-teal-800 transition-colors min-h-[40px]"
                >
                  Open Guide
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOpenSupport ? onOpenSupport(guide.supportCategory) : onNavigate?.('support')
                  }
                  className="text-xs font-semibold text-teal-800 hover:text-teal-950 transition-colors min-h-[40px]"
                >
                  Request Help
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Expanded Guide Modal */}
      {activeGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeGuide.title}
          className="fixed inset-0 z-[80] bg-zinc-950/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveGuide(null)}
        >
          <div
            className="bg-white border border-zinc-200 max-w-2xl w-full max-h-[88vh] overflow-y-auto p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-zinc-200 pb-4 mb-6">
              <div>
                <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-teal-800 mb-1.5">
                  {activeGuide.category} · Safe Troubleshooting Guide
                </div>
                <h4 className="text-2xl font-semibold text-zinc-950 tracking-tight">
                  {activeGuide.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setActiveGuide(null)}
                aria-label="Close troubleshooting guide"
                className="p-2 text-zinc-500 hover:text-zinc-950 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-zinc-700 leading-relaxed mb-6">{activeGuide.summary}</p>

            {activeGuide.safetyWarning && (
              <div className="mb-6 bg-amber-50 border border-amber-200 p-4 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-amber-900">
                    Safety Precaution
                  </div>
                  <p className="text-sm text-amber-900/90 mt-1">{activeGuide.safetyWarning}</p>
                </div>
              </div>
            )}

            <div className="space-y-6">
              <div>
                <h5 className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500 mb-2.5">
                  Common Symptoms
                </h5>
                <ul className="space-y-1.5 list-disc pl-5 text-sm text-zinc-700">
                  {activeGuide.symptoms.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h5 className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500 mb-2.5">
                  Possible Causes
                </h5>
                <ul className="space-y-1.5 list-disc pl-5 text-sm text-zinc-700">
                  {activeGuide.possibleCauses.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-zinc-50 border border-zinc-200 p-5">
                <h5 className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-800 mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-700" />
                  Safe First Checks
                </h5>
                <ol className="space-y-2 list-decimal pl-5 text-sm text-zinc-800">
                  {activeGuide.safeChecks.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ol>
              </div>

              <div>
                <h5 className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500 mb-2.5">
                  When to Escalate to an Engineer
                </h5>
                <ul className="space-y-1.5 list-disc pl-5 text-sm text-zinc-700">
                  {activeGuide.whenToEscalate.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-zinc-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              {onNavigate && (
                <button
                  type="button"
                  onClick={() => {
                    const target = activeGuide.relatedServicePage;
                    setActiveGuide(null);
                    onNavigate(target);
                  }}
                  className="text-xs font-semibold uppercase tracking-wider text-zinc-700 hover:text-zinc-950 inline-flex items-center gap-1.5 min-h-[44px]"
                >
                  Related: {activeGuide.relatedServiceLabel}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  const cat = activeGuide.supportCategory;
                  setActiveGuide(null);
                  if (onOpenSupport) {
                    onOpenSupport(cat);
                  } else {
                    onNavigate?.('support');
                  }
                }}
                className="inline-flex items-center justify-center gap-2 bg-zinc-950 text-white px-5 py-3 text-xs font-semibold uppercase tracking-wider hover:bg-teal-800 transition-colors min-h-[44px]"
              >
                <LifeBuoy className="w-4 h-4" />
                Escalate to Support Portal
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

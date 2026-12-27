/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  AlertTriangle,
  Globe,
  MapPin,
  Wrench,
  BookOpen,
} from 'lucide-react';
import {
  CaseStudyProofBlock,
  ClientRegion,
  DeliveryScope,
  DiagnosticChecklistMatrix,
  EngagementTrack,
  OutcomeServiceCard,
  PageView,
} from '../types.ts';
import { DIAGNOSTIC_CHECKLIST_MATRICES } from '../data/dualTrackContent.ts';

interface OutcomeServicesSectionProps {
  services: OutcomeServiceCard[];
  onNavigate: (page: PageView) => void;
  onOpenConsultation: (service?: string, track?: EngagementTrack, region?: ClientRegion) => void;
}

export const OutcomeServicesSection: React.FC<OutcomeServicesSectionProps> = ({
  services,
  onNavigate,
  onOpenConsultation,
}) => {
  const [scopeFilter, setScopeFilter] = useState<'All' | 'On-Site (Kenya)' | 'Remote (Global)'>('All');
  const [trackFilter, setTrackFilter] = useState<'All' | EngagementTrack>('All');

  const activeServices = useMemo(
    () =>
      services
        .filter((s) => s.active !== false)
        .sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0))
        .filter((s) => {
          if (scopeFilter === 'On-Site (Kenya)') {
            return (
              s.deliveryScope === 'On-Site (Kenya)' ||
              s.deliveryScope === 'Hybrid (Kenya & Remote)'
            );
          }
          if (scopeFilter === 'Remote (Global)') {
            return (
              s.deliveryScope === 'Remote (Global)' ||
              s.deliveryScope === 'Hybrid (Kenya & Remote)'
            );
          }
          return true;
        })
        .filter((s) => {
          if (trackFilter === 'All') return true;
          return s.track === trackFilter || s.track === 'Both';
        }),
    [services, scopeFilter, trackFilter]
  );

  const scopeToRegion = (scope: DeliveryScope): ClientRegion =>
    scope === 'Remote (Global)' ? 'Global Remote' : 'Kenya On-Site';

  return (
    <section
      id="outcome-packages"
      className="py-16 lg:py-24 bg-white border-b border-slate-200"
      aria-labelledby="outcome-packages-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-8 border-b border-slate-200">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#059669] mb-2">
              Problem-Led Engineering Packages
            </p>
            <h2
              id="outcome-packages-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight"
            >
              Built Around Operational Outcomes, Not Generic Catalogs
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Filter by delivery scope and engagement track to see what we deploy on-site across
              Kenya and what we engineer remotely worldwide.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            {/* Delivery Scope Switcher */}
            <div
              role="group"
              aria-label="Filter by delivery scope"
              className="inline-flex border border-slate-200 bg-slate-50 p-1 rounded-sm"
            >
              {(['All', 'On-Site (Kenya)', 'Remote (Global)'] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setScopeFilter(option)}
                  className={`px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap rounded-sm ${
                    scopeFilter === option
                      ? 'bg-[#07182E] text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {option === 'All' ? 'All Scopes' : option}
                </button>
              ))}
            </div>

            {/* Track Filter */}
            <div
              role="group"
              aria-label="Filter by engagement track"
              className="inline-flex border border-slate-200 bg-slate-50 p-1 rounded-sm"
            >
              {(['All', 'Rescue Existing', 'New Deploy'] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setTrackFilter(option)}
                  className={`px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap rounded-sm ${
                    trackFilter === option
                      ? 'bg-[#059669] text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {option === 'All' ? 'Both Tracks' : option}
                </button>
              ))}
            </div>
          </div>
        </div>

        {activeServices.length === 0 ? (
          <div className="py-12 text-center border border-dashed border-slate-300 mt-8 bg-slate-50">
            <p className="text-sm text-slate-600">
              No packages match that filter combination.
            </p>
            <button
              type="button"
              onClick={() => {
                setScopeFilter('All');
                setTrackFilter('All');
              }}
              className="mt-3 text-xs font-bold uppercase tracking-wider text-[#059669] hover:underline cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeServices.map((card) => {
              const isRemote = card.deliveryScope === 'Remote (Global)';
              const isHybrid = card.deliveryScope === 'Hybrid (Kenya & Remote)';
              return (
                <article
                  key={card.id}
                  className="bg-slate-50/70 border border-slate-200 rounded-sm p-6 flex flex-col justify-between hover:border-slate-400 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider mb-3">
                      <span
                        className={`inline-flex items-center gap-1 ${
                          isRemote
                            ? 'text-sky-700'
                            : isHybrid
                            ? 'text-indigo-700'
                            : 'text-[#059669]'
                        }`}
                      >
                        {isRemote ? (
                          <Globe className="w-3.5 h-3.5" />
                        ) : (
                          <MapPin className="w-3.5 h-3.5" />
                        )}
                        {card.deliveryScope}
                      </span>
                      <span className="text-slate-500">{card.track}</span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 leading-snug">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-xs font-mono font-semibold text-slate-700 tabular-nums">
                      {card.startingPrice}
                    </p>
                    <p className="mt-3 text-sm text-slate-600 leading-relaxed">{card.summary}</p>
                    <p className="mt-3 text-xs text-slate-500">
                      <span className="font-semibold text-slate-700">Ideal for:</span>{' '}
                      {card.idealFor}
                    </p>

                    <ul className="mt-4 pt-4 border-t border-slate-200 space-y-2">
                      {card.deliverables.slice(0, 4).map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                          <Check className="w-3.5 h-3.5 text-[#059669] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onNavigate(card.targetPage)}
                      className="text-xs font-bold text-[#07182E] hover:text-[#059669] inline-flex items-center gap-1 cursor-pointer transition-colors"
                    >
                      <span>{card.ctaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenConsultation(
                          card.title,
                          card.track === 'Rescue Existing' ? 'Rescue Existing' : 'New Deploy',
                          scopeToRegion(card.deliveryScope)
                        )
                      }
                      className="text-xs font-semibold text-slate-600 hover:text-slate-900 underline underline-offset-4 cursor-pointer whitespace-nowrap"
                    >
                      Book Diagnostic
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

interface CaseStudyProofBlocksSectionProps {
  blocks: CaseStudyProofBlock[];
  title?: string;
  subtitle?: string;
  defaultTag?: string;
  onBookSimilar?: (track: EngagementTrack, region: ClientRegion) => void;
}

export const CaseStudyProofBlocksSection: React.FC<CaseStudyProofBlocksSectionProps> = ({
  blocks,
  title = 'Architecture Proof Blocks: Before → Bottleneck → Fix → Outcome',
  subtitle = 'Structured reference scenarios showing how we diagnose failing setups and standardize deployments. Entries marked as template scenarios are editable placeholders until client-authorized records are published.',
  defaultTag = 'All',
  onBookSimilar,
}) => {
  const visibleBlocks = useMemo(() => blocks.filter((b) => b.visible !== false), [blocks]);

  const allTags = useMemo(() => {
    const tagSet = new Set<string>();
    visibleBlocks.forEach((b) => b.stackTags.forEach((t) => tagSet.add(t)));
    return ['All', ...Array.from(tagSet)];
  }, [visibleBlocks]);

  const [activeTag, setActiveTag] = useState<string>(defaultTag);

  const filteredBlocks = useMemo(() => {
    if (activeTag === 'All') return visibleBlocks;
    return visibleBlocks.filter((b) => b.stackTags.includes(activeTag));
  }, [visibleBlocks, activeTag]);

  if (visibleBlocks.length === 0) return null;

  return (
    <section
      className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200"
      aria-labelledby="proof-blocks-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 pb-6 border-b border-slate-200">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#059669] mb-2">
              Reference Engineering Proof
            </p>
            <h2
              id="proof-blocks-heading"
              className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight"
            >
              {title}
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">{subtitle}</p>
          </div>

          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter proof blocks by stack">
            {allTags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setActiveTag(tag)}
                className={`px-2.5 py-1 text-xs font-semibold border transition-colors cursor-pointer rounded-sm ${
                  activeTag === tag
                    ? 'bg-[#07182E] border-[#07182E] text-white'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-slate-400'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid md:grid-cols-2 gap-6">
          {filteredBlocks.map((block) => (
            <article
              key={block.id}
              className="bg-white border border-slate-200 rounded-sm p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500 pb-3 border-b border-slate-100">
                  <span>
                    {block.sector} · {block.track} · {block.region}
                  </span>
                  {block.isPlaceholder && (
                    <span className="text-amber-700">Reference Template</span>
                  )}
                </div>

                <h3 className="mt-4 text-lg font-bold text-slate-900 leading-snug">
                  {block.title}
                </h3>

                <dl className="mt-4 grid sm:grid-cols-2 gap-x-5 gap-y-4 text-xs leading-relaxed">
                  <div>
                    <dt className="font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Before
                    </dt>
                    <dd className="text-slate-700">{block.before}</dd>
                  </div>
                  <div>
                    <dt className="font-bold uppercase tracking-wider text-rose-700 mb-1">
                      Bottleneck
                    </dt>
                    <dd className="text-slate-700">{block.bottleneck}</dd>
                  </div>
                  <div>
                    <dt className="font-bold uppercase tracking-wider text-[#07182E] mb-1">
                      Fix
                    </dt>
                    <dd className="text-slate-700">{block.fix}</dd>
                  </div>
                  <div>
                    <dt className="font-bold uppercase tracking-wider text-[#059669] mb-1">
                      Outcome
                    </dt>
                    <dd className="text-slate-900 font-medium">{block.outcome}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <p className="text-[11px] font-mono text-slate-500">
                  {block.stackTags.join(' · ')}
                </p>
                {onBookSimilar && (
                  <button
                    type="button"
                    onClick={() => onBookSimilar(block.track, block.region)}
                    className="text-xs font-bold text-[#059669] hover:text-[#047857] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>Discuss Similar Setup</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

interface DiagnosticChecklistsSectionProps {
  onNavigate: (page: PageView) => void;
  onOpenConsultation: (service?: string, track?: EngagementTrack, region?: ClientRegion) => void;
  onSelectGuideId?: (guideId: string) => void;
  compact?: boolean;
}

export const DiagnosticChecklistsSection: React.FC<DiagnosticChecklistsSectionProps> = ({
  onNavigate,
  onOpenConsultation,
  onSelectGuideId,
  compact = false,
}) => {
  const [activeId, setActiveId] = useState<string>(DIAGNOSTIC_CHECKLIST_MATRICES[0].id);
  const current: DiagnosticChecklistMatrix =
    DIAGNOSTIC_CHECKLIST_MATRICES.find((m) => m.id === activeId) ||
    DIAGNOSTIC_CHECKLIST_MATRICES[0];

  return (
    <section
      id="diagnostic-checklists"
      className={`${compact ? 'py-12' : 'py-16 lg:py-20'} bg-white border-b border-slate-200`}
      aria-labelledby="diagnostic-checklists-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 pb-6 border-b border-slate-200">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#059669] mb-2">
              Free Diagnostic Matrix · DIY vs. Escalate
            </p>
            <h2
              id="diagnostic-checklists-heading"
              className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight"
            >
              Know What Your Team Can Fix vs. When to Escalate
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Use these quick field checklists before spending on hardware swaps. If two or more
              escalation triggers apply, move to a Paid Field Guide or Technical Diagnostic.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {DIAGNOSTIC_CHECKLIST_MATRICES.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setActiveId(m.id)}
                className={`px-3 py-2 text-xs font-semibold border rounded-sm cursor-pointer transition-colors ${
                  activeId === m.id
                    ? 'bg-[#07182E] border-[#07182E] text-white'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-400'
                }`}
              >
                {m.title}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 bg-slate-50 border border-slate-200 rounded-sm overflow-hidden">
          <div className="px-6 py-4 bg-white border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-slate-900">{current.title}</h3>
              <p className="text-xs text-slate-600 mt-0.5">{current.summary}</p>
            </div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              {current.scope}
            </span>
          </div>

          <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-200">
            <div className="p-6">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#059669] mb-4">
                <Wrench className="w-4 h-4" />
                <span>Safe DIY Checks (Internal Team)</span>
              </div>
              <ul className="space-y-2.5">
                {current.diyItems.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 bg-white/60">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-700 mb-4">
                <AlertTriangle className="w-4 h-4" />
                <span>Escalate to Demi Tech Engineers</span>
              </div>
              <ul className="space-y-2.5">
                {current.escalateItems.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-slate-800">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-600 shrink-0 mt-2" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="px-6 py-4 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onNavigate(current.recommendedPage)}
              className="text-xs font-bold text-[#07182E] hover:text-[#059669] inline-flex items-center gap-1 cursor-pointer"
            >
              <span>Read Full Solution Blueprint</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <div className="flex flex-wrap items-center gap-3">
              {onSelectGuideId && (
                <button
                  type="button"
                  onClick={() => onSelectGuideId(current.recommendedGuideId)}
                  className="px-3.5 py-2 text-xs font-semibold border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 rounded-sm inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Get Paid Field Guide</span>
                </button>
              )}
              <button
                type="button"
                onClick={() =>
                  onOpenConsultation(
                    current.title,
                    'Rescue Existing',
                    current.scope === 'Remote (Global)' ? 'Global Remote' : 'Kenya On-Site'
                  )
                }
                className="px-4 py-2 text-xs font-bold bg-[#059669] hover:bg-[#047857] text-white rounded-sm inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>Book Paid Diagnostic</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

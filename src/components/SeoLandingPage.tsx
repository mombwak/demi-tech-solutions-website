/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronRight,
  Globe,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import {
  CaseStudyProofBlock,
  ClientRegion,
  EngagementTrack,
  PageView,
  SeoLandingPageConfig,
} from '../types.ts';
import { COMPANY_INFO } from '../data/content.ts';
import { PAID_DISCOVERY_DELIVERABLES } from '../data/dualTrackContent.ts';
import { CaseStudyProofBlocksSection } from './DualTrackSections.tsx';

interface SeoLandingPageProps {
  config: SeoLandingPageConfig;
  caseStudies: CaseStudyProofBlock[];
  onNavigate: (page: PageView) => void;
  onOpenConsultation: (service?: string, track?: EngagementTrack, region?: ClientRegion) => void;
}

export const SeoLandingPage: React.FC<SeoLandingPageProps> = ({
  config,
  caseStudies,
  onNavigate,
  onOpenConsultation,
}) => {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const defaultTrack: EngagementTrack =
    config.track === 'Rescue Existing' ? 'Rescue Existing' : 'New Deploy';
  const defaultRegion: ClientRegion =
    config.deliveryScope === 'Remote (Global)' ? 'Global Remote' : 'Kenya On-Site';

  const matchingProofBlocks = caseStudies.filter(
    (b) =>
      b.visible !== false &&
      (config.recommendedStackTags.length === 0 ||
        b.stackTags.some((t) => config.recommendedStackTags.includes(t)))
  );

  const whatsappText = encodeURIComponent(
    `Hello Demi Tech Solutions, I'm interested in ${config.h1} (${config.deliveryScope}). Can we schedule a diagnostic consultation?`
  );

  return (
    <article className="bg-white">
      {/* Breadcrumb & Hero Header */}
      <header className="bg-[#07182E] text-white pt-10 pb-14 lg:pt-14 lg:pb-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-slate-400 mb-6"
          >
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-white cursor-pointer"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5" />
            <button
              type="button"
              onClick={() => onNavigate('solutions')}
              className="hover:text-white cursor-pointer"
            >
              Solutions
            </button>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-slate-200">{config.h1}</span>
          </nav>

          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#34d399] mb-3">
                <span>{config.eyebrow}</span>
                <span className="text-slate-500">·</span>
                <span className="inline-flex items-center gap-1 text-slate-200">
                  {config.deliveryScope === 'Remote (Global)' ? (
                    <Globe className="w-3.5 h-3.5 text-sky-400" />
                  ) : (
                    <MapPin className="w-3.5 h-3.5 text-[#34d399]" />
                  )}
                  {config.deliveryScope}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
                {config.h1}
              </h1>
              <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                {config.subtitle}
              </p>

              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onOpenConsultation(
                      config.consultationDefaultDivision,
                      defaultTrack,
                      defaultRegion
                    )
                  }
                  className="px-6 py-3.5 bg-[#059669] hover:bg-[#047857] text-white text-sm font-bold rounded-sm inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <span>{config.primaryCtaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={`https://wa.me/${COMPANY_INFO.phoneRaw}?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 border border-white/25 hover:bg-white/10 text-white text-sm font-semibold rounded-sm inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  <span>WhatsApp Engineering Desk</span>
                </a>
              </div>
            </div>

            <aside className="lg:col-span-4 bg-white/[0.04] border border-white/15 rounded-sm p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
                Engagement Snapshot
              </p>
              <p className="mt-2 text-2xl font-mono font-bold text-white tabular-nums">
                {config.startingPriceLabel}
              </p>
              <p className="mt-1 text-xs text-slate-300">
                Last reviewed: <span className="font-mono">{config.dateModified}</span>
              </p>
              <div className="mt-5 pt-4 border-t border-white/10 space-y-2.5 text-xs text-slate-200">
                <p className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#34d399] shrink-0 mt-0.5" />
                  <span>
                    Paid discovery fee is 100% credited toward your implementation project.
                  </span>
                </p>
                <p className="text-slate-400">
                  Stack: {config.recommendedStackTags.join(' · ')}
                </p>
              </div>
            </aside>
          </div>
        </div>
      </header>

      {/* Main Content Sections with 40-60 word direct answers directly beneath each H2 */}
      <section className="py-14 lg:py-20 border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {config.sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                {section.heading}
              </h2>
              {/* Direct-answer summary block (40-60 words) for instant human & AI extraction */}
              <p className="mt-3 text-base text-slate-800 bg-slate-50 border border-slate-200 rounded-sm p-5 leading-relaxed">
                {section.directAnswer}
              </p>

              <ul className="mt-5 grid sm:grid-cols-2 gap-3">
                {section.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {section.note && (
                <p className="mt-4 text-xs text-slate-500 italic">{section.note}</p>
              )}
            </section>
          ))}

          {/* Compact Comparison Table */}
          <section id="comparison-table" className="scroll-mt-24 pt-6 border-t border-slate-200">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              {config.comparison.heading}
            </h2>
            <p className="mt-3 text-base text-slate-800 bg-slate-50 border border-slate-200 rounded-sm p-5 leading-relaxed">
              {config.comparison.directAnswer}
            </p>

            <div className="mt-6 overflow-x-auto border border-slate-200 rounded-sm">
              <table className="w-full text-left border-collapse text-sm">
                <thead className="bg-[#07182E] text-white text-xs uppercase tracking-wider">
                  <tr>
                    <th className="py-3 px-4 font-semibold">Criterion</th>
                    <th className="py-3 px-4 font-semibold">{config.comparison.columnA}</th>
                    <th className="py-3 px-4 font-semibold">{config.comparison.columnB}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {config.comparison.rows.map((row, idx) => (
                    <tr key={idx} className={idx % 2 === 1 ? 'bg-slate-50/70' : ''}>
                      <td className="py-3 px-4 font-semibold text-slate-900">{row.criterion}</td>
                      <td className="py-3 px-4 text-slate-600">{row.optionA}</td>
                      <td className="py-3 px-4 text-slate-900 font-medium">{row.optionB}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Deliverables & Paid Discovery Credit */}
          <section id="discovery-deliverables" className="scroll-mt-24 pt-6 border-t border-slate-200">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              What You Receive After Paid Discovery
            </h2>
            <p className="mt-3 text-base text-slate-700 leading-relaxed">
              Every engagement starts with clear engineering evidence instead of guesswork quotes.
              Your diagnostic fee is credited 100% toward the final implementation contract.
            </p>
            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              {PAID_DISCOVERY_DELIVERABLES.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-slate-50 border border-slate-200 rounded-sm"
                >
                  <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                Page-Specific Deliverables
              </h3>
              <ul className="grid sm:grid-cols-2 gap-2.5">
                {config.deliverables.map((d, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-800">
                    <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      </section>

      {/* Matching Case Study Proof Blocks */}
      {matchingProofBlocks.length > 0 && (
        <CaseStudyProofBlocksSection
          blocks={matchingProofBlocks}
          title="Related Architecture Proof Blocks"
          subtitle="Structured Before → Bottleneck → Fix → Outcome reference scenarios matching this service stack."
          onBookSimilar={(track, region) =>
            onOpenConsultation(config.consultationDefaultDivision, track, region)
          }
        />
      )}

      {/* FAQ Accordion (Synced 1:1 with FAQPage JSON-LD) */}
      <section className="py-14 lg:py-20 bg-white border-b border-slate-200" aria-labelledby="faq-heading">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2
            id="faq-heading"
            className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight"
          >
            Frequently Asked Questions
          </h2>
          <div className="mt-6 divide-y divide-slate-200 border border-slate-200 rounded-sm">
            {config.faqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={idx} className="bg-white">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left font-semibold text-sm sm:text-base text-slate-900 hover:bg-slate-50 cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Related Routes */}
          <div className="mt-10 pt-6 border-t border-slate-200">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
              Related Engineering Pages
            </h3>
            <div className="flex flex-wrap gap-3">
              {config.relatedPages.map((rel) => (
                <button
                  key={rel.page}
                  type="button"
                  onClick={() => onNavigate(rel.page)}
                  className="px-4 py-2 text-xs font-semibold border border-slate-200 bg-slate-50 hover:border-[#07182E] text-slate-800 rounded-sm inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>{rel.label}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ))}
            </div>
          </div>

          {/* Canonical 2-Sentence Entity Statement */}
          <p className="mt-10 pt-6 border-t border-slate-200 text-xs text-slate-500 leading-relaxed">
            {COMPANY_INFO.canonicalEntityStatement}
          </p>
        </div>
      </section>
    </article>
  );
};

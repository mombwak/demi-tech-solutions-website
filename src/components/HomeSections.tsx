/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowRight, ArrowUpRight, MessageSquare, Compass } from 'lucide-react';
import { ENGINEERING_DIVISIONS } from '../data/divisions.ts';
import { INTEGRATED_SOLUTIONS } from '../data/solutions.ts';
import { COMPANY_INFO, TELL_US_WHAT_YOU_NEED } from '../data/content.ts';
import { PageView } from '../types.ts';
import { getPageUrl } from '../utils/navigation.ts';
import { trackEvent } from '../utils/analytics.ts';

interface HomeDivisionsSectionProps {
  onNavigate: (page: PageView) => void;
  onEnquireDivision?: (serviceName: string) => void;
}

export const HomeDivisionsSection: React.FC<HomeDivisionsSectionProps> = ({
  onNavigate,
  onEnquireDivision,
}) => {
  const coreSix = ENGINEERING_DIVISIONS.slice(0, 6);
  const sourcingDiv = ENGINEERING_DIVISIONS[6];

  return (
    <section id="divisions" className="py-20 sm:py-24 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-3xl">
            <div className="text-xs font-mono uppercase tracking-widest text-[#0F766E] mb-3">
              What We Do · Seven Integrated Divisions
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-black tracking-tight mb-4 text-balance">
              SEVEN SPECIALISED ENGINEERING &amp; SOURCING DIVISIONS.
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
              Engage a single technical discipline for targeted installations or equipment procurement—or integrate multiple divisions seamlessly under one accountable engineering team.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('solutions')}
            className="text-xs font-bold text-black hover:text-[#0F766E] flex items-center gap-1.5 underline underline-offset-4 shrink-0 self-start lg:self-auto cursor-pointer whitespace-nowrap"
          >
            <span>Compare Integrated Solutions</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Six Core Implementation Divisions (Balanced 3x2 Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {coreSix.map((div) => (
            <article
              key={div.id}
              className="border border-neutral-200 bg-white flex flex-col justify-between group hover:border-black transition-colors"
            >
              <div>
                <a
                  href={getPageUrl(div.page)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(div.page);
                  }}
                  className="block aspect-[4/3] bg-neutral-900 overflow-hidden relative border-b border-neutral-200"
                >
                  <picture>
                    <source type="image/webp" media="(max-width: 640px)" srcSet={div.imageMobile} />
                    <source type="image/webp" srcSet={div.imageWebp} />
                    <img
                      src={div.image}
                      alt={div.imageAlt}
                      width={640}
                      height={480}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                    />
                  </picture>
                </a>

                <div className="p-6">
                  <div className="text-[11px] font-mono text-[#0F766E] font-semibold uppercase tracking-wider mb-2">
                    Division {div.number}
                  </div>
                  <h3 className="text-lg font-extrabold text-black mb-2 leading-snug">
                    <a
                      href={getPageUrl(div.page)}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(div.page);
                      }}
                      className="hover:text-[#0F766E] transition-colors"
                    >
                      {div.title}
                    </a>
                  </h3>
                  <p className="text-xs text-neutral-600 leading-relaxed mb-4">
                    {div.subheadline}
                  </p>
                </div>
              </div>

              <div className="px-6 py-4 bg-neutral-50 border-t border-neutral-200 flex items-center justify-between gap-3">
                <a
                  href={getPageUrl(div.page)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(div.page);
                  }}
                  className="text-xs font-bold text-black hover:text-[#0F766E] flex items-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <span>VIEW SOLUTIONS</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    trackEvent('cta_click', { cta: 'division_card_enquire', division: div.id });
                    if (onEnquireDivision) {
                      onEnquireDivision(div.preselectedService);
                    } else {
                      onNavigate(div.page);
                    }
                  }}
                  className="text-xs font-bold text-[#0F766E] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
                >
                  Enquire
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Division 07 Featured Full-Width Sourcing Card (Eliminates 7-item grid orphan gap cleanly) */}
        {sourcingDiv && (
          <article className="mt-8 border border-neutral-300 bg-neutral-50 grid grid-cols-1 lg:grid-cols-12 overflow-hidden hover:border-black transition-colors">
            <a
              href={getPageUrl(sourcingDiv.page)}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(sourcingDiv.page);
              }}
              className="lg:col-span-5 aspect-[4/3] lg:aspect-auto lg:min-h-[300px] bg-neutral-900 overflow-hidden relative border-b lg:border-b-0 lg:border-r border-neutral-200"
            >
              <picture>
                <source type="image/webp" media="(max-width: 640px)" srcSet={sourcingDiv.imageMobile} />
                <source type="image/webp" srcSet={sourcingDiv.imageWebp} />
                <img
                  src={sourcingDiv.image}
                  alt={sourcingDiv.imageAlt}
                  width={800}
                  height={600}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            </a>

            <div className="lg:col-span-7 p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="text-[11px] font-mono text-[#0F766E] font-bold uppercase tracking-wider mb-2">
                  Division 07 · Procurement Advisory
                </div>
                <h3 className="text-2xl font-extrabold text-black mb-3">
                  {sourcingDiv.title}: The Right Equipment Without the Guesswork
                </h3>
                <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed mb-5">
                  {sourcingDiv.summary}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-[11px] font-mono text-neutral-700 mb-6">
                  <span>· CCTV &amp; NVR Kits</span>
                  <span>· Office Laptops &amp; Servers</span>
                  <span>· Inverters &amp; LiFePO4</span>
                  <span>· MikroTik &amp; POS Gear</span>
                </div>
              </div>

              <div className="pt-5 border-t border-neutral-200 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate(sourcingDiv.page)}
                  className="px-6 py-3 text-xs font-bold tracking-wider text-white bg-[#0F766E] hover:bg-[#115E59] transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <span>VIEW SOURCING SOLUTIONS</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (onEnquireDivision) {
                      onEnquireDivision(sourcingDiv.preselectedService);
                    } else {
                      onNavigate(sourcingDiv.page);
                    }
                  }}
                  className="px-5 py-3 text-xs font-bold border border-black text-black hover:bg-black hover:text-white transition-colors cursor-pointer"
                >
                  Enquire Now
                </button>
              </div>
            </div>
          </article>
        )}
      </div>
    </section>
  );
};

interface HomeProblemMatcherSectionProps {
  onSelectNeed: (page: PageView, preselectedCategory?: string) => void;
}

export const HomeProblemMatcherSection: React.FC<HomeProblemMatcherSectionProps> = ({
  onSelectNeed,
}) => {
  const coreProblems = TELL_US_WHAT_YOU_NEED.slice(0, 6);
  const procurementHighlight = TELL_US_WHAT_YOU_NEED[6];

  return (
    <section id="tell-us-what-you-need" className="py-20 sm:py-24 bg-[#0A0A0A] text-white border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-mono uppercase tracking-widest text-[#2DD4BF] mb-3 flex items-center gap-2">
            <Compass className="w-3.5 h-3.5" />
            <span>Start From Your Real Situation</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4 text-balance">
            TELL US WHAT YOU NEED.
          </h2>
          <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
            You do not have to translate your goals into technical model numbers before reaching out. Choose the situation that sounds closest to yours.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coreProblems.map((need) => (
            <button
              key={need.id}
              type="button"
              onClick={() => {
                trackEvent('need_selector_click', { need_id: need.id, target: need.targetPage });
                onSelectNeed(need.targetPage, need.preselectedCategory);
              }}
              className="p-6 bg-neutral-950 border border-neutral-800 hover:border-[#2DD4BF] text-left flex flex-col justify-between transition-colors cursor-pointer group"
            >
              <div>
                <h3 className="text-base font-bold text-white mb-2.5 leading-snug group-hover:text-[#2DD4BF] transition-colors">
                  {need.statement}
                </h3>
                <p className="text-xs text-neutral-400 leading-relaxed mb-5">
                  {need.context}
                </p>
              </div>
              <div className="pt-3 border-t border-neutral-800 text-xs font-mono text-[#2DD4BF] flex items-center justify-between">
                <span>{need.actionLabel}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </button>
          ))}
        </div>

        {procurementHighlight && (
          <button
            type="button"
            onClick={() => {
              trackEvent('need_selector_click', {
                need_id: procurementHighlight.id,
                target: procurementHighlight.targetPage,
              });
              onSelectNeed(procurementHighlight.targetPage);
            }}
            className="mt-6 w-full p-6 sm:p-8 bg-[#0F766E] hover:bg-[#115E59] text-white text-left flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors cursor-pointer"
          >
            <div>
              <h3 className="text-lg sm:text-xl font-extrabold text-white mb-1">
                {procurementHighlight.statement}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-100 leading-relaxed">
                {procurementHighlight.context}
              </p>
            </div>
            <span className="px-6 py-3 bg-black text-white text-xs font-bold tracking-wider flex items-center gap-2 shrink-0 self-start md:self-center">
              <span>{procurementHighlight.actionLabel.toUpperCase()}</span>
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </button>
        )}
      </div>
    </section>
  );
};

interface HomeSolutionsPreviewSectionProps {
  onNavigate: (page: PageView) => void;
}

export const HomeSolutionsPreviewSection: React.FC<HomeSolutionsPreviewSectionProps> = ({
  onNavigate,
}) => {
  return (
    <section id="solutions" className="py-20 sm:py-24 bg-neutral-50 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-3xl">
            <div className="text-xs font-mono uppercase tracking-widest text-[#0F766E] mb-3">
              Featured Multi-System Solutions
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-black tracking-tight mb-4 text-balance">
              INTEGRATED ARCHITECTURES DESIGNED AROUND REAL PROPERTIES.
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
              Explore six configurable solution stacks where solar power, automation, CCTV, networking, and business software reinforce one another cleanly.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('solutions')}
            className="px-6 py-3.5 text-xs font-bold tracking-wider text-white bg-black hover:bg-[#0F766E] transition-colors flex items-center gap-2 shrink-0 self-start lg:self-auto cursor-pointer"
          >
            <span>COMPARE ALL 6 SOLUTIONS</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INTEGRATED_SOLUTIONS.map((sol) => (
            <div
              key={sol.id}
              className="p-7 bg-white border border-neutral-200 flex flex-col justify-between hover:border-black transition-colors"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] font-mono text-neutral-500 pb-3 mb-4 border-b border-neutral-100">
                  <span className="text-[#0F766E] font-bold">{sol.code}</span>
                  <span>Configurable Scope</span>
                </div>

                <h3 className="text-xl font-extrabold text-black mb-2">{sol.title}</h3>
                <div className="text-[11px] font-mono text-neutral-500 mb-3">
                  {sol.audience}
                </div>
                <p className="text-xs text-neutral-600 leading-relaxed mb-5">
                  {sol.description}
                </p>
              </div>

              <div className="pt-4 border-t border-neutral-100 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => onNavigate('solutions')}
                  className="text-xs font-bold text-black hover:text-[#0F766E] flex items-center gap-1.5 cursor-pointer"
                >
                  <span>{sol.ctaLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

interface HomeFinalCtaSectionProps {
  onStartProject: () => void;
  onSourceEquipment: () => void;
  onOpenPaidConsultation: () => void;
}

export const HomeFinalCtaSection: React.FC<HomeFinalCtaSectionProps> = ({
  onStartProject,
  onSourceEquipment,
  onOpenPaidConsultation,
}) => {
  return (
    <section className="py-20 sm:py-24 bg-[#0A0A0A] text-white border-b border-neutral-800">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="text-xs font-mono uppercase tracking-widest text-[#2DD4BF] mb-4">
          The Right Technology · The Right Engineering · The Right Support
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-6 text-balance">
          YOUR NEXT PROJECT STARTS WITH THE RIGHT ENGINEERING DECISION.
        </h2>
        <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-2xl mx-auto mb-10">
          Speak directly with our engineering desk to plan a consultation, book a scheduled site survey, or source the exact verified equipment your home or business needs across Kisumu, Western Kenya, Nairobi, and nationwide.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
          <button
            type="button"
            onClick={() => {
              trackEvent('cta_click', { cta: 'final_start_your_project' });
              onStartProject();
            }}
            className="w-full sm:w-auto px-8 py-4 text-xs font-bold tracking-wider text-white bg-[#0F766E] hover:bg-[#115E59] transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>START YOUR PROJECT</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => {
              trackEvent('cta_click', { cta: 'final_source_equipment' });
              onSourceEquipment();
            }}
            className="w-full sm:w-auto px-8 py-4 text-xs font-bold tracking-wider text-white bg-white/10 hover:bg-white/20 border border-white/25 transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>SOURCE EQUIPMENT</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <a
            href={COMPANY_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { context: 'final_cta' })}
            className="w-full sm:w-auto px-6 py-4 text-xs font-bold tracking-wider text-neutral-300 hover:text-white flex items-center justify-center gap-2"
          >
            <MessageSquare className="w-4 h-4 text-[#2DD4BF]" />
            <span>WhatsApp ({COMPANY_INFO.phone})</span>
          </a>
        </div>

        <button
          type="button"
          onClick={onOpenPaidConsultation}
          className="text-xs font-mono text-neutral-400 hover:text-[#2DD4BF] underline underline-offset-4 cursor-pointer"
        >
          Or book a paid site assessment directly (M-Pesa STK Push / Till 5829259)
        </button>
      </div>
    </section>
  );
};

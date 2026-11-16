/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowRight, ArrowUpRight, MessageSquare } from 'lucide-react';
import { ENGINEERING_DIVISIONS } from '../data/divisions.ts';
import { INTEGRATED_SOLUTIONS } from '../data/solutions.ts';
import { COMPANY_INFO } from '../data/content.ts';
import { PageView } from '../types.ts';
import { getPageUrl } from '../utils/navigation.ts';
import { trackEvent } from '../utils/analytics.ts';

interface HomeDivisionsSectionProps {
  onNavigate: (page: PageView) => void;
}

export const HomeDivisionsSection: React.FC<HomeDivisionsSectionProps> = ({
  onNavigate,
}) => {
  return (
    <section id="divisions" className="py-20 sm:py-24 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-3xl">
            <div className="text-xs font-mono uppercase tracking-widest text-[#0F766E] mb-3">
              Specialised Disciplines
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-black tracking-tight mb-4 text-balance">
              OUR ENGINEERING DIVISIONS.
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
              Six coordinated technical divisions working independently for targeted upgrades—or unified seamlessly on full-property projects.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('solutions')}
            className="text-xs font-bold text-black hover:text-[#0F766E] flex items-center gap-1.5 underline underline-offset-4 shrink-0 self-start lg:self-auto cursor-pointer"
          >
            <span>Compare Multi-System Packages</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ENGINEERING_DIVISIONS.map((div) => (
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

              <div className="px-6 py-4 bg-neutral-50 border-t border-neutral-200 flex items-center justify-between">
                <a
                  href={getPageUrl(div.page)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(div.page);
                  }}
                  className="text-xs font-bold text-black group-hover:text-[#0F766E] flex items-center gap-1.5 transition-colors"
                >
                  <span>LEARN MORE</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <span className="text-[11px] font-mono text-neutral-400">
                  {div.categories.length} Categories
                </span>
              </div>
            </article>
          ))}
        </div>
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
              Configurable Turnkey Stacks
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-black tracking-tight mb-4 text-balance">
              INTEGRATED TECHNOLOGY SOLUTIONS.
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
              For new builds, renovations, or multi-system upgrades, we combine relevant engineering divisions into tailored project architectures—never rigid off-the-shelf bundles.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('solutions')}
            className="px-6 py-3.5 text-xs font-bold tracking-wider text-white bg-black hover:bg-[#0F766E] transition-colors flex items-center gap-2 shrink-0 self-start lg:self-auto cursor-pointer"
          >
            <span>EXPLORE ALL 5 SOLUTIONS</span>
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
  onOpenPaidConsultation: () => void;
}

export const HomeFinalCtaSection: React.FC<HomeFinalCtaSectionProps> = ({
  onStartProject,
  onOpenPaidConsultation,
}) => {
  return (
    <section className="py-20 sm:py-24 bg-[#0A0A0A] text-white border-b border-neutral-800">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="text-xs font-mono uppercase tracking-widest text-[#2DD4BF] mb-4">
          Start With Structured Assessment
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-6 text-balance">
          PLANNING A NEW PROPERTY, TECHNOLOGY UPGRADE OR INFRASTRUCTURE PROJECT?
        </h2>
        <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-2xl mx-auto mb-10">
          Speak directly with our engineering team to review project feasibility, coordinate design with your architect or contractors, or book a scheduled site assessment in Kisumu, Western Kenya, Nairobi, or nationwide.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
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
            onClick={onOpenPaidConsultation}
            className="w-full sm:w-auto px-7 py-4 text-xs font-bold tracking-wider text-white border border-neutral-700 hover:border-white hover:bg-neutral-900 transition-colors cursor-pointer"
          >
            BOOK PAID ASSESSMENT (KES 2,000 / 5,000)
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
      </div>
    </section>
  );
};

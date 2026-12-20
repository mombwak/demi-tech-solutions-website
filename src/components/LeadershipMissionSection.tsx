/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowRight, ArrowUpRight, Compass, Target, Quote, CheckCircle2 } from 'lucide-react';
import { COMPANY_MISSION_VISION, DIRECTORS_STATEMENT } from '../data/content.ts';

interface LeadershipMissionSectionProps {
  compactHomeMode?: boolean;
  onLearnMore?: () => void;
  onOpenConsultation: () => void;
}

export const LeadershipMissionSection: React.FC<LeadershipMissionSectionProps> = ({
  compactHomeMode = false,
  onLearnMore,
  onOpenConsultation,
}) => {
  return (
    <section
      id="leadership-mission"
      className="py-16 sm:py-24 bg-[#0A0A0A] text-white border-b border-neutral-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Section Heading + Mission & Vision Grid */}
        <div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-xs font-mono uppercase tracking-widest text-[#2DD4BF] mb-3">
                Leadership Mandate · Mission &amp; Vision
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3 text-balance">
                PURPOSE-DRIVEN ENGINEERING FOR KENYAN ENVIRONMENTS.
              </h2>
              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                Every architecture we design and every piece of equipment we specify is governed by a clear operational mandate and direct leadership accountability.
              </p>
            </div>

            {compactHomeMode && onLearnMore && (
              <button
                type="button"
                onClick={onLearnMore}
                className="text-xs font-bold text-[#2DD4BF] hover:underline flex items-center gap-1.5 shrink-0 self-start lg:self-auto cursor-pointer"
              >
                <span>Read Full Corporate Profile</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Syncfusion-Inspired Paired Mission & Vision Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <article className="bg-neutral-950 border border-neutral-800 p-5 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-neutral-800">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#2DD4BF]">
                    {COMPANY_MISSION_VISION.mission.code}
                  </span>
                  <Target className="w-4 h-4 text-[#2DD4BF]" />
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-4">
                  {COMPANY_MISSION_VISION.mission.title}
                </h3>
                <p className="text-sm sm:text-base text-neutral-100 leading-relaxed font-medium mb-4">
                  {COMPANY_MISSION_VISION.mission.statement}
                </p>
              </div>
              <p className="text-xs text-neutral-400 leading-relaxed pt-4 border-t border-neutral-800/80">
                {COMPANY_MISSION_VISION.mission.detail}
              </p>
            </article>

            <article className="bg-neutral-950 border border-neutral-800 p-5 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-neutral-800">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#2DD4BF]">
                    {COMPANY_MISSION_VISION.vision.code}
                  </span>
                  <Compass className="w-4 h-4 text-[#2DD4BF]" />
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-4">
                  {COMPANY_MISSION_VISION.vision.title}
                </h3>
                <p className="text-sm sm:text-base text-neutral-100 leading-relaxed font-medium mb-4">
                  {COMPANY_MISSION_VISION.vision.statement}
                </p>
              </div>
              <p className="text-xs text-neutral-400 leading-relaxed pt-4 border-t border-neutral-800/80">
                {COMPANY_MISSION_VISION.vision.detail}
              </p>
            </article>
          </div>
        </div>

        {/* Director's Statement Executive Panel */}
        <div className="bg-white text-neutral-900 border border-neutral-200 grid grid-cols-1 lg:grid-cols-12">
          {/* Left Executive Column */}
          <div className="lg:col-span-5 bg-neutral-50 p-5 sm:p-10 border-b lg:border-b-0 lg:border-r border-neutral-200 flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-[#0F766E] mb-3 flex items-center gap-2">
                <Quote className="w-3.5 h-3.5" />
                <span>{DIRECTORS_STATEMENT.eyebrow}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight leading-tight mb-5">
                {DIRECTORS_STATEMENT.headline}
              </h3>
              <p className="text-sm sm:text-base font-semibold text-neutral-800 leading-relaxed mb-6">
                {DIRECTORS_STATEMENT.leadQuote}
              </p>
            </div>

            <div className="pt-6 border-t border-neutral-200 space-y-5">
              <div>
                <div className="text-base font-extrabold text-black">
                  {DIRECTORS_STATEMENT.signOffName}
                </div>
                <div className="text-xs font-mono text-[#0F766E] font-bold uppercase tracking-wider mt-0.5">
                  {DIRECTORS_STATEMENT.signOffTitle}
                </div>
                <div className="text-xs font-mono text-neutral-600 mt-0.5">
                  {DIRECTORS_STATEMENT.signOffOrganization}
                </div>
              </div>

              <button
                type="button"
                onClick={onOpenConsultation}
                className="w-full sm:w-auto px-6 py-3.5 text-xs font-bold tracking-wider text-white bg-black hover:bg-[#0F766E] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>SPEAK WITH OUR ENGINEERING DESK</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Statement Body & Commitments */}
          <div className="lg:col-span-7 p-5 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4 text-sm text-neutral-700 leading-relaxed">
              {DIRECTORS_STATEMENT.paragraphs.map((para, index) => (
                <p key={index}>{para}</p>
              ))}
            </div>

            <div className="pt-6 border-t border-neutral-200 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {DIRECTORS_STATEMENT.pillars.map((pillar, i) => (
                <div key={i} className="bg-neutral-50 border border-neutral-200 p-4">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-black mb-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
                    <span>{pillar.label}</span>
                  </div>
                  <p className="text-[11px] text-neutral-600 leading-relaxed">
                    {pillar.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Layers, SlidersHorizontal } from 'lucide-react';
import { INTEGRATED_SOLUTIONS } from '../data/solutions.ts';
import { ENGINEERING_DIVISIONS } from '../data/divisions.ts';
import { PageView } from '../types.ts';
import { Breadcrumbs } from './Breadcrumbs.tsx';
import { ProjectEnquiryForm } from './ProjectEnquiryForm.tsx';
import { trackEvent } from '../utils/analytics.ts';

interface IntegratedSolutionsPageProps {
  onNavigate: (page: PageView) => void;
  onOpenConsultation: () => void;
}

export const IntegratedSolutionsPage: React.FC<IntegratedSolutionsPageProps> = ({
  onNavigate,
  onOpenConsultation,
}) => {
  const [selectedServicesForEnquiry, setSelectedServicesForEnquiry] = useState<string[]>([
    'Integrated Multi-System Solution',
  ]);
  const [selectedSolutionLabel, setSelectedSolutionLabel] = useState<string>(
    'Configurable Multi-System Project Enquiry'
  );

  const handleSelectSolution = (title: string, ctaLabel: string, services: string[]) => {
    setSelectedServicesForEnquiry([...services, 'Integrated Multi-System Solution']);
    setSelectedSolutionLabel(`${title} — Project Specification Request`);
    trackEvent('solution_explore_click', { solution: title, cta: ctaLabel });
    const el = document.getElementById('solutions-enquiry-anchor');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-white text-neutral-900">
      {/* Dark Architectural Banner */}
      <section className="bg-[#0A0A0A] text-white pt-10 pb-16 sm:pt-14 sm:pb-20 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            dark={true}
            onNavigate={onNavigate}
            items={[
              { label: 'Home', page: 'home' },
              { label: 'Integrated Technology Solutions' },
            ]}
          />

          <div className="max-w-3xl">
            <div className="text-xs font-mono uppercase tracking-widest text-[#2DD4BF] mb-3">
              Multi-System Project Architectures
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.12] mb-5 text-balance">
              INTEGRATED TECHNOLOGY SOLUTIONS BUILT AS ONE SYSTEM.
            </h1>
            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed mb-6">
              Instead of managing separate contractors for solar backup, smart controls, security surveillance, structured networks, and business software, Demi Tech Solutions coordinates the entire stack around your property requirements.
            </p>
            <div className="p-4 bg-neutral-950 border border-neutral-800 text-xs text-neutral-300 flex items-start gap-3">
              <SlidersHorizontal className="w-4 h-4 text-[#2DD4BF] shrink-0 mt-0.5" />
              <span>
                <strong className="text-white">Configurable Architectures, Never Rigid Packages:</strong> Each solution below combines relevant engineering divisions and scales cleanly to match building size, legacy wiring, and operational budget.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* The 5 Configurable Integrated Solutions */}
      <section className="py-16 sm:py-24 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {INTEGRATED_SOLUTIONS.map((sol, idx) => (
            <article
              key={sol.id}
              className="border border-neutral-200 bg-white overflow-hidden grid grid-cols-1 lg:grid-cols-12 hover:border-black transition-colors"
            >
              {/* Left Visual & Positioning */}
              <div className="lg:col-span-5 bg-neutral-900 text-white flex flex-col justify-between">
                <div className="aspect-[16/10] w-full overflow-hidden bg-neutral-950 relative">
                  <img
                    src={sol.image}
                    alt={sol.imageAlt}
                    width={800}
                    height={500}
                    className="w-full h-full object-cover"
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5">
                    <div className="text-[11px] font-mono text-[#2DD4BF] uppercase tracking-widest">
                      {sol.code}
                    </div>
                    <h2 className="text-2xl font-extrabold text-white tracking-tight">
                      {sol.title}
                    </h2>
                  </div>
                </div>

                <div className="p-5 sm:p-7 space-y-4">
                  <div className="text-[11px] font-mono text-neutral-400 uppercase tracking-wider">
                    {sol.audience}
                  </div>
                  <p className="text-sm font-semibold text-white leading-snug">
                    {sol.headline}
                  </p>
                  <p className="text-xs text-neutral-300 leading-relaxed">
                    {sol.description}
                  </p>
                </div>
              </div>

              {/* Right Capabilities Breakdown & Custom CTA */}
              <div className="lg:col-span-7 p-5 sm:p-8 flex flex-col justify-between bg-neutral-50">
                <div>
                  <div className="text-xs font-mono uppercase tracking-widest text-neutral-500 mb-4 flex items-center gap-2">
                    <Layers className="w-3.5 h-3.5 text-[#0F766E]" />
                    <span>Integrated Engineering Components (Configurable Scope)</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                    {sol.includedCapabilities.map((cap, cIdx) => (
                      <div key={cIdx} className="bg-white p-4 border border-neutral-200">
                        <button
                          type="button"
                          onClick={() => onNavigate(cap.divisionPage)}
                          className="text-xs font-bold text-[#0F766E] hover:underline text-left mb-1 cursor-pointer flex items-center gap-1"
                        >
                          <span>{cap.divisionTitle}</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                        <p className="text-xs text-neutral-600 leading-relaxed">{cap.scope}</p>
                      </div>
                    ))}
                  </div>

                  <p className="text-[11px] text-neutral-500 font-mono leading-relaxed mb-6">
                    {sol.configurableNote}
                  </p>
                </div>

                <div className="pt-4 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      handleSelectSolution(sol.title, sol.ctaLabel, sol.recommendedServices)
                    }
                    className="px-6 py-3.5 text-xs font-bold tracking-wider text-white bg-black hover:bg-[#0F766E] transition-colors flex items-center gap-2 cursor-pointer"
                  >
                    <span className="uppercase">{sol.ctaLabel}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={onOpenConsultation}
                    className="text-xs font-bold text-black hover:text-[#0F766E] underline underline-offset-4 cursor-pointer"
                  >
                    Or Schedule Paid Technical Assessment
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 9 Divisions Reference Strip */}
      <section className="py-16 bg-neutral-100 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <div className="text-xs font-mono uppercase tracking-widest text-neutral-500 mb-2">
              Individual Engineering Divisions
            </div>
            <h2 className="text-2xl font-extrabold text-black tracking-tight">
              Need a Single Specialist Discipline Instead?
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ENGINEERING_DIVISIONS.map((div) => (
              <button
                key={div.id}
                type="button"
                onClick={() => onNavigate(div.page)}
                className="p-5 bg-white border border-neutral-200 hover:border-black text-left transition-colors cursor-pointer flex items-center justify-between gap-3 group"
              >
                <div>
                  <div className="text-[10px] font-mono text-[#0F766E] uppercase mb-1">
                    Division {div.number}
                  </div>
                  <div className="text-sm font-bold text-black group-hover:text-[#0F766E] transition-colors">
                    {div.title}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-[#0F766E] shrink-0" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Project Enquiry Form */}
      <section id="solutions-enquiry-anchor" className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProjectEnquiryForm
            id="solutions-enquiry-form"
            initialServices={selectedServicesForEnquiry}
            sourcePage="integrated-solutions"
            heading={selectedSolutionLabel}
            onOpenPaidConsultation={onOpenConsultation}
          />
        </div>
      </section>
    </div>
  );
};

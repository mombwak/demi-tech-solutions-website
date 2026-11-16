/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { ArrowUpRight, ArrowRight, CheckCircle2, Info, HelpCircle, MessageSquare } from 'lucide-react';
import { EngineeringDivisionDetail, PageView } from '../types.ts';
import { ENGINEERING_DIVISIONS } from '../data/divisions.ts';
import { COMPANY_INFO } from '../data/content.ts';
import { Breadcrumbs } from './Breadcrumbs.tsx';
import { ProjectEnquiryForm } from './ProjectEnquiryForm.tsx';
import { trackEvent } from '../utils/analytics.ts';

interface ServicePageLayoutProps {
  division: EngineeringDivisionDetail;
  onNavigate: (page: PageView) => void;
  onOpenConsultation: () => void;
}

export const ServicePageLayout: React.FC<ServicePageLayoutProps> = ({
  division,
  onNavigate,
  onOpenConsultation,
}) => {
  useEffect(() => {
    trackEvent('service_division_view', {
      division_id: division.id,
      division_title: division.shortTitle,
    });
  }, [division.id, division.shortTitle]);

  const scrollToEnquiry = () => {
    const el = document.getElementById('division-enquiry');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const otherDivisions = ENGINEERING_DIVISIONS.filter((d) => d.id !== division.id);
  const contextualWhatsappHref = `https://wa.me/${COMPANY_INFO.phoneRaw}?text=${encodeURIComponent(
    `Hello Demi Tech Solutions, I would like an engineering consultation regarding ${division.title}.`
  )}`;

  return (
    <div className="bg-white text-neutral-900">
      {/* Division Hero */}
      <section className="bg-[#0A0A0A] text-white pt-10 pb-16 sm:pt-14 sm:pb-24 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            dark={true}
            onNavigate={onNavigate}
            items={[
              { label: 'Home', page: 'home' },
              { label: 'Solutions', page: 'solutions' },
              { label: division.title },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="text-xs font-mono uppercase tracking-widest text-[#2DD4BF] mb-3">
                Division {division.number} · {division.shortTitle}
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.12] mb-5 text-balance">
                {division.headline}
              </h1>

              <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-2xl mb-4">
                {division.subheadline}
              </p>

              <p className="text-sm text-neutral-400 leading-relaxed max-w-2xl mb-8">
                {division.summary}
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => {
                    trackEvent('cta_click', {
                      cta: division.ctaLabel,
                      division: division.id,
                    });
                    scrollToEnquiry();
                  }}
                  className="px-7 py-4 text-xs font-bold tracking-wider text-white bg-[#0F766E] hover:bg-[#115E59] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span className="uppercase">{division.ctaLabel}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    trackEvent('consultation_modal_open', { division: division.id });
                    onOpenConsultation();
                  }}
                  className="px-6 py-4 text-xs font-bold tracking-wider text-white border border-neutral-700 hover:border-white hover:bg-neutral-900 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>BOOK PAID ASSESSMENT</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={contextualWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('whatsapp_click', {
                      context: 'division_hero',
                      division: division.id,
                    })
                  }
                  className="px-5 py-4 text-xs font-bold tracking-wider text-[#2DD4BF] border border-neutral-800 hover:border-[#2DD4BF] bg-neutral-950 transition-colors flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WHATSAPP ENGINEER</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[4/3] bg-neutral-900 border border-neutral-800 overflow-hidden relative">
                <picture>
                  <source type="image/webp" media="(max-width: 640px)" srcSet={division.imageMobile} />
                  <source type="image/webp" srcSet={division.imageWebp} />
                  <img
                    src={division.image}
                    alt={division.imageAlt}
                    width={800}
                    height={600}
                    className="w-full h-full object-cover"
                    loading="eager"
                    decoding="async"
                  />
                </picture>
              </div>
            </div>
          </div>

          {division.scopeNote && (
            <div className="mt-10 p-4 bg-neutral-950 border border-neutral-800 flex items-start gap-3 text-xs text-neutral-300 leading-relaxed">
              <Info className="w-4 h-4 text-[#2DD4BF] shrink-0 mt-0.5" />
              <span>{division.scopeNote}</span>
            </div>
          )}
        </div>
      </section>

      {/* Engineering Benefits */}
      <section className="py-16 sm:py-20 bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <div className="text-xs font-mono uppercase tracking-widest text-[#0F766E] mb-2">
              Engineering Outcomes
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
              Why Businesses &amp; Property Owners Choose Engineered Delivery
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {division.benefits.map((benefit, idx) => (
              <div key={idx} className="bg-white p-6 border border-neutral-200">
                <div className="text-xs font-mono text-neutral-400 mb-3">
                  0{idx + 1}
                </div>
                <h3 className="text-sm font-bold text-black mb-2">{benefit.title}</h3>
                <p className="text-xs text-neutral-600 leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Structured System Categories / Packages */}
      <section className="py-16 sm:py-24 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <div className="text-xs font-mono uppercase tracking-widest text-neutral-500 mb-2">
              Scope &amp; Architecture Categories
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight mb-3">
              {division.title} Capabilities
            </h2>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Every specification is adapted to your facility layout, electrical environment, and operational objectives following technical review.
            </p>
          </div>

          <div
            className={`grid grid-cols-1 gap-8 ${
              division.categories.length === 3 ? 'lg:grid-cols-3' : 'md:grid-cols-2'
            }`}
          >
            {division.categories.map((cat, idx) => (
              <div
                key={idx}
                className="p-7 bg-white border border-neutral-200 flex flex-col justify-between hover:border-black transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-neutral-100">
                    <div>
                      {cat.subtitle && (
                        <div className="text-[11px] font-mono uppercase tracking-wider text-[#0F766E] mb-1">
                          {cat.subtitle}
                        </div>
                      )}
                      <h3 className="text-lg font-extrabold text-black">{cat.title}</h3>
                    </div>
                    <span className="text-xs font-mono text-neutral-400">
                      0{idx + 1}
                    </span>
                  </div>

                  <p className="text-xs text-neutral-600 leading-relaxed mb-5">
                    {cat.summary}
                  </p>

                  <ul className="space-y-2.5 mb-6">
                    {cat.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs text-neutral-800">
                        <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-neutral-100 flex items-center justify-between gap-3">
                  <span className="text-[11px] font-mono text-neutral-500">
                    {cat.tagNote || 'Scoped via technical consultation'}
                  </span>
                  <button
                    type="button"
                    onClick={scrollToEnquiry}
                    className="text-xs font-bold text-black hover:text-[#0F766E] underline underline-offset-4 shrink-0 cursor-pointer"
                  >
                    Enquire
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Division-Specific Technical Design Considerations */}
      {division.technicalConsiderations && (
        <section className="py-16 sm:py-20 bg-[#0A0A0A] text-white border-b border-neutral-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10">
              <div className="text-xs font-mono uppercase tracking-widest text-[#2DD4BF] mb-2">
                Engineering Standards &amp; Sizing Discipline
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-3">
                {division.technicalConsiderations.title}
              </h2>
              <p className="text-sm text-neutral-300 leading-relaxed">
                {division.technicalConsiderations.summary}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {division.technicalConsiderations.points.map((pt, idx) => (
                <div
                  key={idx}
                  className="p-6 bg-neutral-950 border border-neutral-800 flex flex-col justify-between"
                >
                  <div>
                    <div className="text-[11px] font-mono text-[#2DD4BF] mb-2">
                      SPEC 0{idx + 1}
                    </div>
                    <h3 className="text-sm font-bold text-white mb-2">{pt.heading}</h3>
                    <p className="text-xs text-neutral-300 leading-relaxed">{pt.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Applications + Connected Integrated Solutions */}
      <section className="py-16 sm:py-20 bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <div className="text-xs font-mono uppercase tracking-widest text-neutral-500 mb-2">
              Sector Fit
            </div>
            <h2 className="text-2xl font-extrabold text-black tracking-tight mb-4">
              Where This Division Applies
            </h2>
            <p className="text-xs text-neutral-600 leading-relaxed mb-6">
              Deployed across Kisumu, Western Kenya, Nairobi, and major regional hubs subject to project schedule and location.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
              {division.applications.map((app, i) => (
                <div
                  key={i}
                  className="px-4 py-3 bg-white border border-neutral-200 text-xs font-semibold text-neutral-800 flex items-center justify-between"
                >
                  <span>{app}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-neutral-400" />
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-neutral-500 mb-2">
                System Interoperability
              </div>
              <h2 className="text-2xl font-extrabold text-black tracking-tight mb-4">
                Complementary Engineering Divisions
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {division.relatedSolutions.map((rel, i) => {
                  const isClickable = Boolean(rel.page);
                  return isClickable ? (
                    <button
                      key={i}
                      type="button"
                      onClick={() => rel.page && onNavigate(rel.page)}
                      className="p-5 bg-white border border-neutral-200 hover:border-black text-left transition-colors cursor-pointer group flex flex-col justify-between"
                    >
                      <div>
                        <h3 className="text-sm font-bold text-black group-hover:text-[#0F766E] transition-colors mb-1.5 flex items-center justify-between gap-2">
                          <span>{rel.title}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                        </h3>
                        <p className="text-xs text-neutral-600 leading-relaxed">{rel.summary}</p>
                      </div>
                    </button>
                  ) : (
                    <div key={i} className="p-5 bg-white border border-neutral-200">
                      <h3 className="text-sm font-bold text-black mb-1.5">{rel.title}</h3>
                      <p className="text-xs text-neutral-600 leading-relaxed">{rel.summary}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Key Clarifications / FAQ */}
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-neutral-500 mb-3 flex items-center gap-1.5">
                <HelpCircle className="w-3.5 h-3.5" />
                <span>Engineering Clarifications</span>
              </div>
              <div className="space-y-3">
                {division.faqItems.map((faq, i) => (
                  <div key={i} className="p-5 bg-white border border-neutral-200">
                    <h3 className="text-xs font-bold text-black mb-1.5">{faq.question}</h3>
                    <p className="text-xs text-neutral-600 leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pre-Selected Enquiry Form Section */}
      <section id="division-enquiry" className="py-16 sm:py-24 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProjectEnquiryForm
            id={`enquiry-${division.id}`}
            initialServices={[division.preselectedService]}
            sourcePage={division.id}
            heading={`Start Your ${division.shortTitle} Project`}
            subheading={`Share details about your facility and timeline. Prefer a direct conversation? Call ${COMPANY_INFO.phone} or follow up via WhatsApp.`}
            onOpenPaidConsultation={onOpenConsultation}
          />
        </div>
      </section>

      {/* Explore All Other Engineering Divisions (Strong Internal Linking) */}
      <section className="py-14 bg-neutral-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-neutral-400 mb-1">
                Explore Further
              </div>
              <h2 className="text-xl font-extrabold text-white">
                Other Demi Tech Engineering Divisions
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('solutions')}
              className="text-xs font-bold text-[#2DD4BF] hover:underline flex items-center gap-1.5 cursor-pointer"
            >
              <span>View Integrated Project Solutions</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {otherDivisions.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => onNavigate(d.page)}
                className="p-4 bg-neutral-950 border border-neutral-800 hover:border-[#2DD4BF] text-left transition-colors cursor-pointer group"
              >
                <div className="text-[10px] font-mono text-neutral-500 mb-1">
                  DIVISION {d.number}
                </div>
                <div className="text-xs font-bold text-white group-hover:text-[#2DD4BF] transition-colors mb-1">
                  {d.title}
                </div>
                <div className="text-[11px] text-neutral-400 inline-flex items-center gap-1">
                  <span>View division</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

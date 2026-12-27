/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  ArrowRight,
  CheckCircle2,
  Info,
  HelpCircle,
  MessageSquare,
  ShieldCheck,
} from 'lucide-react';
import { DivisionPackageTier, EngineeringDivisionDetail, PageView } from '../types.ts';
import { ENGINEERING_DIVISIONS } from '../data/divisions.ts';
import { COMPANY_INFO, getDivisionWhatsappUrl } from '../data/content.ts';
import { Breadcrumbs } from './Breadcrumbs.tsx';
import { ProjectEnquiryForm } from './ProjectEnquiryForm.tsx';
import { trackEvent } from '../utils/analytics.ts';

interface ServicePageLayoutProps {
  division: EngineeringDivisionDetail;
  onNavigate: (page: PageView) => void;
  onOpenConsultation: (defaultDivision?: string) => void;
}

export const ServicePageLayout: React.FC<ServicePageLayoutProps> = ({
  division,
  onNavigate,
  onOpenConsultation,
}) => {
  const [selectedPackageLabel, setSelectedPackageLabel] = useState<string>('');

  useEffect(() => {
    setSelectedPackageLabel('');
    trackEvent('service_division_view', {
      division_id: division.id,
      division_title: division.shortTitle,
    });
  }, [division.id, division.shortTitle]);

  const scrollToEnquiry = (pkg?: DivisionPackageTier) => {
    if (pkg) {
      setSelectedPackageLabel(`${pkg.tierCode}: ${pkg.name} (${pkg.startingPrice})`);
      trackEvent('package_quote_click', {
        division: division.id,
        tier: pkg.tierCode,
        package_name: pkg.name,
      });
    }
    const el = document.getElementById('division-enquiry');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const otherDivisions = ENGINEERING_DIVISIONS.filter((d) => d.id !== division.id);
  const contextualWhatsappHref = getDivisionWhatsappUrl(division.id, division.title);

  const getPackageWhatsappHref = (pkg: DivisionPackageTier) =>
    `https://wa.me/${COMPANY_INFO.phoneRaw}?text=${encodeURIComponent(
      `Hello Demi Tech Solutions, please share a tailored quote for ${division.title} — ${pkg.name} (${pkg.startingPrice}).`
    )}`;

  return (
    <div className="bg-white text-neutral-900">
      {/* Division Hero */}
      <section className="bg-[#0A0A0A] text-white pt-10 pb-14 sm:pt-14 sm:pb-20 border-b border-neutral-800">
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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono uppercase tracking-widest mb-3">
                <span className="text-[#2DD4BF]">
                  Division {division.number} · {division.shortTitle}
                </span>
                {division.startingFrom && (
                  <span className="text-neutral-300">· {division.startingFrom}</span>
                )}
              </div>

              <h1 className="text-2xl min-[375px]:text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.1] mb-4 text-balance">
                {division.headline}
              </h1>

              <p className="text-base sm:text-lg text-neutral-200 leading-relaxed max-w-2xl mb-4">
                {division.subheadline}
              </p>

              <p className="text-sm text-neutral-300 leading-relaxed max-w-2xl mb-7">
                {division.summary}
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    trackEvent('consultation_modal_open', {
                      division: division.id,
                      type: 'redeemable_site_survey',
                    });
                    onOpenConsultation(division.preselectedService);
                  }}
                  className="px-6 py-4 min-h-[46px] text-xs font-extrabold tracking-wider text-white bg-[#0F766E] hover:bg-[#115E59] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>BOOK REDEEMABLE SITE SURVEY</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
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
                  className="px-6 py-4 min-h-[46px] text-xs font-extrabold tracking-wider text-black bg-white hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4 text-[#0F766E] shrink-0" />
                  <span>WHATSAPP ENGINEER NOW</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    trackEvent('cta_click', {
                      cta: division.ctaLabel,
                      division: division.id,
                    });
                    scrollToEnquiry();
                  }}
                  className="px-5 py-4 min-h-[46px] text-xs font-bold tracking-wider text-white border border-neutral-700 hover:border-white hover:bg-neutral-900 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span className="uppercase">REQUEST PACKAGE QUOTE</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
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
            <div className="mt-8 p-4 bg-neutral-950 border border-neutral-800 flex items-start gap-3 text-xs text-neutral-300 leading-relaxed">
              <Info className="w-4 h-4 text-[#2DD4BF] shrink-0 mt-0.5" />
              <span>{division.scopeNote}</span>
            </div>
          )}

          {division.page === 'service-security' && (
            <div className="mt-6 p-4 sm:p-5 bg-[#07182E] border border-[#0F766E] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-widest text-[#2DD4BF] mb-1">
                  Transparent Equipment &amp; Labour Guide
                </div>
                <div className="text-sm font-bold text-white">
                  Compare Hikvision Analogue HD &amp; IP CCTV Installation Prices in Kenya
                </div>
                <p className="text-xs text-slate-300 mt-0.5">
                  View 2 to 64 camera indicative budgets, run the 25% installation labour calculator, and send a quote directly via WhatsApp.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('cctv-prices')}
                className="px-5 py-3 min-h-[44px] bg-[#0F766E] hover:bg-[#115E59] text-white text-xs font-bold tracking-wider whitespace-nowrap shrink-0 cursor-pointer flex items-center justify-center gap-2"
              >
                <span>VIEW CCTV PRICES</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Priced SME Deployment Packages (Basic / Business / Enterprise) */}
      {division.packages && division.packages.length > 0 && (
        <section id="service-packages" className="py-16 sm:py-24 bg-white border-b border-neutral-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div className="max-w-3xl">
                <div className="text-xs font-mono uppercase tracking-widest text-[#0F766E] mb-2">
                  Indicative Deployment Packages · Kenya SME Pricing Framework
                </div>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-black tracking-tight mb-3 text-balance">
                  TRANSPARENT PACKAGES BUILT FOR YOUR SCALE.
                </h2>
                <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                  Choose the tier closest to your property or business size. Your redeemable site survey fee (KES 2,000 Remote / From KES 5,000 On-Site) is credited 100% toward your installation when commissioned.
                </p>
              </div>

              <button
                type="button"
                onClick={() => onOpenConsultation(division.preselectedService)}
                className="px-5 py-3 min-h-[44px] text-xs font-bold border border-black text-black hover:bg-black hover:text-white transition-colors shrink-0 self-start lg:self-auto cursor-pointer whitespace-nowrap"
              >
                Book Redeemable Site Survey
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
              {division.packages.map((pkg) => (
                <article
                  key={pkg.tierCode}
                  className={`p-5 sm:p-7 border flex flex-col justify-between transition-colors ${
                    pkg.featured
                      ? 'bg-neutral-50 border-black shadow-sm'
                      : 'bg-white border-neutral-200 hover:border-black'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono pb-3 mb-4 border-b border-neutral-200">
                      <span className="text-[#0F766E] font-bold tracking-wider">
                        {pkg.tierCode} TIER
                      </span>
                      <span className="text-neutral-500">
                        {pkg.featured ? 'Most Popular' : 'Turnkey Scope'}
                      </span>
                    </div>

                    <h3 className="text-xl font-extrabold text-black mb-1.5 leading-snug">
                      {pkg.name}
                    </h3>

                    <div className="text-xl sm:text-2xl font-mono font-extrabold text-[#0F766E] tabular-nums mb-2">
                      {pkg.startingPrice}
                    </div>

                    <div className="text-[11px] font-mono text-neutral-500 mb-3">
                      Best for: {pkg.idealFor}
                    </div>

                    <p className="text-xs text-neutral-700 leading-relaxed mb-5">
                      {pkg.summary}
                    </p>

                    <ul className="space-y-2.5 mb-6">
                      {pkg.deliverables.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs text-neutral-800">
                          <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-neutral-200 space-y-2.5">
                    <button
                      type="button"
                      onClick={() => scrollToEnquiry(pkg)}
                      className="w-full py-3.5 min-h-[44px] text-xs font-bold tracking-wider text-white bg-black hover:bg-[#0F766E] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>REQUEST PACKAGE QUOTE</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>

                    <a
                      href={getPackageWhatsappHref(pkg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent('whatsapp_click', {
                          context: 'service_package_card',
                          division: division.id,
                          tier: pkg.tierCode,
                        })
                      }
                      className="w-full py-3 min-h-[42px] text-xs font-bold tracking-wider text-black border border-neutral-300 hover:border-black bg-white transition-colors flex items-center justify-center gap-2"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-[#0F766E]" />
                      <span>WHATSAPP ON THIS PACKAGE</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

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

      {/* Structured System Categories */}
      <section className="py-16 sm:py-24 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <div className="text-xs font-mono uppercase tracking-widest text-neutral-500 mb-2">
              Detailed Technical Capabilities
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
                className="p-5 sm:p-7 bg-white border border-neutral-200 flex flex-col justify-between hover:border-black transition-colors"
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
                    {cat.tagNote || 'Scoped via redeemable site survey'}
                  </span>
                  <button
                    type="button"
                    onClick={() => scrollToEnquiry()}
                    className="text-xs font-bold text-black hover:text-[#0F766E] underline underline-offset-4 shrink-0 cursor-pointer"
                  >
                    Request Quote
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

            {/* Maintenance Contract Cross-Sell Strip */}
            <div className="mt-10 p-5 sm:p-6 bg-neutral-950 border border-[#0F766E] flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#2DD4BF] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-white mb-1">
                    Keep This System Running Year-Round With a Maintenance &amp; Monitoring Contract
                  </div>
                  <p className="text-xs text-neutral-300 leading-relaxed">
                    Prevent silent drive failures, dust faults, and unplanned downtime from KES 7,500 / month with scheduled site checks and priority remote support.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('maintenance')}
                className="px-5 py-3 min-h-[44px] bg-[#0F766E] hover:bg-[#115E59] text-white text-xs font-bold tracking-wider whitespace-nowrap shrink-0 cursor-pointer flex items-center justify-center gap-2"
              >
                <span>START MAINTENANCE CONTRACT</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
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
            key={`${division.id}-${selectedPackageLabel}`}
            id={`enquiry-${division.id}`}
            initialServices={[division.preselectedService]}
            sourcePage={division.id}
            heading={
              selectedPackageLabel
                ? `Request Quote: ${selectedPackageLabel}`
                : `Request Your ${division.shortTitle} Package Quote`
            }
            subheading={`Share details about your premises and target timeline. General quotes are free, or book a 100% redeemable site survey directly. Direct desk: ${COMPANY_INFO.phone}.`}
            onOpenPaidConsultation={() => onOpenConsultation(division.preselectedService)}
          />
        </div>
      </section>

      {/* Explore All Other Engineering Divisions */}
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {otherDivisions.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => onNavigate(d.page)}
                className="p-4 bg-neutral-950 border border-neutral-800 hover:border-[#2DD4BF] text-left transition-colors cursor-pointer group"
              >
                <div className="flex items-center justify-between gap-2 text-[10px] font-mono text-neutral-400 mb-1">
                  <span>DIVISION {d.number}</span>
                  {d.startingFrom && <span className="text-[#2DD4BF]">{d.startingFrom}</span>}
                </div>
                <div className="text-xs font-bold text-white group-hover:text-[#2DD4BF] transition-colors mb-1">
                  {d.title}
                </div>
                <div className="text-[11px] text-neutral-400 inline-flex items-center gap-1">
                  <span>View packages</span>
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

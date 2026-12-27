/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  MessageSquare,
  Compass,
  BookOpen,
  ShieldCheck,
  CheckCircle2,
  Calculator,
  Camera,
  Sun,
  Wifi,
  ShoppingCart,
  Home,
  Wrench,
  Briefcase,
} from 'lucide-react';
import { ENGINEERING_DIVISIONS } from '../data/divisions.ts';
import { INTEGRATED_SOLUTIONS } from '../data/solutions.ts';
import {
  COMPANY_INFO,
  TELL_US_WHAT_YOU_NEED,
  KENYAN_OPERATING_CONDITIONS,
  DIGITAL_FIELD_GUIDES,
  buildWhatsappUrl,
  getDivisionWhatsappUrl,
} from '../data/content.ts';
import { DigitalFieldGuide, PageView } from '../types.ts';
import { getPageUrl } from '../utils/navigation.ts';
import { trackEvent } from '../utils/analytics.ts';

interface HomeDivisionsSectionProps {
  onNavigate: (page: PageView) => void;
  onEnquireDivision?: (serviceName: string) => void;
  onOpenConsultation?: (defaultDivision?: string) => void;
}

export const HomeKenyanConditionsStrip: React.FC = () => {
  return (
    <section className="bg-neutral-50 border-b border-neutral-200 py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {KENYAN_OPERATING_CONDITIONS.map((item) => (
            <div key={item.code} className="bg-white border border-neutral-200 p-5 flex flex-col justify-between">
              <div>
                <div className="text-[11px] font-mono font-bold text-[#0F766E] uppercase tracking-wider mb-1.5">
                  {item.code}
                </div>
                <h2 className="text-sm font-extrabold text-black mb-2 leading-snug">
                  {item.title}
                </h2>
                <p className="text-xs text-neutral-600 leading-relaxed">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

interface HomeNeedCategoriesSectionProps {
  onNavigate: (page: PageView) => void;
}

export const HomeNeedCategoriesSection: React.FC<HomeNeedCategoriesSectionProps> = ({
  onNavigate,
}) => {
  const categories: {
    id: string;
    label: string;
    title: string;
    description: string;
    targetPage: PageView;
    actionLabel: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'need-security',
      label: '01 · Security & CCTV',
      title: 'Secure my home or business',
      description:
        'Genuine Hikvision CCTV, biometric access control, electric perimeter fencing, alarms, and mobile remote viewing.',
      targetPage: 'cctv-prices',
      actionLabel: 'View CCTV Pricing & Security',
      icon: <Camera className="w-5 h-5 text-[#0F766E]" />,
    },
    {
      id: 'need-solar',
      label: '02 · Solar & Backup',
      title: 'Install solar or backup power',
      description:
        'Load-audited hybrid solar inverters, LiFePO4 battery storage, UPS continuity, and surge protection built for Kenya.',
      targetPage: 'service-solar',
      actionLabel: 'Explore Solar Solutions',
      icon: <Sun className="w-5 h-5 text-[#0F766E]" />,
    },
    {
      id: 'need-business',
      label: '03 · POS, ERP & BI',
      title: 'Improve my business operations',
      description:
        'POS systems, ERPNext & Dolibarr deployment, M-Pesa reconciliation, KRA eTIMS readiness, and Metabase dashboards.',
      targetPage: 'service-business-systems',
      actionLabel: 'Explore Business Systems',
      icon: <Briefcase className="w-5 h-5 text-[#0F766E]" />,
    },
    {
      id: 'need-network',
      label: '04 · Networks & Wi-Fi',
      title: 'Fix my internet or network',
      description:
        'Structured Cat6A cabling, MikroTik dual-WAN/Starlink failover, dead-zone-free Wi-Fi, and tidy server racks.',
      targetPage: 'service-networking',
      actionLabel: 'Fix My Network',
      icon: <Wifi className="w-5 h-5 text-[#0F766E]" />,
    },
    {
      id: 'need-smart',
      label: '05 · Automation',
      title: 'Automate my home or building',
      description:
        'Smart lighting scenes, access locks, video intercoms, climate schedules, and automated gate controls.',
      targetPage: 'service-smart-homes',
      actionLabel: 'Explore Automation',
      icon: <Home className="w-5 h-5 text-[#0F766E]" />,
    },
    {
      id: 'need-rescue',
      label: '06 · Rescue & Support',
      title: 'Repair, maintain or upgrade existing technology',
      description:
        'Recover orphaned DVR/NVR systems, stabilize slow POS/SQL databases, fix faulty cabling, or upgrade aging hardware.',
      targetPage: 'solution-rescue',
      actionLabel: 'Start a System Rescue',
      icon: <Wrench className="w-5 h-5 text-[#0F766E]" />,
    },
  ];

  return (
    <section
      id="what-do-you-need"
      className="py-14 sm:py-20 bg-white border-b border-neutral-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10 sm:mb-12">
          <div className="text-xs font-mono uppercase tracking-widest text-[#0F766E] font-bold mb-2.5">
            Start Where You Are
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-black tracking-tight mb-3 text-balance">
            WHAT DO YOU NEED HELP WITH?
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
            Choose the outcome that matches your home, shop, office, or site. We route you directly to the right engineering team and transparent pricing guidance.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                trackEvent('need_selector_click', { need_id: cat.id, target: cat.targetPage });
                onNavigate(cat.targetPage);
              }}
              className="p-6 bg-neutral-50 border border-neutral-200 hover:border-black hover:bg-white text-left flex flex-col justify-between transition-colors cursor-pointer group min-h-[180px]"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#0F766E] font-semibold">
                    {cat.label}
                  </span>
                  <div className="w-9 h-9 border border-neutral-200 bg-white flex items-center justify-center shrink-0">
                    {cat.icon}
                  </div>
                </div>
                <h3 className="text-lg font-extrabold text-black mb-2 leading-snug group-hover:text-[#0F766E] transition-colors">
                  {cat.title}
                </h3>
                <p className="text-xs text-neutral-600 leading-relaxed mb-5">
                  {cat.description}
                </p>
              </div>
              <div className="pt-3 border-t border-neutral-200 text-xs font-bold text-black group-hover:text-[#0F766E] flex items-center justify-between gap-2">
                <span>{cat.actionLabel}</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

interface HomeCalculatorsPreviewSectionProps {
  onOpenCalculator: (tab: 'cctv' | 'solar' | 'networking' | 'pos') => void;
}

export const HomeCalculatorsPreviewSection: React.FC<HomeCalculatorsPreviewSectionProps> = ({
  onOpenCalculator,
}) => {
  const tools: {
    id: 'cctv' | 'solar' | 'networking' | 'pos';
    code: string;
    title: string;
    summary: string;
    meta: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'cctv',
      code: 'TOOL 01',
      title: '8-Step CCTV Quotation Calculator',
      summary:
        'Compare Analogue HD vs IP NVR systems, recorder sizing, cabling scope, and transparent 25% installation labour.',
      meta: 'Analogue from KES 20,000 · IP from KES 30,000',
      icon: <Camera className="w-5 h-5 text-[#2DD4BF]" />,
    },
    {
      id: 'solar',
      code: 'TOOL 02',
      title: 'Solar Backup Sizing Calculator',
      summary:
        'Add appliances, wattage, and runtime hours to estimate required inverter capacity, LiFePO4 battery bank, and PV array.',
      meta: 'Instant load & autonomy estimate',
      icon: <Sun className="w-5 h-5 text-[#2DD4BF]" />,
    },
    {
      id: 'networking',
      code: 'TOOL 03',
      title: 'Networking & Wi-Fi Estimator',
      summary:
        'Size Ethernet drops, PoE switching, access points, and dual-WAN failover hardware for offices, hotels, or campuses.',
      meta: 'Structured cabling & ISP scope',
      icon: <Wifi className="w-5 h-5 text-[#2DD4BF]" />,
    },
    {
      id: 'pos',
      code: 'TOOL 04',
      title: 'POS System Configurator',
      summary:
        'Configure terminals, receipt printers, barcode scanners, M-Pesa reconciliation, and KRA eTIMS workflow requirements.',
      meta: 'ERPNext · Dolibarr · SambaPOS',
      icon: <ShoppingCart className="w-5 h-5 text-[#2DD4BF]" />,
    },
  ];

  return (
    <section
      id="quotation-calculators"
      className="py-16 sm:py-20 bg-[#0A0A0A] text-white border-b border-neutral-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-3xl">
            <div className="text-xs font-mono uppercase tracking-widest text-[#2DD4BF] mb-2.5 flex items-center gap-2">
              <Calculator className="w-3.5 h-3.5" />
              <span>Free Interactive Estimators · No Sign-Up Required</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-3 text-balance">
              PLAN YOUR BUDGET BEFORE YOU CALL.
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
              Use our four engineering calculators to build a clear scope, print or save your summary, and send it straight to our Kisumu engineering desk via WhatsApp.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenCalculator('cctv')}
            className="px-6 py-3.5 min-h-[44px] text-xs font-bold tracking-wider text-black bg-white hover:bg-[#2DD4BF] transition-colors flex items-center gap-2 shrink-0 self-start lg:self-auto cursor-pointer whitespace-nowrap"
          >
            <span>OPEN ALL CALCULATORS</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {tools.map((tool) => (
            <button
              key={tool.id}
              type="button"
              onClick={() => {
                trackEvent('calculator_used', { calculator: tool.id, source: 'home_preview' });
                onOpenCalculator(tool.id);
              }}
              className="p-5 sm:p-6 bg-neutral-950 border border-neutral-800 hover:border-[#2DD4BF] text-left flex flex-col justify-between transition-colors cursor-pointer group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-[11px] font-mono text-[#2DD4BF] font-bold">
                    {tool.code}
                  </span>
                  {tool.icon}
                </div>
                <h3 className="text-base font-extrabold text-white mb-2 leading-snug group-hover:text-[#2DD4BF] transition-colors">
                  {tool.title}
                </h3>
                <p className="text-xs text-neutral-400 leading-relaxed mb-4">
                  {tool.summary}
                </p>
              </div>
              <div className="pt-3 border-t border-neutral-800 space-y-2">
                <div className="text-[11px] font-mono text-neutral-300 tabular-nums">
                  {tool.meta}
                </div>
                <div className="text-xs font-bold text-[#2DD4BF] flex items-center justify-between">
                  <span>Launch Calculator</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export const HomeDivisionsSection: React.FC<HomeDivisionsSectionProps> = ({
  onNavigate,
  onEnquireDivision,
}) => {
  const coreSix = ENGINEERING_DIVISIONS.slice(0, 6);
  const sourcingDiv = ENGINEERING_DIVISIONS[6];
  const softwareDataTwo = ENGINEERING_DIVISIONS.slice(7, 9);

  return (
    <section id="divisions" className="py-16 sm:py-24 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-3xl">
            <div className="text-xs font-mono uppercase tracking-widest text-[#0F766E] mb-3">
              Packaged Systems · Divisions 01 – 09
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-black tracking-tight mb-4 text-balance">
              PACKAGED ENGINEERING, SOFTWARE &amp; DATA SOLUTIONS.
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
              Every division includes clear Basic, Business, and Enterprise starting tiers built for Kenyan shops, supermarkets, clinics, hotels, warehouses, and homes—verified by site survey before you commit.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('solutions')}
            className="text-xs font-bold text-black hover:text-[#0F766E] flex items-center gap-1.5 underline underline-offset-4 shrink-0 self-start lg:self-auto cursor-pointer whitespace-nowrap min-h-[40px]"
          >
            <span>Compare Integrated Solutions</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Six Core Implementation Divisions (Balanced 3x2 Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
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

                <div className="p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono mb-2">
                    <span className="text-[#0F766E] font-semibold uppercase tracking-wider">
                      Core Division {div.number}
                    </span>
                    {div.startingFrom && (
                      <span className="font-bold text-black tabular-nums">
                        {div.startingFrom}
                      </span>
                    )}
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

                  {/* Concise Key Services List */}
                  <ul className="space-y-1.5 mb-4 pt-3 border-t border-neutral-100">
                    {div.categories.slice(0, 4).map((cat) => (
                      <li key={cat.title} className="flex items-start gap-2 text-[11px] text-neutral-800">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0F766E] shrink-0 mt-0.5" />
                        <span className="leading-snug">{cat.title}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Customer Benefit Statement */}
                  {div.benefits[0] && (
                    <p className="text-[11px] text-neutral-600 bg-neutral-50 border border-neutral-200 px-3 py-2 leading-relaxed">
                      <strong className="text-black font-semibold">Outcome:</strong> {div.benefits[0].description}
                    </p>
                  )}
                </div>
              </div>

              <div className="px-5 sm:px-6 py-3.5 bg-neutral-50 border-t border-neutral-200 space-y-2.5">
                <div className="flex items-center justify-between gap-3">
                  <a
                    href={getPageUrl(div.page)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(div.page);
                    }}
                    className="text-xs font-bold text-black hover:text-[#0F766E] flex items-center gap-1.5 transition-colors whitespace-nowrap py-1"
                  >
                    <span>EXPLORE PACKAGES</span>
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
                    className="text-xs font-bold text-[#0F766E] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap py-1"
                  >
                    Request Quote
                  </button>
                </div>
                <a
                  href={getDivisionWhatsappUrl(div.id, div.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('whatsapp_click', {
                      context: 'home_division_card',
                      division: div.id,
                    })
                  }
                  className="w-full py-2 px-3 min-h-[38px] text-[11px] font-bold text-black bg-white border border-neutral-300 hover:border-[#0F766E] hover:text-[#0F766E] transition-colors flex items-center justify-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
                  <span>WhatsApp {div.shortTitle} Engineer</span>
                </a>
                {div.page === 'service-security' && (
                  <a
                    href={getPageUrl('cctv-prices')}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('cctv-prices');
                    }}
                    className="w-full py-2 px-3 min-h-[38px] text-[11px] font-bold text-white bg-[#07182E] hover:bg-[#0F766E] transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>CCTV Prices &amp; 25% Calculator</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Division 07 Featured Full-Width Sourcing Card */}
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

            <div className="lg:col-span-7 p-6 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono mb-2">
                  <span className="text-[#0F766E] font-bold uppercase tracking-wider">
                    Division 07 · Procurement Advisory
                  </span>
                  {sourcingDiv.startingFrom && (
                    <span className="font-bold text-black tabular-nums">
                      Bundles {sourcingDiv.startingFrom}
                    </span>
                  )}
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-black mb-3">
                  {sourcingDiv.title}: Genuine Hardware Without Counterfeit Risk
                </h3>
                <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed mb-5">
                  {sourcingDiv.summary}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-[11px] font-mono text-neutral-700 mb-6">
                  <span>· CCTV &amp; Security Kits</span>
                  <span>· POS Terminals &amp; Printers</span>
                  <span>· Laptops &amp; Servers</span>
                  <span>· Inverters &amp; LiFePO4</span>
                </div>
              </div>

              <div className="pt-5 border-t border-neutral-200 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate(sourcingDiv.page)}
                  className="px-6 py-3.5 min-h-[44px] text-xs font-bold tracking-wider text-white bg-[#0F766E] hover:bg-[#115E59] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>VIEW SOURCING PACKAGES</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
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
                  className="px-5 py-3.5 min-h-[44px] text-xs font-bold border border-black text-black hover:bg-black hover:text-white transition-colors cursor-pointer text-center"
                >
                  Request Package Quote
                </button>
              </div>
            </div>
          </article>
        )}

        {/* Divisions 08 & 09: Balanced 2-Column Enterprise Software & Data Analytics Row */}
        {softwareDataTwo.length > 0 && (
          <div className="mt-10 pt-10 border-t border-neutral-200">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-widest text-[#0F766E] font-semibold mb-1.5">
                  Enterprise Software &amp; Data Analytics
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-black tracking-tight">
                  ERPNext Implementation &amp; SQL / Metabase Business Intelligence
                </h3>
              </div>
              <p className="text-xs text-neutral-500 max-w-md">
                Open-source ERP deployment (zero per-seat software fees) and read-only SQL reporting dashboards for Kenyan retail, hospitality, and distribution teams.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {softwareDataTwo.map((div) => (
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

                    <div className="p-5 sm:p-6">
                      <div className="flex items-center justify-between gap-2 text-[11px] font-mono mb-2">
                        <span className="text-[#0F766E] font-semibold uppercase tracking-wider">
                          Division {div.number} · {div.shortTitle}
                        </span>
                        {div.startingFrom && (
                          <span className="font-bold text-black tabular-nums">
                            {div.startingFrom}
                          </span>
                        )}
                      </div>
                      <h4 className="text-lg font-extrabold text-black mb-2 leading-snug">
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
                      </h4>
                      <p className="text-xs text-neutral-600 leading-relaxed mb-3">
                        {div.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 sm:px-6 py-3.5 bg-neutral-50 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-3">
                    <a
                      href={getPageUrl(div.page)}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(div.page);
                      }}
                      className="text-xs font-bold text-black hover:text-[#0F766E] flex items-center gap-1.5 transition-colors py-1"
                    >
                      <span>VIEW PACKAGES &amp; SCOPE</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </a>
                    <div className="flex items-center gap-4">
                      <a
                        href={getDivisionWhatsappUrl(div.id, div.title)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackEvent('whatsapp_click', {
                            context: 'home_division_card',
                            division: div.id,
                          })
                        }
                        className="text-xs font-bold text-neutral-700 hover:text-[#0F766E] inline-flex items-center gap-1 whitespace-nowrap py-1"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-[#0F766E]" />
                        <span>WhatsApp</span>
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
                        className="text-xs font-bold text-[#0F766E] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap py-1"
                      >
                        Request Quote
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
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
    <section id="tell-us-what-you-need" className="py-16 sm:py-24 bg-[#0A0A0A] text-white border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-mono uppercase tracking-widest text-[#2DD4BF] mb-3 flex items-center gap-2">
            <Compass className="w-3.5 h-3.5" />
            <span>Start From Your Operational Bottleneck</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-4 text-balance">
            TELL US WHAT YOU NEED TO FIX.
          </h2>
          <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
            You do not have to translate business pain points into model numbers before reaching out. Select the problem closest to yours to view recommended packages.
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

interface HomeFieldGuidesSectionProps {
  onNavigateInsights: () => void;
  onOrderGuide: (guide: DigitalFieldGuide) => void;
}

export const HomeFieldGuidesSection: React.FC<HomeFieldGuidesSectionProps> = ({
  onNavigateInsights,
  onOrderGuide,
}) => {
  return (
    <section id="field-guides" className="py-16 sm:py-24 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <div className="text-xs font-mono uppercase tracking-widest text-[#0F766E] mb-3 flex items-center gap-2">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Knowledge Centre · Practical Playbooks &amp; Templates</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-black tracking-tight mb-4 text-balance">
              FIELD GUIDES, LOAD WORKBOOKS &amp; CONFIGURATION KITS.
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
              Managing an in-house technical team or planning a phased rollout? Purchase our tested spreadsheets, RouterOS scripts, POS SOPs, and engineering checklists 24/7 via M-Pesa Till {COMPANY_INFO.mpesaTillNumber}.
            </p>
          </div>

          <button
            type="button"
            onClick={onNavigateInsights}
            className="px-5 py-3 text-xs font-bold tracking-wider text-black border border-black hover:bg-black hover:text-white transition-colors flex items-center gap-2 shrink-0 self-start lg:self-auto cursor-pointer whitespace-nowrap"
          >
            <span>BROWSE KNOWLEDGE CENTRE</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {DIGITAL_FIELD_GUIDES.map((guide) => (
            <article
              key={guide.id}
              className="border border-neutral-200 bg-neutral-50 p-5 sm:p-6 flex flex-col justify-between hover:border-black transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono pb-3 mb-3 border-b border-neutral-200">
                  <span className="text-[#0F766E] font-bold">{guide.code}</span>
                  <span className="font-extrabold text-black tabular-nums">
                    KES {guide.priceKes.toLocaleString()}
                  </span>
                </div>

                <div className="text-[11px] font-mono text-neutral-500 mb-1.5">
                  {guide.format}
                </div>

                <h3 className="text-base font-extrabold text-black mb-2 leading-snug">
                  {guide.title}
                </h3>

                <p className="text-xs text-neutral-600 leading-relaxed mb-4">
                  {guide.summary}
                </p>

                <ul className="space-y-1.5 mb-5">
                  {guide.includedAssets.map((asset, i) => (
                    <li key={i} className="flex items-start gap-2 text-[11px] text-neutral-800">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0F766E] shrink-0 mt-0.5" />
                      <span>{asset}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-neutral-200 space-y-2">
                <button
                  type="button"
                  onClick={() => {
                    trackEvent('field_guide_select', { guide_id: guide.id, price: guide.priceKes });
                    onOrderGuide(guide);
                  }}
                  className="w-full py-3 min-h-[44px] text-xs font-bold tracking-wider text-white bg-black hover:bg-[#0F766E] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>ORDER KIT (KES {guide.priceKes.toLocaleString()})</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
                <a
                  href={buildWhatsappUrl(
                    `Hello Demi Tech Solutions. I would like to ask about "${guide.title}" (${guide.code}, KES ${guide.priceKes.toLocaleString()}) before ordering.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('product_enquiry_click', {
                      product_id: guide.id,
                      product_title: guide.title,
                      source: 'home_field_guides',
                    })
                  }
                  className="w-full py-2.5 min-h-[40px] text-[11px] font-bold tracking-wider text-black bg-white border border-neutral-300 hover:border-[#0F766E] hover:text-[#0F766E] transition-colors flex items-center justify-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
                  <span>ASK ABOUT THIS PRODUCT</span>
                </a>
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
    <section id="solutions" className="py-16 sm:py-24 bg-neutral-50 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-3xl">
            <div className="text-xs font-mono uppercase tracking-widest text-[#0F766E] mb-3">
              Featured Multi-System Stacks
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-black tracking-tight mb-4 text-balance">
              INTEGRATED ARCHITECTURES DESIGNED AROUND REAL PROPERTIES.
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
              Combine solar power, automation, CCTV, networking, and business software under one accountable engineering team.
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
              className="p-6 sm:p-7 bg-white border border-neutral-200 flex flex-col justify-between hover:border-black transition-colors"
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
    <section className="py-16 sm:py-24 bg-[#0A0A0A] text-white border-b border-neutral-800">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="text-xs font-mono uppercase tracking-widest text-[#2DD4BF] mb-4">
          {COMPANY_INFO.tagline}
        </div>
        <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-6 text-balance">
          LET&apos;S FIND THE RIGHT TECHNOLOGY SOLUTION FOR YOUR BUSINESS.
        </h2>
        <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-2xl mx-auto mb-9">
          Whether you are securing your premises, improving your infrastructure or automating business operations, our team is ready to discuss your requirements.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-6">
          <button
            type="button"
            onClick={() => {
              trackEvent('cta_click', { cta: 'final_discuss_your_project' });
              onStartProject();
            }}
            className="w-full sm:w-auto px-7 py-4 min-h-[46px] text-xs font-extrabold tracking-wider text-white bg-[#0F766E] hover:bg-[#115E59] transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>DISCUSS YOUR PROJECT</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" />
          </button>

          <a
            href={COMPANY_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { context: 'final_cta' })}
            className="w-full sm:w-auto px-7 py-4 min-h-[46px] text-xs font-extrabold tracking-wider text-black bg-white hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2"
          >
            <MessageSquare className="w-4 h-4 text-[#0F766E]" />
            <span>WHATSAPP ENGINEER NOW</span>
          </a>

          <button
            type="button"
            onClick={() => {
              trackEvent('cta_click', { cta: 'final_book_redeemable_survey' });
              onOpenPaidConsultation();
            }}
            className="w-full sm:w-auto px-6 py-4 min-h-[46px] text-xs font-bold tracking-wider text-white bg-white/10 hover:bg-white/20 border border-white/25 transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>BOOK SITE SURVEY</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            trackEvent('cta_click', { cta: 'final_source_equipment' });
            onSourceEquipment();
          }}
          className="text-xs font-mono text-neutral-400 hover:text-[#2DD4BF] underline underline-offset-4 cursor-pointer"
        >
          Or request verified equipment procurement (M-Pesa Buy Goods Till {COMPANY_INFO.mpesaTillNumber} supported)
        </button>
      </div>
    </section>
  );
};

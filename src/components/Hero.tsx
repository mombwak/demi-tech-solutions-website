/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowUpRight, ArrowRight, MessageSquare, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO } from '../data/content.ts';
import { trackEvent } from '../utils/analytics.ts';

import { PageView } from '../types.ts';

interface HeroProps {
  onOpenConsultation: (defaultDivision?: string) => void;
  onSourceEquipment: () => void;
  onStartEnquiry?: () => void;
  onJumpToMaintenance?: () => void;
  onExploreSolutions?: () => void;
  onNavigate?: (page: PageView) => void;
}

const POPULAR_STARTING_TIERS = [
  {
    division: 'CCTV & Security Stabilization / Installs',
    price: 'From KES 45,000',
    scope: 'On-Site (Kenya) · Recovery, Blind-Spot & PoE',
  },
  {
    division: 'POS, ERPNext, Dolibarr & eTIMS',
    price: 'From KES 35,000',
    scope: 'Hybrid · M-Pesa, Tax & Branch Sync',
  },
  {
    division: 'SQL & Metabase BI Dashboards',
    price: 'From USD 350',
    scope: 'Remote (Global) · Live Margin & Void Views',
  },
  {
    division: 'Hybrid Solar & Battery Backup',
    price: 'From KES 85,000',
    scope: 'On-Site (Kenya) · Load-Audited LiFePO4 + UPS',
  },
];

export const Hero: React.FC<HeroProps> = ({
  onOpenConsultation,
  onStartEnquiry,
  onJumpToMaintenance,
  onExploreSolutions,
  onNavigate,
}) => {
  const heroWhatsappUrl = `https://wa.me/${COMPANY_INFO.phoneRaw}?text=${encodeURIComponent(
    COMPANY_INFO.whatsappPrefilledMessage
  )}`;

  const handleExploreClick = () => {
    trackEvent('cta_click', { cta: 'hero_explore_solutions' });
    if (onExploreSolutions) {
      onExploreSolutions();
      return;
    }
    const el = document.getElementById('divisions');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="relative bg-[#0A0A0A] text-white border-b border-neutral-800 overflow-hidden">
      {/* Subtle Architectural Backdrop Image with High-Contrast Scrim */}
      <div className="absolute inset-0 pointer-events-none">
        <picture>
          <source
            type="image/webp"
            media="(max-width: 640px)"
            srcSet="/assets/images/hero_smart_estate_1794513112817-mobile.webp"
          />
          <source
            type="image/webp"
            srcSet="/assets/images/hero_smart_estate_1794513112817.webp"
          />
          <img
            src="/assets/images/hero_smart_estate_1794513112817.jpg"
            alt="Contemporary Kenyan architectural building featuring rooftop solar energy arrays and integrated smart lighting"
            width={1408}
            height={768}
            className="w-full h-full object-cover opacity-30 sm:opacity-35"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/92 to-[#0A0A0A]/65" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-9 pb-12 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Conversion Column */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] sm:text-xs font-mono uppercase tracking-[0.14em] text-[#2DD4BF] mb-3.5 sm:mb-4">
                <span>A Division of Demi Tracking Enterprises</span>
                <span className="text-neutral-500">·</span>
                <span className="text-neutral-300">Kisumu, Kenya</span>
              </div>

              <h1 className="text-[26px] min-[375px]:text-3xl sm:text-5xl lg:text-[46px] font-extrabold text-white tracking-tight leading-[1.08] mb-4 sm:mb-5 text-balance">
                TECHNOLOGY THAT PROTECTS. SYSTEMS THAT PERFORM. SOLUTIONS THAT GROW WITH YOU.
              </h1>

              <div className="w-16 h-0.5 bg-[#2DD4BF] mb-5" />

              <p className="text-base sm:text-lg font-medium text-neutral-100 leading-relaxed max-w-2xl mb-6">
                Demi Tech Solutions designs, installs and supports reliable security, solar, networking and business automation systems for homes and businesses across Kenya.
              </p>

              {/* Primary Conversion CTAs */}
              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 mb-6">
                <button
                  type="button"
                  onClick={() => {
                    trackEvent('cta_click', { cta: 'hero_get_quote' });
                    if (onStartEnquiry) onStartEnquiry();
                    else onOpenConsultation();
                  }}
                  className="px-6 py-3.5 min-h-[46px] text-xs font-extrabold tracking-wider text-white bg-[#0F766E] hover:bg-[#115E59] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>GET A QUOTE</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={handleExploreClick}
                  className="px-6 py-3.5 min-h-[46px] text-xs font-extrabold tracking-wider text-black bg-white hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>EXPLORE OUR SERVICES</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>

                <a
                  href={heroWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { context: 'hero_engineer_now' })}
                  className="px-5 py-3.5 min-h-[46px] text-xs font-bold tracking-wider text-white border border-neutral-600 hover:border-white hover:bg-neutral-900 transition-colors flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4 text-[#2DD4BF] shrink-0" />
                  <span>WHATSAPP AN ENGINEER</span>
                </a>
              </div>

              {/* Two Primary Self-Selection Track CTAs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-5">
                <button
                  type="button"
                  onClick={() => {
                    trackEvent('cta_click', { cta: 'hero_track_rescue' });
                    if (onNavigate) {
                      onNavigate('solution-rescue');
                    } else {
                      onOpenConsultation('Existing Tech Rescue & Audit');
                    }
                  }}
                  className="p-4 text-left bg-[#0F766E] hover:bg-[#115E59] border border-[#2DD4BF]/40 transition-colors cursor-pointer group"
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-teal-100 font-bold">
                      Track 01 · Existing Tech
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-white shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <div className="text-sm sm:text-base font-extrabold text-white">
                    Rescue & Optimize
                  </div>
                  <div className="text-xs text-teal-50/90 mt-1 leading-snug">
                    Fix Hikvision/Dahua DVRs, Wi-Fi drops, slow POS/SQL, eTIMS gaps & solar.
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    trackEvent('cta_click', { cta: 'hero_track_new_deploy' });
                    if (onNavigate) {
                      onNavigate('solution-new-deploy');
                    } else {
                      handleExploreClick();
                    }
                  }}
                  className="p-4 text-left bg-white hover:bg-neutral-100 text-slate-900 border border-white transition-colors cursor-pointer group"
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#0F766E] font-bold">
                      Track 02 · New Builds
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#0F766E] shrink-0 transition-transform group-hover:translate-x-0.5" />
                  </div>
                  <div className="text-sm sm:text-base font-extrabold text-slate-900">
                    Deploy & Standardize
                  </div>
                  <div className="text-xs text-slate-600 mt-1 leading-snug">
                    Turnkey CCTV, cabling, smart locks, solar + ERPNext / SambaPOS.
                  </div>
                </button>
              </div>

              {/* Direct Engineer, Survey & Remote Engineering Links */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mb-7 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => {
                    trackEvent('cta_click', { cta: 'hero_global_remote' });
                    if (onNavigate) {
                      onNavigate('global-remote');
                    } else if (onStartEnquiry) {
                      onStartEnquiry();
                    }
                  }}
                  className="text-sky-300 hover:text-sky-200 inline-flex items-center gap-1.5 underline underline-offset-4 cursor-pointer min-h-[36px]"
                >
                  <span>Global Remote ERP & BI</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    trackEvent('cta_click', { cta: 'hero_book_redeemable_survey' });
                    onOpenConsultation();
                  }}
                  className="text-neutral-200 hover:text-[#2DD4BF] inline-flex items-center gap-1.5 underline underline-offset-4 cursor-pointer min-h-[36px]"
                >
                  <span>Book Paid Discovery (100% Credit)</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>

                <a
                  href={heroWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { context: 'hero_engineer_now' })}
                  className="text-neutral-200 hover:text-[#2DD4BF] inline-flex items-center gap-1.5 underline underline-offset-4 min-h-[36px]"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-[#2DD4BF]" />
                  <span>WhatsApp Engineer</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    trackEvent('cta_click', { cta: 'hero_maintenance_contract' });
                    if (onJumpToMaintenance) onJumpToMaintenance();
                  }}
                  className="text-neutral-200 hover:text-[#2DD4BF] inline-flex items-center gap-1.5 underline underline-offset-4 cursor-pointer min-h-[36px]"
                >
                  <span>Maintenance SLAs</span>
                </button>
              </div>
            </div>

            <div className="pt-4 border-t border-white/15 text-[11px] sm:text-xs text-neutral-300 flex flex-wrap items-center gap-x-5 gap-y-1.5 font-mono">
              <span className="text-white font-semibold">Kisumu, Kenya (On-Site) · Worldwide (Remote)</span>
              <span aria-hidden="true">·</span>
              <span>M-Pesa Till {COMPANY_INFO.mpesaTillNumber}</span>
              <span aria-hidden="true">·</span>
              <span>No Lock-In · Full Ownership</span>
            </div>
          </div>

          {/* Right Packaged Investment & Redeemable Survey Summary Panel */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-neutral-950/95 border border-white/15 p-5 sm:p-6 shadow-2xl">
            <div>
              <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-neutral-800">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#2DD4BF] font-bold">
                  Transparent Starting Packages
                </span>
                <span className="text-[11px] font-mono text-neutral-400">
                  Kenya SME Pricing
                </span>
              </div>

              <div className="divide-y divide-neutral-800/90">
                {POPULAR_STARTING_TIERS.map((item) => (
                  <div key={item.division} className="py-3 first:pt-0">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-xs font-bold text-white leading-snug">
                        {item.division}
                      </span>
                      <span className="text-xs font-mono font-bold text-[#2DD4BF] whitespace-nowrap tabular-nums">
                        {item.price}
                      </span>
                    </div>
                    <div className="text-[11px] text-neutral-400 mt-1">{item.scope}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-neutral-800 bg-neutral-900/70 p-4 space-y-2.5">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#2DD4BF] shrink-0 mt-0.5" />
                <div className="text-xs leading-relaxed">
                  <strong className="text-white block">
                    Redeemable Engineering Site Survey
                  </strong>
                  <span className="text-neutral-300">
                    Remote Review (KES 2,000) or Physical Site Audit (From KES 5,000) is{' '}
                    <strong className="text-white">credited 100%</strong> toward installation when commissioned.
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between text-[11px] font-mono text-neutral-400 pt-1">
                <span className="inline-flex items-center gap-1.5 text-neutral-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#2DD4BF]" />
                  Line-by-line written BOQ included
                </span>
                <button
                  type="button"
                  onClick={() => onOpenConsultation()}
                  className="text-[#2DD4BF] font-bold hover:underline cursor-pointer"
                >
                  Book Survey →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

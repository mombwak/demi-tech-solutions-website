/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowUpRight, ArrowRight, MessageSquare } from 'lucide-react';
import { COMPANY_INFO } from '../data/content.ts';
import { trackEvent } from '../utils/analytics.ts';

interface HeroProps {
  onOpenConsultation: () => void;
  onExploreSolutions: () => void;
  onStartEnquiry?: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenConsultation,
  onExploreSolutions,
  onStartEnquiry,
}) => {
  return (
    <section className="relative bg-[#0A0A0A] text-white border-b border-neutral-800 overflow-hidden">
      {/* Subtle Architectural Backdrop Image with High-Contrast Scrim for Instant Mobile & Desktop Legibility */}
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
            className="w-full h-full object-cover opacity-35 sm:opacity-40"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/90 to-[#0A0A0A]/55" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-16 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          {/* Left Editorial Column */}
          <div className="lg:col-span-8">
            <div className="text-xs font-mono uppercase tracking-[0.18em] text-[#2DD4BF] mb-5">
              Engineering Intelligent Environments · Kisumu, Western Kenya &amp; Nairobi
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold text-white tracking-tight leading-[1.08] mb-6 text-balance">
              ENGINEERING INTELLIGENT SPACES, SECURE PROPERTIES &amp; RESILIENT BUSINESSES.
            </h1>

            <div className="w-16 h-0.5 bg-[#2DD4BF] mb-6" />

            <p className="text-base sm:text-lg text-neutral-200 leading-relaxed max-w-2xl mb-9">
              Demi Tech Solutions designs, integrates, deploys, and maintains hybrid solar energy, smart home automation, commercial security, enterprise networks, business systems, and electrical property technology for discerning homes, hotels, institutions, and businesses across Kenya.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 mb-8">
              <button
                type="button"
                onClick={() => {
                  trackEvent('cta_click', { cta: 'hero_book_consultation' });
                  if (onStartEnquiry) {
                    onStartEnquiry();
                  } else {
                    onOpenConsultation();
                  }
                }}
                className="px-7 py-4 text-xs font-bold tracking-wider text-white bg-[#0F766E] hover:bg-[#115E59] transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-lg whitespace-nowrap"
              >
                <span>BOOK AN ENGINEERING CONSULTATION</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  trackEvent('cta_click', { cta: 'hero_explore_solutions' });
                  onExploreSolutions();
                }}
                className="px-7 py-4 text-xs font-bold tracking-wider text-white bg-white/5 hover:bg-white/15 border border-white/25 transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <span>EXPLORE OUR SOLUTIONS</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { context: 'hero' })}
                className="px-4 py-3 text-xs font-semibold text-neutral-300 hover:text-white flex items-center justify-center gap-2 underline underline-offset-4 whitespace-nowrap"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#2DD4BF]" />
                <span>WhatsApp Desk</span>
              </a>
            </div>

            <div className="pt-5 border-t border-white/15 text-xs text-neutral-400 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono">
              <span>Remote-first consultations &amp; coordinated field dispatch</span>
              <span>Scheduled site assessments only (no walk-in showroom)</span>
            </div>
          </div>

          {/* Right Framed Feature Window (Shows crisp full architectural photograph on desktop without obstructing hero headline) */}
          <div className="hidden lg:block lg:col-span-4">
            <div className="bg-neutral-950/90 border border-white/15 p-2 shadow-2xl">
              <div className="aspect-[4/3] overflow-hidden bg-neutral-900">
                <picture>
                  <source
                    type="image/webp"
                    srcSet="/assets/images/hero_smart_estate_1794513112817.webp"
                  />
                  <img
                    src="/assets/images/hero_smart_estate_1794513112817.jpg"
                    alt="Integrated residential and commercial solar and smart lighting architecture"
                    width={640}
                    height={480}
                    className="w-full h-full object-cover"
                    loading="eager"
                    decoding="async"
                  />
                </picture>
              </div>
              <div className="p-4 flex items-center justify-between text-[11px] font-mono text-neutral-300">
                <span>6 ENGINEERING DIVISIONS</span>
                <span className="text-[#2DD4BF]">ONE INTEGRATOR</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

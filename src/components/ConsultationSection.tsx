/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowUpRight, ShieldCheck, CreditCard, CheckCircle2, MessageSquare } from 'lucide-react';
import { getAdminSettings } from '../utils/storage.ts';
import { COMPANY_INFO } from '../data/content.ts';

interface ConsultationSectionProps {
  onOpenConsultation: (defaultDivision?: string) => void;
}

export const ConsultationSection: React.FC<ConsultationSectionProps> = ({
  onOpenConsultation,
}) => {
  const settings = getAdminSettings();

  const consultationOptions = [
    {
      title: 'Remote Engineering Consultation & System Review',
      fee: `KES ${(settings.consultationFeeRemote ?? 2000).toLocaleString()}`,
      note: '100% Redeemable · Credited Toward Project Commissioning',
      description:
        'Structured video or phone engineering briefing reviewing architectural plans, load estimates, CCTV camera placement, ERPNext scope, or SQL/Metabase feasibility.',
    },
    {
      title: 'On-Site Engineering Survey & BOQ Assessment',
      fee: `From KES ${(settings.consultationFeeLocal ?? 5000).toLocaleString()}`,
      note: '100% Redeemable · Kisumu, Western Kenya, Nairobi & Region',
      description:
        'Scheduled site walk-through measuring inductive loads, testing Wi-Fi/masonry signal loss, checking DB earthing, mapping camera blind spots, and issuing a written Bill of Quantities.',
    },
    {
      title: 'Multi-Division Tender & Infrastructure Design',
      fee: 'Custom BOQ Scope',
      note: 'Commercial Plazas, Hotels, Clinics & Estates',
      description:
        'Full engineering schematics, sub-circuit segregation schedules, structured cable maps, and phase-by-phase tender documentation.',
    },
  ];

  return (
    <section id="site-survey" className="py-16 sm:py-24 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Redeemable Fee Guarantee */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-[#0F766E] mb-3">
                Zero-Guesswork Site Survey · Credited Upon Commissioning
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-black tracking-tight mb-4 text-balance">
                BOOK A SITE SURVEY (100% REDEEMABLE FEE).
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                Free guesswork quotes miss hidden breaker hazards, masonry Wi-Fi dead zones, and camera glare. Our engineers visit your site, perform real measurements, and hand you a written BOQ—and <strong className="text-black">100% of your survey fee is deducted from your installation invoice</strong> when commissioned within 30 days.
              </p>
            </div>

            <div className="p-5 bg-neutral-50 border border-neutral-200 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-mono text-[#0F766E] font-bold uppercase">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>What You Receive From Every Site Survey</span>
              </div>
              <ul className="space-y-2 text-xs text-neutral-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#0F766E] shrink-0 mt-0.5" />
                  <span>Measured electrical load, blind-spot camera layout, or DB / SQL database audit</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#0F766E] shrink-0 mt-0.5" />
                  <span>Transparent itemised Bill of Quantities comparing hardware tiers cleanly</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#0F766E] shrink-0 mt-0.5" />
                  <span>100% of the survey fee credited directly toward installation when approved</span>
                </li>
              </ul>
            </div>

            <div className="p-5 sm:p-6 bg-neutral-950 text-white border border-neutral-800 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono text-[#2DD4BF] uppercase">
                <CreditCard className="w-4 h-4" />
                <span>Instant M-Pesa STK Push or Buy Goods Till</span>
              </div>
              <div className="text-base sm:text-lg font-mono font-extrabold tracking-wide">
                M-Pesa Buy Goods Till: {settings.mpesaTill || COMPANY_INFO.mpesaTillNumber}
              </div>
              <p className="text-xs text-neutral-300 leading-relaxed">
                Lock in your survey slot 24/7 via M-Pesa STK Push or Lipa na M-Pesa Buy Goods Till <strong className="text-white">{settings.mpesaTill || COMPANY_INFO.mpesaTillNumber}</strong>. General project enquiries via form or WhatsApp remain free of charge.
              </p>
            </div>
          </div>

          {/* Right Survey Tiers & Frictionless Actions */}
          <div className="lg:col-span-6 space-y-4">
            {consultationOptions.map((opt) => (
              <div key={opt.title} className="p-5 sm:p-6 bg-neutral-50 border border-neutral-200">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 mb-2">
                  <h3 className="text-base font-extrabold text-black">{opt.title}</h3>
                  <span className="text-sm font-mono font-extrabold text-[#0F766E] tabular-nums whitespace-nowrap">
                    {opt.fee}
                  </span>
                </div>
                <div className="text-[11px] font-mono text-neutral-500 mb-2">{opt.note}</div>
                <p className="text-xs text-neutral-600 leading-relaxed">{opt.description}</p>
              </div>
            ))}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => onOpenConsultation()}
                className="w-full py-4 min-h-[46px] text-xs font-extrabold tracking-wider text-white bg-[#0F766E] hover:bg-[#115E59] transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>BOOK REDEEMABLE SURVEY</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <a
                href={`https://wa.me/${COMPANY_INFO.phoneRaw}?text=${encodeURIComponent(
                  'Hello Demi Tech Solutions, I would like to book a Redeemable Site Survey for my premises.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 min-h-[46px] text-xs font-extrabold tracking-wider text-black border border-black hover:bg-black hover:text-white transition-colors flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4 text-[#0F766E]" />
                <span>WHATSAPP ENGINEER</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

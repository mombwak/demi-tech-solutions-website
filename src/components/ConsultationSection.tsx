/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowUpRight, ShieldCheck, CreditCard, CheckCircle2, MessageSquare } from 'lucide-react';
import { getStoredSeoSettings } from '../utils/storage.ts';
import { COMPANY_INFO } from '../data/content.ts';
import { PAID_DISCOVERY_DELIVERABLES } from '../data/dualTrackContent.ts';
import { ClientRegion, EngagementTrack } from '../types.ts';

interface ConsultationSectionProps {
  onOpenConsultation: (defaultDivision?: string, track?: EngagementTrack, region?: ClientRegion) => void;
}

export const ConsultationSection: React.FC<ConsultationSectionProps> = ({
  onOpenConsultation,
}) => {
  const settings = getStoredSeoSettings();

  const consultationOptions = [
    {
      title: 'Remote Engineering Diagnostic (Kenya & Global)',
      fee: `KES ${(settings.consultationFeeRemote ?? 2000).toLocaleString()} / USD ${settings.consultationFeeRemoteUsd ?? 25}`,
      note: '100% Redeemable · Remote (Global) · Video + Written Memo',
      description:
        'Structured remote review of ERPNext/Dolibarr workflows, SQL/Metabase BI bottlenecks, CCTV/NVR recovery options, architectural plans, or solar sizing budgets.',
    },
    {
      title: 'On-Site Engineering Survey & Risk Audit',
      fee: `From KES ${(settings.consultationFeeLocal ?? 5000).toLocaleString()}`,
      note: '100% Redeemable · On-Site (Kenya) · Kisumu & Western Kenya',
      description:
        'Physical site walk-through measuring inductive loads, testing Wi-Fi/masonry dead zones, inspecting DB earthing, mapping camera blind spots, and auditing existing hardware.',
    },
    {
      title: 'Multi-Site / Regional Tender & Architecture Scope',
      fee: `From KES ${(settings.consultationFeeRegional ?? 10000).toLocaleString()}`,
      note: '100% Redeemable · Nairobi, Regional Kenya & Enterprise Builds',
      description:
        'Full multi-division schematics, sub-circuit segregation schedules, structured cable maps, and phased rollout documentation for plazas, hotels, clinics, and estates.',
    },
  ];

  return (
    <section id="site-survey" className="py-16 sm:py-24 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Redeemable Fee Guarantee & Exact Deliverables */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-[#0F766E] mb-3">
                Paid Discovery Funnel · 100% Fee Credit Toward Build
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-black tracking-tight mb-4 text-balance">
                EXACT DELIVERABLES BEFORE YOU COMMIT TO HARDWARE.
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                Free guesswork quotes miss hidden breaker hazards, masonry Wi-Fi dead zones, orphaned DVRs, and database locks. Our Paid Discovery produces written engineering evidence—and <strong className="text-black">100% of the fee is credited toward implementation</strong> when commissioned.
              </p>
            </div>

            <div className="p-5 bg-neutral-50 border border-neutral-200 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono text-[#0F766E] font-bold uppercase">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>Included In Every Paid Diagnostic</span>
              </div>
              <div className="space-y-2.5">
                {PAID_DISCOVERY_DELIVERABLES.map((item) => (
                  <div key={item.title} className="flex items-start gap-2 text-xs text-neutral-700">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0F766E] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-neutral-900">{item.title}:</strong> {item.detail}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-5 sm:p-6 bg-neutral-950 text-white border border-neutral-800 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono text-[#2DD4BF] uppercase">
                <CreditCard className="w-4 h-4" />
                <span>Kenya M-Pesa STK Push · Global Remote Invoice</span>
              </div>
              <div className="text-base sm:text-lg font-mono font-extrabold tracking-wide">
                M-Pesa Buy Goods Till: {settings.mpesaTill || COMPANY_INFO.mpesaTillNumber}
              </div>
              <p className="text-xs text-neutral-300 leading-relaxed">
                Kenya clients can lock a slot 24/7 via M-Pesa STK Push or Buy Goods Till <strong className="text-white">{settings.mpesaTill || COMPANY_INFO.mpesaTillNumber}</strong>. Global remote clients receive a direct invoice reference after booking or via WhatsApp.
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

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowUpRight, ShieldAlert, CreditCard } from 'lucide-react';
import { getAdminSettings } from '../utils/storage.ts';
import { COMPANY_INFO } from '../data/content.ts';

interface ConsultationSectionProps {
  onOpenConsultation: () => void;
}

export const ConsultationSection: React.FC<ConsultationSectionProps> = ({
  onOpenConsultation,
}) => {
  const settings = getAdminSettings();

  const consultationOptions = [
    {
      title: 'Remote Technical Consultation',
      fee: `KES ${(settings.consultationFeeRemote ?? 2000).toLocaleString()}`,
      note: 'Indicative fee · Subject to scope',
      description:
        'Structured video or phone engineering briefing reviewing architectural plans, load estimates, security layout, or business software requirements.',
    },
    {
      title: 'On-Site Property Assessment',
      fee: `From KES ${(settings.consultationFeeLocal ?? 5000).toLocaleString()}`,
      note: 'Indicative fee · Subject to location & confirmation',
      description:
        'Scheduled site walk-through assessing physical cable paths, Wi-Fi propagation, electrical distribution readiness, and camera blind spots.',
    },
    {
      title: 'Detailed Infrastructure Design',
      fee: 'Quotation Based on Scope',
      note: 'Custom BOQ & Architecture',
      description:
        'Comprehensive multi-system schematics, load schedules, and itemized tender documentation for commercial, hospitality, or multi-storey developments.',
    },
  ];

  return (
    <section id="consultation" className="py-20 sm:py-24 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Framing */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-[#0F766E] mb-3">
                Structured Technical Advisory
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-black tracking-tight mb-4 text-balance">
                INDICATIVE ENGINEERING CONSULTATION OPTIONS.
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                General project enquiries and initial WhatsApp discussions are free of charge. When a project requires dedicated engineering review, structured site assessment, or comprehensive multi-system specification, you may schedule a formal consultation.
              </p>
            </div>

            <div className="p-5 bg-neutral-50 border border-neutral-200 flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-[#0F766E] shrink-0 mt-0.5" />
              <div className="text-xs text-neutral-700 leading-relaxed">
                <strong className="text-black block mb-1 uppercase font-mono">
                  Remote-First Assessment Scheduling
                </strong>
                All on-site surveys across Kisumu, Western Kenya, Nairobi, and commercial centres are scheduled by prior appointment. Indicative consultation fees are confirmed against site location before dispatch.
              </div>
            </div>

            <div className="p-6 bg-neutral-900 text-white border border-neutral-800 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono text-[#2DD4BF] uppercase">
                <CreditCard className="w-4 h-4" />
                <span>Supported Consultation Payment Channel</span>
              </div>
              <div className="text-lg font-mono font-extrabold tracking-wide">
                M-Pesa Buy Goods Till Number: {settings.mpesaTill || COMPANY_INFO.mpesaTillNumber}
              </div>
              <p className="text-xs text-neutral-300 leading-relaxed">
                Supports M-Pesa STK Push checkout (when live gateway is active) and direct Lipa na M-Pesa Buy Goods settlement via Till <strong className="text-white">{settings.mpesaTill || COMPANY_INFO.mpesaTillNumber}</strong>.
              </p>
            </div>
          </div>

          {/* Right Options Cards */}
          <div className="lg:col-span-6 space-y-4">
            {consultationOptions.map((opt) => (
              <div key={opt.title} className="p-6 bg-neutral-50 border border-neutral-200">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <h3 className="text-base font-extrabold text-black">{opt.title}</h3>
                  <span className="text-sm font-mono font-bold text-[#0F766E]">{opt.fee}</span>
                </div>
                <div className="text-[11px] font-mono text-neutral-500 mb-2">{opt.note}</div>
                <p className="text-xs text-neutral-600 leading-relaxed">{opt.description}</p>
              </div>
            ))}

            <button
              type="button"
              onClick={onOpenConsultation}
              className="w-full py-4 text-xs font-bold tracking-wider text-white bg-black hover:bg-[#0F766E] transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>SCHEDULE &amp; BOOK CONSULTATION</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowUpRight, CheckCircle2, MapPin } from 'lucide-react';

interface AboutSectionProps {
  onOpenConsultation: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  onOpenConsultation,
}) => {
  return (
    <section id="about" className="py-16 sm:py-28 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="text-xs font-mono uppercase tracking-widest text-[#0F766E] mb-3">
            Corporate Profile &amp; Philosophy
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-black tracking-tight mb-6 text-balance">
            ENGINEERING-FIRST SYSTEMS INTEGRATION.
          </h2>
          <p className="text-base sm:text-lg text-neutral-700 leading-relaxed">
            Demi Tech Solutions is a technology engineering and systems integration company based in Kisumu, Kenya. We design, integrate, and maintain intelligent residential, commercial, and institutional infrastructure—led by our core dealings in POS systems, CCTV surveillance, security installations, solar energy, smart automation, enterprise networking, and hardware sourcing.
          </p>
        </div>

        {/* 2-Column Corporate Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-20">
          <div className="lg:col-span-7 space-y-6 text-sm sm:text-base text-neutral-700 leading-relaxed">
            <p>
              Too often in East Africa, technology projects suffer from fragmented execution: a security contractor installs cameras without considering network bandwidth; a business system loses data during power dips; an inverter is fitted without coordinated distribution protection.
            </p>
            <p className="font-semibold text-black">
              Demi Tech Solutions replaces fragmented contracting with unified engineering discipline.
            </p>
            <p>
              We align Point of Sale (POS) and business software, CCTV surveillance, complete security installations (biometric access control, electric fencing, alarms, and intercoms), solar power resilience, smart building controls, enterprise networks, and electrical coordination into one coherent system—using appropriately licensed personnel for regulated electrical works.
            </p>

            <div className="pt-6 border-t border-neutral-200 space-y-4">
              <div className="p-4 bg-neutral-50 border border-neutral-300">
                <h3 className="text-xs font-mono uppercase tracking-widest text-[#0F766E] font-bold mb-2">
                  Operating Model: Remote-First. Field-Ready. Customer-Focused.
                </h3>
                <p className="text-xs text-neutral-700 leading-relaxed mb-3">
                  Demi Tech Solutions operates through a remote-first service model designed around responsiveness and efficient technical coordination.
                </p>
                <p className="text-xs text-neutral-700 leading-relaxed mb-3">
                  Contact us via WhatsApp, phone, or our website to discuss project requirements, request an assessment, or schedule field support. For installations, surveys, or maintenance, we arrange scheduled visits directly to your site.
                </p>
                <p className="text-xs text-neutral-700 leading-relaxed">
                  <strong>All physical appointments are arranged in advance. We do not currently operate a walk-in customer office.</strong>
                </p>
              </div>

              <h3 className="text-xs font-mono uppercase tracking-widest text-black font-bold mb-4">
                What Guides Every Engagement:
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0 mt-1" />
                  <div>
                    <h4 className="text-xs font-bold text-black uppercase">Practical Engineering</h4>
                    <p className="text-xs text-neutral-600">Selecting hardware built for local voltage conditions and real operational usage.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0 mt-1" />
                  <div>
                    <h4 className="text-xs font-bold text-black uppercase">System Integration</h4>
                    <p className="text-xs text-neutral-600">Ensuring power, network, security, and software subsystems operate cleanly together.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0 mt-1" />
                  <div>
                    <h4 className="text-xs font-bold text-black uppercase">Technical Transparency</h4>
                    <p className="text-xs text-neutral-600">Clear Bills of Quantities, honest third-party licensing terms, and open standards.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0 mt-1" />
                  <div>
                    <h4 className="text-xs font-bold text-black uppercase">Long-Term Partnership</h4>
                    <p className="text-xs text-neutral-600">Structured maintenance options that keep deployed systems dependable over years.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Geographic & Corporate Summary Box */}
          <div className="lg:col-span-5 bg-[#0A0A0A] text-white p-5 sm:p-10 border border-neutral-800">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#2DD4BF] mb-6">
              <MapPin className="w-4 h-4" />
              <span>Service Delivery &amp; Coverage</span>
            </div>

            <div className="space-y-4 mb-8 text-xs font-mono">
              <div className="py-2 border-b border-neutral-800">
                <div className="text-neutral-500 uppercase text-[10px]">Operating Model</div>
                <div className="text-sm font-bold text-white mt-0.5">Remote-First · Field-Ready</div>
                <div className="text-[11px] text-neutral-400 font-sans mt-0.5">
                  Scheduled physical visits dispatched across client locations. No walk-in showroom.
                </div>
              </div>

              <div className="py-2 border-b border-neutral-800">
                <div className="text-neutral-500 uppercase text-[10px]">Primary Regional Corridor</div>
                <div className="text-neutral-200 mt-0.5">
                  Kisumu, Kakamega, Bungoma, Busia, Siaya, Homa Bay, Vihiga, Migori, Kisii
                </div>
              </div>

              <div className="py-2 border-b border-neutral-800">
                <div className="text-neutral-500 uppercase text-[10px]">National Coverage</div>
                <div className="text-neutral-200 mt-0.5">
                  Serving Kisumu, Western Kenya and businesses across Kenya, subject to project location and technical availability.
                </div>
              </div>

              <div className="py-2">
                <div className="text-neutral-500 uppercase text-[10px]">Consultation Protocol</div>
                <div className="text-neutral-200 mt-0.5">
                  Initial reviews conducted remotely; on-site audits scheduled by advance appointment.
                </div>
              </div>
            </div>

            <button
              onClick={onOpenConsultation}
              className="w-full py-3.5 text-xs font-bold tracking-wider text-black bg-white hover:bg-neutral-100 transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>SCHEDULE A TECHNICAL CONSULTATION</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

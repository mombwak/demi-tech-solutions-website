/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  CheckCircle2,
  ArrowUpRight,
  Shield,
  MessageSquare,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { MAINTENANCE_TIERS } from '../data/solutions.ts';
import { COMPANY_INFO } from '../data/content.ts';
import { MaintenanceTier, PageView } from '../types.ts';
import { Breadcrumbs } from './Breadcrumbs.tsx';
import { ProjectEnquiryForm } from './ProjectEnquiryForm.tsx';
import { trackEvent } from '../utils/analytics.ts';
import { BusinessContinuitySection } from './BusinessContinuitySection.tsx';

interface MaintenanceSectionProps {
  onStartProject: (serviceName?: string) => void;
  onOpenConsultation?: (defaultDivision?: string) => void;
  standalonePage?: boolean;
  onNavigate?: (page: PageView) => void;
}

const COVERED_SYSTEMS_LIST = [
  {
    system: 'CCTV & Perimeter Security',
    focus: 'Camera lens cleaning, hard-drive SMART checks, NVR time sync, UPS test, electric fence voltage & siren verification.',
  },
  {
    system: 'Hybrid Solar & LiFePO4 Backup',
    focus: 'Inverter fault-log inspection, battery cell BMS balance & terminal torque checks, SPD status check, PV array shading/wash audit.',
  },
  {
    system: 'POS, ERPNext & SQL / Metabase BI',
    focus: 'Automated daily DB backup tests, POS printer/network check, KRA eTIMS sync hygiene, and proactive Metabase query tuning.',
  },
  {
    system: 'Enterprise Wi-Fi & MikroTik Networks',
    focus: 'RouterOS security patches, Fiber/Starlink failover failover drill, rack cooling clearance & encrypted config backup.',
  },
];

export const MaintenanceSection: React.FC<MaintenanceSectionProps> = ({
  onStartProject,
  onOpenConsultation,
  standalonePage = false,
  onNavigate,
}) => {
  const handleSelectRetainer = (tier: MaintenanceTier) => {
    trackEvent('maintenance_contract_click', {
      tier_id: tier.id,
      tier_name: tier.name,
    });
    if (standalonePage) {
      const el = document.getElementById('maintenance-enquiry-form');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    onStartProject(`Maintenance Contract (${tier.name})`);
  };

  const getTierWhatsappHref = (tier: MaintenanceTier) =>
    `https://wa.me/${COMPANY_INFO.phoneRaw}?text=${encodeURIComponent(
      `Hello Demi Tech Solutions, I would like to start a Maintenance & Monitoring Contract (${tier.name} — ${tier.startingMonthlyPrice}).`
    )}`;

  return (
    <>
      {standalonePage && onNavigate && (
        <section className="bg-[#0A0A0A] text-white pt-10 pb-14 sm:pt-14 sm:pb-20 border-b border-neutral-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumbs
              dark={true}
              onNavigate={onNavigate}
              items={[
                { label: 'Home', page: 'home' },
                { label: 'Maintenance & Monitoring Contracts' },
              ]}
            />

            <div className="max-w-3xl">
              <div className="text-xs font-mono uppercase tracking-widest text-[#2DD4BF] mb-3">
                Recurring Reliability · SLA Retainers Across Kenya
              </div>
              <h1 className="text-2xl min-[375px]:text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.1] mb-4 text-balance">
                PREVENT SYSTEM FAILURES BEFORE THEY COST YOU SALES OR EVIDENCE.
              </h1>
              <p className="text-base sm:text-lg text-neutral-200 leading-relaxed mb-7">
                Most Kenyan installations fail silently: a dead NVR hard drive discovered only after theft, an inverter tripping from dust, or an unbacked-up POS crashing at month-end. Our structured retainers protect your uptime year-round.
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5">
                <a
                  href={`https://wa.me/${COMPANY_INFO.phoneRaw}?text=${encodeURIComponent(
                    'Hello Demi Tech Solutions, I would like to discuss a Maintenance & Monitoring Contract for our premises.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-4 min-h-[46px] text-xs font-extrabold tracking-wider text-black bg-white hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4 text-[#0F766E]" />
                  <span>WHATSAPP ENGINEER NOW</span>
                </a>

                {onOpenConsultation && (
                  <button
                    type="button"
                    onClick={() => onOpenConsultation('Integrated Multi-System Solution')}
                    className="px-6 py-4 min-h-[46px] text-xs font-extrabold tracking-wider text-white bg-[#0F766E] hover:bg-[#115E59] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>BOOK REDEEMABLE AUDIT SURVEY</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      <section id="maintenance-contracts" className="py-16 sm:py-24 bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
            <div className="max-w-3xl">
              <div className="text-xs font-mono uppercase tracking-widest text-[#0F766E] mb-3">
                Maintenance &amp; Monitoring Contracts · Recurring Protection
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-black tracking-tight mb-4 text-balance">
                PROTECT YOUR CCTV, SOLAR, POS &amp; NETWORK YEAR-ROUND.
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                Even if another contractor performed your original installation, our engineering team can audit, stabilise, and place your CCTV, hybrid solar, POS/ERPNext, and network under an ongoing preventative contract.
              </p>
            </div>

            <div className="text-xs font-mono text-neutral-600 shrink-0 flex items-center gap-2 bg-white border border-neutral-200 px-4 py-3">
              <Shield className="w-4 h-4 text-[#0F766E] shrink-0" />
              <span>Available even for third-party legacy systems</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
            {MAINTENANCE_TIERS.map((tier, idx) => (
              <article
                key={tier.id}
                className={`p-5 sm:p-7 border flex flex-col justify-between transition-colors ${
                  idx === 1
                    ? 'bg-white border-black shadow-sm'
                    : 'bg-white border-neutral-200 hover:border-black'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono pb-3 mb-4 border-b border-neutral-100">
                    <span className="text-[#0F766E] font-bold">{tier.code}</span>
                    <span className="text-neutral-500">{tier.positioning}</span>
                  </div>

                  <h3 className="text-xl font-extrabold text-black mb-1.5">{tier.name}</h3>

                  <div className="text-lg sm:text-xl font-mono font-extrabold text-[#0F766E] tabular-nums mb-1.5">
                    {tier.startingMonthlyPrice}
                  </div>

                  <div className="text-[11px] font-mono text-neutral-500 mb-4">
                    {tier.responseWindow}
                  </div>

                  <p className="text-xs text-neutral-600 leading-relaxed mb-5">
                    {tier.description}
                  </p>

                  <ul className="space-y-2.5 mb-6">
                    {tier.deliverables.map((del, dIdx) => (
                      <li key={dIdx} className="flex items-start gap-2.5 text-xs text-neutral-800">
                        <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-neutral-100 space-y-2.5">
                  <div className="text-[11px] text-neutral-500 mb-1">
                    <strong className="text-black">Best Fit:</strong> {tier.suitableFor}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleSelectRetainer(tier)}
                    className="w-full py-3.5 min-h-[44px] text-xs font-bold tracking-wider text-white bg-black hover:bg-[#0F766E] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>START MAINTENANCE CONTRACT</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>

                  <a
                    href={getTierWhatsappHref(tier)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent('whatsapp_click', { context: 'maintenance_tier', tier: tier.id })
                    }
                    className="w-full py-3 min-h-[42px] text-xs font-bold tracking-wider text-black border border-neutral-300 hover:border-black bg-neutral-50 transition-colors flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-[#0F766E]" />
                    <span>WHATSAPP ON {tier.code}</span>
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* What Our Retainers Cover Grid */}
          <div className="mt-12 bg-white border border-neutral-200 p-5 sm:p-8">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#0F766E] font-bold mb-5">
              <Wrench className="w-4 h-4" />
              <span>What Our Preventative Engineering Inspections Cover</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {COVERED_SYSTEMS_LIST.map((item) => (
                <div key={item.system} className="space-y-1.5">
                  <h4 className="text-xs font-extrabold text-black">{item.system}</h4>
                  <p className="text-xs text-neutral-600 leading-relaxed">{item.focus}</p>
                </div>
              ))}
            </div>
          </div>

          <BusinessContinuitySection
            onNavigate={onNavigate}
            onStartContract={() => {
              if (standalonePage) {
                const el = document.getElementById('maintenance-enquiry-form');
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                return;
              }
              onStartProject('Business Continuity & Maintenance SLA Retainer');
            }}
          />
        </div>
      </section>

      {standalonePage && (
        <section id="maintenance-enquiry-form" className="py-16 sm:py-24 bg-white border-b border-neutral-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ProjectEnquiryForm
              id="maintenance-contract-enquiry"
              initialServices={['Integrated Multi-System Solution']}
              sourcePage="maintenance-contracts"
              heading="Request a Maintenance & Monitoring Contract Proposal"
              subheading="Tell us which systems you currently operate (CCTV, Solar, POS, ERPNext, or Network) and how many premises you manage. We will audit asset counts and share a tailored monthly SLA schedule."
              onOpenPaidConsultation={() =>
                onOpenConsultation && onOpenConsultation('Integrated Multi-System Solution')
              }
            />
          </div>
        </section>
      )}
    </>
  );
};

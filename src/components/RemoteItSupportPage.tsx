/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Lock,
  MessageSquare,
  Monitor,
  ShieldAlert,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { PageView, SupportCategory } from '../types.ts';
import {
  REMOTE_IT_CATEGORIES,
  REMOTE_SECURITY_COMMITMENTS,
} from '../data/enterpriseContent.ts';
import { COMPANY_INFO, buildWhatsappUrl } from '../data/content.ts';
import { Breadcrumbs } from './Breadcrumbs.tsx';
import { trackEvent } from '../utils/analytics.ts';

interface RemoteItSupportPageProps {
  onNavigate: (page: PageView) => void;
  onStartSupportTicket: (category?: SupportCategory) => void;
  onOpenConsultation: (defaultDivision?: string) => void;
}

export const RemoteItSupportPage: React.FC<RemoteItSupportPageProps> = ({
  onNavigate,
  onStartSupportTicket,
  onOpenConsultation,
}) => {
  return (
    <div className="bg-white text-neutral-900">
      {/* Hero */}
      <section className="bg-[#0A0A0A] text-white pt-10 pb-14 sm:pt-14 sm:pb-20 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            dark={true}
            onNavigate={onNavigate}
            items={[
              { label: 'Home', page: 'home' },
              { label: 'Solutions', page: 'solutions' },
              { label: 'Remote IT Support' },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-8">
              <div className="text-xs font-mono uppercase tracking-widest text-[#2DD4BF] mb-3">
                Division 10 · Remote IT Support · Kenya
              </div>
              <h1 className="text-2xl min-[375px]:text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.08] mb-5 text-balance">
                Secure Remote Computer Troubleshooting &amp; Technical Support Across Kenya
              </h1>
              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-2xl mb-8">
                Fast, consent-based remote assistance for Windows computers, office networks, Outlook/Microsoft 365, POS/ERPNext/SQL business systems, and endpoint security—with clean onsite escalation whenever hardware requires physical repair.
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    trackEvent('cta_click', { cta: 'remote_it_open_portal' });
                    onStartSupportTicket('Windows Support');
                  }}
                  className="px-6 py-3.5 min-h-[46px] text-xs font-extrabold tracking-wider text-white bg-[#0F766E] hover:bg-[#115E59] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Monitor className="w-4 h-4 shrink-0" />
                  <span>OPEN A SUPPORT TICKET</span>
                </button>
                <a
                  href={buildWhatsappUrl(
                    'Hello Demi Tech Solutions. I need remote IT technical support for a computer, network, email, or business system issue.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 min-h-[46px] text-xs font-extrabold tracking-wider text-black bg-white hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4 text-[#0F766E] shrink-0" />
                  <span>WHATSAPP SUPPORT DESK</span>
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('remote-support-policy')}
                  className="px-5 py-3.5 min-h-[46px] text-xs font-bold tracking-wider text-white border border-neutral-700 hover:border-white transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Lock className="w-4 h-4 text-[#2DD4BF] shrink-0" />
                  <span>REMOTE SECURITY POLICY</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 border border-neutral-800 bg-neutral-950 p-6 space-y-3 text-xs">
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#2DD4BF] font-bold">
                Honest Service Scope
              </div>
              <p className="text-neutral-300 leading-relaxed">
                Remote support resolves software, operating system, network configuration, email, and database issues over a customer-approved session.
              </p>
              <div className="pt-3 border-t border-neutral-800 flex items-start gap-2 text-neutral-300">
                <ShieldAlert className="w-4 h-4 text-[#2DD4BF] shrink-0 mt-0.5" />
                <span>
                  We do <strong className="text-white">not</strong> promise remote fixes for dead hardware, physical cable damage, or faults needing physical access.
                </span>
              </div>
              <button
                type="button"
                onClick={() => onOpenConsultation('Enterprise Networks & Digital Infrastructure')}
                className="w-full py-2.5 px-3 min-h-[40px] text-[11px] font-bold text-[#2DD4BF] border border-neutral-700 hover:border-[#2DD4BF] flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Need Onsite Dispatch? Book Visit</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Five Remote IT Categories */}
      <section className="py-16 sm:py-20 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <div className="text-xs font-mono uppercase tracking-widest text-[#0F766E] font-bold mb-2">
              Customer-Friendly Support Categories
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-black mb-3 text-balance">
              WHAT WE TROUBLESHOOT REMOTELY
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
              Select the category closest to your problem to submit a structured ticket—complete with device details, optional screenshot, and remote access consent.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {REMOTE_IT_CATEGORIES.map((cat) => (
              <article
                key={cat.id}
                className="border border-neutral-200 bg-neutral-50 p-6 flex flex-col justify-between hover:border-black transition-colors"
              >
                <div>
                  <div className="text-[11px] font-mono font-bold text-[#0F766E] uppercase tracking-wider mb-2">
                    {cat.code}
                  </div>
                  <h3 className="text-lg font-extrabold text-black mb-2">{cat.title}</h3>
                  <p className="text-xs text-neutral-600 leading-relaxed mb-4">{cat.summary}</p>
                  <ul className="space-y-1.5 mb-5 pt-3 border-t border-neutral-200">
                    {cat.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-neutral-800">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0F766E] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-neutral-200 space-y-3">
                  <p className="text-[11px] text-neutral-600 leading-relaxed bg-white border border-neutral-200 p-2.5">
                    <strong className="text-black">Onsite note:</strong> {cat.remoteFitNote}
                  </p>
                  <button
                    type="button"
                    onClick={() => onStartSupportTicket(cat.supportCategory)}
                    className="w-full py-3 px-4 min-h-[44px] bg-black hover:bg-[#0F766E] text-white text-xs font-bold tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>REQUEST {cat.supportCategory.split(' ')[0].toUpperCase()} SUPPORT</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </button>
                </div>
              </article>
            ))}

            {/* Onsite Escalation Card */}
            <article className="border border-black bg-[#0A0A0A] text-white p-6 flex flex-col justify-between">
              <div>
                <div className="text-[11px] font-mono font-bold text-[#2DD4BF] uppercase tracking-wider mb-2">
                  06 · ONSITE ESCALATION
                </div>
                <Wrench className="w-7 h-7 text-[#2DD4BF] mb-3" />
                <h3 className="text-lg font-extrabold text-white mb-2">
                  Hardware Fault or Physical Access Needed?
                </h3>
                <p className="text-xs text-neutral-300 leading-relaxed mb-4">
                  When a laptop will not power on, a hard drive clicks, a router has no power, or cabling is damaged, remote software cannot resolve it. We escalate smoothly to scheduled onsite field engineering across Kisumu, Western Kenya, and Nairobi.
                </p>
                <ul className="space-y-1.5 text-xs text-neutral-200 mb-6">
                  <li>· Clear hardware diagnosis before replacement</li>
                  <li>· Genuine OEM component sourcing</li>
                  <li>· Existing ticket history carried forward</li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => onStartSupportTicket('Other Technical Issue')}
                className="w-full py-3 px-4 min-h-[44px] bg-[#0F766E] hover:bg-[#115E59] text-white text-xs font-bold tracking-wider flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>REQUEST ONSITE ESCALATION</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </button>
            </article>
          </div>
        </div>
      </section>

      {/* Remote Support Security Commitments */}
      <section className="py-16 sm:py-20 bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-xs font-mono uppercase tracking-widest text-[#0F766E] font-bold mb-2 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4" />
                <span>Remote Access Security Framework</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-black mb-3 text-balance">
                YOUR DEVICE. YOUR APPROVAL. ZERO UNATTENDED ACCESS BY DEFAULT.
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                Every session follows our documented customer authorisation rules aligned with Kenyan data protection and cybersecurity standards.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('remote-support-policy')}
              className="px-5 py-3 min-h-[44px] text-xs font-bold border border-black text-black hover:bg-black hover:text-white transition-colors cursor-pointer whitespace-nowrap self-start lg:self-auto"
            >
              Read Full Remote Support Policy
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {REMOTE_SECURITY_COMMITMENTS.map((item) => (
              <div key={item.code} className="bg-white border border-neutral-200 p-5">
                <div className="text-[11px] font-mono font-bold text-[#0F766E] mb-1.5">
                  {item.code}
                </div>
                <h3 className="text-sm font-extrabold text-black mb-2">{item.title}</h3>
                <p className="text-xs text-neutral-600 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 p-5 bg-white border border-neutral-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
            <div>
              <strong className="text-black">Need to escalate a security incident?</strong>{' '}
              <span className="text-neutral-600">
                Close the remote session immediately and contact {COMPANY_INFO.email} or {COMPANY_INFO.phone}.
              </span>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('support')}
              className="px-5 py-2.5 min-h-[42px] bg-black hover:bg-[#0F766E] text-white font-bold tracking-wider cursor-pointer whitespace-nowrap shrink-0"
            >
              Go to Support Portal
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

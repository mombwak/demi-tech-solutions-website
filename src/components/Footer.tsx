/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { PageView } from '../types.ts';
import { COMPANY_INFO } from '../data/content.ts';
import { getActiveSocialProfiles } from '../data/socialLinks.ts';
import { ENGINEERING_DIVISIONS } from '../data/divisions.ts';
import { ArrowUpRight, Phone, Mail, MapPin, Lock } from 'lucide-react';
import { getPageUrl } from '../utils/navigation.ts';
import { CompanyLogo } from './CompanyLogo.tsx';
import { trackEvent } from '../utils/analytics.ts';

interface FooterProps {
  onNavigate: (page: PageView) => void;
  onOpenConsultation: () => void;
  onOpenAdminPortal: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenConsultation,
  onOpenAdminPortal,
}) => {
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  const handleNav = (page: PageView) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const serviceMarkets = [
    'Kisumu, Oyugis & Western Kenya (Primary)',
    'Siaya, Busia & Vihiga',
    'Homa Bay, Migori & Kisii',
    'Kakamega, Bungoma & Eldoret',
    'Nairobi & Central Commercial Hubs',
    'Nationwide Project Mobilisation',
  ];

  return (
    <footer role="contentinfo" className="bg-black text-white pt-14 sm:pt-16 pb-24 sm:pb-12 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Tier */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between pb-12 mb-12 border-b border-neutral-800 gap-8">
          <div className="max-w-2xl">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                handleNav('home');
              }}
              aria-label="Demi Tech Solutions Home"
              className="flex items-center gap-3 mb-3 hover:opacity-90 transition-opacity"
            >
              <CompanyLogo className="w-12 h-12" size={48} />
              <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-white block">
                DEMI TECH SOLUTIONS
              </span>
            </a>
            <div className="text-xs font-mono tracking-widest text-[#2DD4BF] uppercase mb-1.5">
              {COMPANY_INFO.divisionStatement}
            </div>
            <div className="text-[11px] font-mono tracking-widest text-neutral-400 uppercase mb-2">
              {COMPANY_INFO.tagline}
            </div>
            <p className="text-sm font-semibold text-white mb-2">
              {COMPANY_INFO.primarySlogan}
            </p>
            <p className="text-xs text-neutral-400 leading-relaxed max-w-lg">
              {COMPANY_INFO.canonicalEntityStatement}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => {
                trackEvent('consultation_modal_open', { source: 'footer' });
                onOpenConsultation();
              }}
              className="px-6 py-3.5 text-xs font-bold tracking-wider text-white bg-[#0F766E] hover:bg-[#115E59] transition-colors cursor-pointer flex items-center gap-2"
            >
              <span>BOOK SITE SURVEY</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <a
              href={COMPANY_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { context: 'footer' })}
              className="px-6 py-3.5 text-xs font-bold tracking-wider text-white bg-neutral-900 border border-neutral-700 hover:bg-neutral-800 transition-colors flex items-center gap-2"
            >
              <span>WHATSAPP DESK</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* 4-Column Navigation & Dispatch Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 mb-12 border-b border-neutral-800 text-xs">
          {/* Col 1: Core & Extended Engineering Divisions */}
          <nav aria-label="Footer Engineering Divisions">
            <div className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 font-bold mb-4">
              Six Core Service Divisions
            </div>
            <ul className="space-y-2 text-neutral-300">
              {ENGINEERING_DIVISIONS.slice(0, 6).map((div) => (
                <li key={div.id}>
                  <a
                    href={getPageUrl(div.page)}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav(div.page);
                    }}
                    className="hover:text-[#2DD4BF] transition-colors block text-left"
                  >
                    {div.number}. {div.title}
                  </a>
                </li>
              ))}
            </ul>
            <div className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 font-bold mt-4 mb-2">
              Procurement &amp; Enterprise Data
            </div>
            <ul className="space-y-2 text-neutral-300">
              {ENGINEERING_DIVISIONS.slice(6).map((div) => (
                <li key={div.id}>
                  <a
                    href={getPageUrl(div.page)}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav(div.page);
                    }}
                    className="hover:text-[#2DD4BF] transition-colors block text-left"
                  >
                    {div.number}. {div.title}
                  </a>
                </li>
              ))}
              <li className="pt-1">
                <a
                  href={getPageUrl('solutions')}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav('solutions');
                  }}
                  className="text-[#2DD4BF] hover:underline font-semibold inline-flex items-center gap-1"
                >
                  <span>Integrated Project Solutions</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </nav>

          {/* Col 2: Company & Portals */}
          <nav aria-label="Footer Company Navigation">
            <div className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 font-bold mb-4">
              Company
            </div>
            <ul className="space-y-2.5 text-neutral-300">
              {[
                { label: 'Rescue Existing Tech', page: 'solution-rescue' as PageView },
                { label: 'New Build Deployments', page: 'solution-new-deploy' as PageView },
                { label: 'Global Remote Engineering', page: 'global-remote' as PageView },
                { label: 'ERPNext, Dolibarr & eTIMS', page: 'service-erpnext-etims' as PageView },
                { label: 'Metabase POS BI Reporting', page: 'service-metabase-pos-bi' as PageView },
                { label: 'CCTV & Network Stabilization', page: 'service-cctv-stabilization' as PageView },
                { label: 'Hikvision CCTV Prices (Kenya)', page: 'cctv-prices' as PageView },
                { label: 'Quotation Calculators', page: 'calculators' as PageView },
                { label: 'Solar Backup Resilience', page: 'service-solar-resilience' as PageView },
                { label: 'Maintenance & Monitoring SLA', page: 'maintenance' as PageView },
                { label: 'About Our Engineering', page: 'about' as PageView },
                { label: 'Knowledge Centre & Field Guides', page: 'insights' as PageView },
                { label: 'Contact & Project Enquiry', page: 'contact' as PageView },
              ].map((item) => (
                <li key={item.page}>
                  <a
                    href={getPageUrl(item.page)}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav(item.page);
                    }}
                    className="hover:text-white transition-colors block"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Col 3: Coverage */}
          <div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 font-bold mb-4">
              Service Footprint
            </div>
            <p className="text-neutral-400 mb-3 text-[11px] leading-relaxed">
              Field engineering dispatches arranged strictly by scheduled consultation across:
            </p>
            <div className="space-y-1.5 text-neutral-300 font-mono text-[11px]">
              {serviceMarkets.map((loc, idx) => (
                <div key={idx} className="flex items-center gap-1.5">
                  <span className="text-[#2DD4BF]">·</span>
                  <span>{loc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Col 4: Direct Engagement */}
          <div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 font-bold mb-4">
              Direct Contact
            </div>
            <div className="space-y-3 text-neutral-300 font-mono">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#2DD4BF] shrink-0 mt-0.5" />
                <span>
                  Remote Operations (Kisumu, Kenya) — No walk-in showroom; site visits arranged in advance
                </span>
              </div>
              <div className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-[#2DD4BF] shrink-0 mt-0.5" />
                <a
                  href={`tel:${COMPANY_INFO.phoneRaw}`}
                  onClick={() => trackEvent('phone_click', { context: 'footer' })}
                  className="hover:text-white"
                >
                  {COMPANY_INFO.phone}
                </a>
              </div>
              <div className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-[#2DD4BF] shrink-0 mt-0.5" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  onClick={() => trackEvent('email_click', { context: 'footer' })}
                  className="hover:text-white"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
              <div className="text-[11px] text-neutral-400 pt-1">
                <a href={COMPANY_INFO.website} className="hover:text-[#2DD4BF] underline underline-offset-2">
                  {COMPANY_INFO.website}
                </a>
              </div>
              {getActiveSocialProfiles().length > 0 && (
                <div className="pt-3 border-t border-neutral-800">
                  <div className="text-[10px] text-neutral-500 uppercase tracking-widest mb-2">
                    Verified Channels
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {getActiveSocialProfiles().map((profile) => (
                      <a
                        key={profile.id}
                        href={profile.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] font-mono text-[#2DD4BF] hover:text-white inline-flex items-center gap-1 transition-colors"
                      >
                        <span>{profile.label}</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-neutral-800">
              <button
                type="button"
                onClick={onOpenAdminPortal}
                className="text-[11px] font-mono text-neutral-500 hover:text-neutral-300 flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Lock className="w-3 h-3" />
                <span>Administrator Operations Console</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Licensing Transparency */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] text-neutral-500 font-mono gap-4">
          <div>
            © {new Date().getFullYear()} Demi Tech Solutions · {COMPANY_INFO.divisionStatement} · Kenya. All third-party product trademarks belong to their respective owners.
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="hover:text-neutral-300 underline underline-offset-2 cursor-pointer"
            >
              Privacy Policy
            </button>
            <span>·</span>
            <button
              type="button"
              onClick={() => setLegalModal('terms')}
              className="hover:text-neutral-300 underline underline-offset-2 cursor-pointer"
            >
              Terms of Engagement
            </button>
          </div>
        </div>
      </div>

      {/* Legal Dialog */}
      {legalModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white text-black max-w-xl w-full p-6 sm:p-8 border border-neutral-300 shadow-2xl max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-neutral-200 pb-3 mb-4">
              <h4 className="text-base font-extrabold uppercase tracking-wide">
                {legalModal === 'privacy' ? 'Privacy & Data Protection Notice' : 'Terms of Engineering Engagement'}
              </h4>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="p-1 text-neutral-500 hover:text-black font-bold text-xs cursor-pointer"
              >
                CLOSE
              </button>
            </div>

            <div className="text-xs text-neutral-700 space-y-3 leading-relaxed">
              {legalModal === 'privacy' ? (
                <>
                  <p>
                    Demi Tech Solutions handles enquiries, assessment requests, and contractor records in accordance with the Kenya Data Protection Act (2019). Submitted details are used strictly to evaluate project scope, schedule technical consultations, and deliver contracted systems.
                  </p>
                  <p>
                    Administrative access credentials, security NVR recordings, and enterprise system databases configured during client projects belong exclusively to the respective client upon project handover.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    <strong>1. Indicative Consultations:</strong> General project enquiries are free. Dedicated remote consultations (KES 2,000) and on-site property assessments (from KES 5,000) provide indicative technical guidance and formal proposals; detailed infrastructure designs are quoted by project scope.
                  </p>
                  <p>
                    <strong>2. Electrical vs Low-Voltage Disciplines:</strong> Low-voltage technology integration is coordinated distinctly from regulated mains electrical installation, which is performed by appropriately licensed personnel where required.
                  </p>
                  <p>
                    <strong>3. Third-Party Software &amp; Trademarks:</strong> Platforms such as ERPNext, Dolibarr, Hikvision, Dahua, MikroTik, and Ubiquiti remain governed by their respective owners and licenses. Demi Tech Solutions provides implementation, configuration, integration, training, and ongoing support.
                  </p>
                </>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-neutral-200 text-right">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="px-4 py-2 text-xs font-bold bg-black text-white hover:bg-[#0F766E] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};

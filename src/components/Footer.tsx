/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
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
                { label: 'Remote IT Support', page: 'service-remote-it' as PageView },
                { label: 'Technical Support Portal', page: 'support' as PageView },
                { label: 'Contractors & Developers', page: 'contractors' as PageView },
                { label: 'Investors & Partnerships', page: 'partnerships' as PageView },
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

          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-3 gap-y-2">
            <a
              href={getPageUrl('privacy-policy')}
              onClick={(e) => {
                e.preventDefault();
                handleNav('privacy-policy');
              }}
              className="hover:text-neutral-200 underline underline-offset-2"
            >
              Privacy Policy
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={getPageUrl('cookie-policy')}
              onClick={(e) => {
                e.preventDefault();
                handleNav('cookie-policy');
              }}
              className="hover:text-neutral-200 underline underline-offset-2"
            >
              Cookie Policy
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={getPageUrl('terms-of-service')}
              onClick={(e) => {
                e.preventDefault();
                handleNav('terms-of-service');
              }}
              className="hover:text-neutral-200 underline underline-offset-2"
            >
              Terms of Service
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={getPageUrl('remote-support-policy')}
              onClick={(e) => {
                e.preventDefault();
                handleNav('remote-support-policy');
              }}
              className="hover:text-neutral-200 underline underline-offset-2"
            >
              Remote Support Policy
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={getPageUrl('data-processing-policy')}
              onClick={(e) => {
                e.preventDefault();
                handleNav('data-processing-policy');
              }}
              className="hover:text-neutral-200 underline underline-offset-2"
            >
              Data Processing Policy
            </a>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('demitech:open-cookie-prefs'))}
              className="hover:text-[#2DD4BF] underline underline-offset-2 cursor-pointer"
            >
              Cookie Preferences
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

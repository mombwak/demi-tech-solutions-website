/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Phone, Mail, Globe, MapPin, MessageSquare, ArrowUpRight, Clock, ShieldAlert } from 'lucide-react';
import { COMPANY_INFO } from '../data/content.ts';
import { getActiveSocialProfiles } from '../data/socialLinks.ts';
import { ProjectEnquiryForm } from './ProjectEnquiryForm.tsx';
import { trackEvent } from '../utils/analytics.ts';

interface ContactSectionProps {
  onOpenConsultation: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  onOpenConsultation,
}) => {
  return (
    <section id="contact" className="py-20 sm:py-24 bg-neutral-900 text-white border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Engineering Channels */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-[#2DD4BF] mb-3">
                {COMPANY_INFO.divisionStatement}
              </div>
              <h2 className="text-3xl font-extrabold text-white tracking-tight mb-4">
                START A PROJECT CONVERSATION.
              </h2>
              <p className="text-sm text-neutral-300 leading-relaxed">
                Whether planning a new build, solar backup installation, smart home, security upgrade, network backbone, or business automation system, share your scope below.
              </p>
            </div>

            <div className="p-4 bg-neutral-950 border border-neutral-800 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#2DD4BF] uppercase">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>Remote-First Operations</span>
              </div>
              <p className="text-xs text-neutral-400 leading-relaxed">
                {COMPANY_INFO.operatingNotice}
              </p>
            </div>

            <div className="space-y-4 text-xs font-mono border-t border-neutral-800 pt-5">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#2DD4BF] shrink-0 mt-0.5" />
                <div>
                  <div className="text-[10px] text-neutral-500 uppercase">Operating Base</div>
                  <div className="text-white font-bold">{COMPANY_INFO.location}</div>
                  <div className="text-neutral-400 font-sans mt-0.5">
                    Kisumu, Western Kenya, Nairobi &amp; major regional hubs (by scheduled visit)
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#2DD4BF] shrink-0 mt-0.5" />
                <div>
                  <div className="text-[10px] text-neutral-500 uppercase">Telephone</div>
                  <a
                    href={`tel:${COMPANY_INFO.phoneRaw}`}
                    onClick={() => trackEvent('phone_click', { context: 'contact_section' })}
                    className="text-white font-bold hover:underline"
                  >
                    {COMPANY_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageSquare className="w-4 h-4 text-[#2DD4BF] shrink-0 mt-0.5" />
                <div>
                  <div className="text-[10px] text-neutral-500 uppercase">WhatsApp (Free Enquiries)</div>
                  <a
                    href={COMPANY_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('whatsapp_click', { context: 'contact_section' })}
                    className="text-white font-bold hover:underline inline-flex items-center gap-1"
                  >
                    <span>{COMPANY_INFO.phone}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#2DD4BF] shrink-0 mt-0.5" />
                <div>
                  <div className="text-[10px] text-neutral-500 uppercase">Email</div>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    onClick={() => trackEvent('email_click', { context: 'contact_section' })}
                    className="text-white font-bold hover:underline"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Globe className="w-4 h-4 text-[#2DD4BF] shrink-0 mt-0.5" />
                <div>
                  <div className="text-[10px] text-neutral-500 uppercase">Website</div>
                  <a
                    href={COMPANY_INFO.website}
                    className="text-white font-bold hover:underline"
                  >
                    {COMPANY_INFO.website}
                  </a>
                </div>
              </div>

              {getActiveSocialProfiles().length > 0 && (
                <div className="pt-3 border-t border-neutral-800">
                  <div className="text-[10px] text-neutral-500 uppercase mb-2">
                    Verified Official Channels
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {getActiveSocialProfiles().map((profile) => (
                      <a
                        key={profile.id}
                        href={profile.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-bold text-[#2DD4BF] hover:text-white inline-flex items-center gap-1"
                      >
                        <span>{profile.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 bg-neutral-950 border border-neutral-800 text-xs">
              <div className="flex items-center gap-2 text-neutral-400 font-mono mb-1">
                <Clock className="w-3.5 h-3.5 text-[#2DD4BF]" />
                <span>BUSINESS HOURS</span>
              </div>
              <div className="text-neutral-200">Monday – Saturday · 08:00 – 18:00 EAT</div>
            </div>
          </div>

          {/* Right Column: Structured Multi-Service Project Enquiry Form */}
          <div className="lg:col-span-8">
            <ProjectEnquiryForm
              id="main-project-enquiry"
              sourcePage="contact-section"
              onOpenPaidConsultation={onOpenConsultation}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

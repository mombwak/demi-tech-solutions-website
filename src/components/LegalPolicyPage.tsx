/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowLeft, Mail, Phone, ShieldCheck, FileText, ArrowUpRight } from 'lucide-react';
import { PageView } from '../types.ts';
import { LEGAL_POLICIES, LEGAL_POLICY_LINKS } from '../data/legalPolicies.ts';

interface LegalPolicyPageProps {
  policyKey: keyof typeof LEGAL_POLICIES;
  onNavigate: (page: PageView) => void;
}

export const LegalPolicyPage: React.FC<LegalPolicyPageProps> = ({ policyKey, onNavigate }) => {
  const policy = LEGAL_POLICIES[policyKey];

  return (
    <div className="bg-white min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-600 hover:text-zinc-950 transition-colors min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </button>
          <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
            Last updated: {policy.lastUpdated}
          </span>
        </div>

        <header className="border-b border-zinc-200 pb-10 mb-12">
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-teal-800 mb-4">
            <ShieldCheck className="w-4 h-4 text-teal-700" />
            {policy.eyebrow}
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-zinc-950 max-w-4xl leading-[1.12]">
            {policy.title}
          </h1>
          <p className="mt-5 text-base sm:text-lg text-zinc-600 max-w-3xl leading-relaxed">
            {policy.subtitle}
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Sidebar Navigation & TOC */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="border border-zinc-200 bg-zinc-50 p-5">
              <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500 mb-3 flex items-center gap-2">
                <FileText className="w-3.5 h-3.5" />
                On This Page
              </div>
              <nav aria-label="Policy sections" className="space-y-1.5">
                {policy.sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="block py-1.5 text-sm text-zinc-700 hover:text-teal-800 transition-colors"
                  >
                    {section.heading}
                  </a>
                ))}
              </nav>
            </div>

            <div className="border border-zinc-200 bg-white p-5">
              <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500 mb-3">
                Related Legal Documents
              </div>
              <nav aria-label="All legal policies" className="space-y-1">
                {LEGAL_POLICY_LINKS.map((link) => {
                  const active = link.page === policy.page;
                  return (
                    <button
                      key={link.page}
                      type="button"
                      onClick={() => onNavigate(link.page)}
                      className={`w-full flex items-center justify-between text-left px-3 py-2.5 text-sm transition-colors min-h-[44px] ${
                        active
                          ? 'bg-zinc-950 text-white font-medium'
                          : 'text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950'
                      }`}
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className={`w-4 h-4 ${active ? 'text-teal-300' : 'text-zinc-400'}`} />
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="border border-zinc-900 bg-zinc-950 text-white p-6 space-y-4">
              <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-teal-300">
                Privacy & DPA Enquiries
              </div>
              <p className="text-sm text-zinc-300 leading-relaxed">
                For data access requests, policy questions, or a formal Data Processing Agreement (DPA), contact our office directly.
              </p>
              <div className="space-y-2.5 text-sm">
                <a
                  href={`mailto:info@demitechsolutions.com?subject=${encodeURIComponent(`DPA / Privacy Enquiry - ${policy.title}`)}`}
                  className="flex items-center gap-2.5 text-white hover:text-teal-300 transition-colors min-h-[44px]"
                >
                  <Mail className="w-4 h-4 text-teal-300 shrink-0" />
                  <span className="break-all">info@demitechsolutions.com</span>
                </a>
                <a
                  href="tel:+254703293201"
                  className="flex items-center gap-2.5 text-white hover:text-teal-300 transition-colors min-h-[44px]"
                >
                  <Phone className="w-4 h-4 text-teal-300 shrink-0" />
                  <span className="font-mono">+254 703 293 201</span>
                </a>
              </div>
            </div>
          </aside>

          {/* Main Policy Content */}
          <article className="lg:col-span-8 space-y-10">
            {policy.sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-28 border-b border-zinc-100 pb-8 last:border-b-0">
                <h2 className="text-xl sm:text-2xl font-semibold text-zinc-950 tracking-tight mb-4">
                  {section.heading}
                </h2>
                <div className="space-y-3.5 text-sm sm:text-[15px] text-zinc-700 leading-relaxed">
                  {section.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-4 space-y-2.5 pl-5 list-disc marker:text-teal-700 text-sm sm:text-[15px] text-zinc-700 leading-relaxed">
                    {section.bullets.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <div className="bg-zinc-50 border border-zinc-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-500">
                  Transparency Statement
                </div>
                <p className="text-sm text-zinc-700 mt-1">
                  This document states our operational practices honestly and should be reviewed with qualified legal counsel for formal enterprise contracts.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('support')}
                className="shrink-0 bg-zinc-950 text-white px-5 py-3 text-xs font-semibold uppercase tracking-wider hover:bg-teal-800 transition-colors min-h-[44px]"
              >
                Support Portal
              </button>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
};

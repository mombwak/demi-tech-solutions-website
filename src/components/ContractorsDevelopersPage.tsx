/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  HardHat,
  MessageSquare,
} from 'lucide-react';
import { PageView } from '../types.ts';
import {
  CONTRACTOR_CAPABILITIES,
  CONTRACTOR_REQUEST_TYPES,
} from '../data/enterpriseContent.ts';
import { COMPANY_INFO, KENYA_COUNTIES, buildWhatsappUrl } from '../data/content.ts';
import { Breadcrumbs } from './Breadcrumbs.tsx';

interface ContractorsDevelopersPageProps {
  onNavigate: (page: PageView) => void;
}

export const ContractorsDevelopersPage: React.FC<ContractorsDevelopersPageProps> = ({
  onNavigate,
}) => {
  const [companyName, setCompanyName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [county, setCounty] = useState('Kisumu');
  const [role, setRole] = useState('Main Contractor');
  const [selectedRequests, setSelectedRequests] = useState<string[]>(['Technical quotations', 'Bill of Quantities']);
  const [projectScope, setProjectScope] = useState('');
  const [timeline, setTimeline] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [refId, setRefId] = useState('');

  const toggleRequest = (item: string) => {
    setSelectedRequests((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!companyName.trim() || !contactPerson.trim() || !phone.trim() || !email.trim() || !projectScope.trim()) {
      setErrorMsg('Please complete the required business contact and project scope fields.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/contractors', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          companyName: companyName.trim(),
          contactPerson: contactPerson.trim(),
          phone: phone.trim(),
          email: email.trim(),
          county,
          role,
          requestTypes: selectedRequests,
          projectScope: projectScope.trim(),
          timeline: timeline.trim(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        setErrorMsg(data.error || 'Could not submit registration. Please try again.');
      } else {
        setRefId(data.id);
      }
    } catch {
      setErrorMsg('Network error submitting registration. Please try again.');
    }
    setSubmitting(false);
  };

  return (
    <div className="bg-white text-neutral-900">
      <section className="bg-[#0A0A0A] text-white pt-10 pb-14 sm:pt-14 sm:pb-20 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            dark={true}
            onNavigate={onNavigate}
            items={[
              { label: 'Home', page: 'home' },
              { label: 'Solutions', page: 'solutions' },
              { label: 'Contractors & Developers' },
            ]}
          />
          <div className="max-w-3xl">
            <div className="text-xs font-mono uppercase tracking-widest text-[#2DD4BF] mb-3 flex items-center gap-2">
              <HardHat className="w-4 h-4" />
              <span>B2B Implementation Partner · Kenya</span>
            </div>
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4 text-balance">
              Technology Engineering Partner for Contractors &amp; Property Developers
            </h1>
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed mb-7">
              From first-fix conduit coordination and Bills of Quantities to commissioning and SLA maintenance contracts—we help developers, main contractors, QSs, and architects deliver reliable technology infrastructure cleanly on schedule.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="#contractor-form"
                className="px-6 py-3.5 min-h-[46px] bg-[#0F766E] hover:bg-[#115E59] text-white text-xs font-extrabold tracking-wider flex items-center justify-center gap-2"
              >
                <Building2 className="w-4 h-4" />
                <span>REGISTER AS A CONTRACTOR</span>
              </a>
              <a
                href={buildWhatsappUrl(
                  'Hello Demi Tech Solutions. I represent a contractor/developer team and would like to discuss technical specifications, BOQ, or subcontracting.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 min-h-[46px] bg-white text-black hover:bg-neutral-200 text-xs font-extrabold tracking-wider flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4 text-[#0F766E]" />
                <span>WHATSAPP PROJECTS DESK</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono uppercase tracking-widest text-[#0F766E] font-bold mb-2">
              Project Scopes Covered
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-black tracking-tight mb-3">
              INTEGRATED INFRASTRUCTURE DISCIPLINES
            </h2>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Regulated mains electrical work is coordinated through appropriately licensed personnel.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CONTRACTOR_CAPABILITIES.map((cap) => (
              <div key={cap} className="p-4 bg-neutral-50 border border-neutral-200 flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-neutral-900">
                <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0" />
                <span>{cap}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contractor-form" className="py-14 sm:py-20 bg-neutral-50 border-b border-neutral-200 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-neutral-200 p-6 sm:p-8">
            <div className="text-xs font-mono uppercase tracking-widest text-[#0F766E] font-bold mb-2">
              Minimal Initial Business Registration
            </div>
            <h2 className="text-2xl font-extrabold text-black mb-2">
              Contractor &amp; Developer Enquiry Desk
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 mb-6">
              Share only the essential project details below to request BOQs, technical specifications, subcontracting teams, or procurement support.
            </p>

            {refId ? (
              <div className="p-6 bg-neutral-50 border border-neutral-300 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-[#0F766E] mx-auto" />
                <div className="text-xs font-mono text-[#0F766E] uppercase">Registration Received</div>
                <div className="text-2xl font-mono font-extrabold text-black">{refId}</div>
                <p className="text-xs text-neutral-600">
                  Our projects desk will review your scope and respond via {email || phone}. For urgent tenders, reference {refId} on WhatsApp ({COMPANY_INFO.phone}).
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {errorMsg && (
                  <div className="p-3 bg-red-50 border border-red-300 text-xs font-semibold text-red-900">
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-black mb-1">Company / Firm Name *</label>
                    <input type="text" required value={companyName} onChange={(e) => setCompanyName(e.target.value)} className="w-full px-3.5 py-2.5 min-h-[44px] border border-neutral-300 text-sm focus:border-[#0F766E] focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-black mb-1">Contact Person *</label>
                    <input type="text" required value={contactPerson} onChange={(e) => setContactPerson(e.target.value)} className="w-full px-3.5 py-2.5 min-h-[44px] border border-neutral-300 text-sm focus:border-[#0F766E] focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-black mb-1">Telephone / WhatsApp *</label>
                    <input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full px-3.5 py-2.5 min-h-[44px] border border-neutral-300 text-sm focus:border-[#0F766E] focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-black mb-1">Business Email *</label>
                    <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-3.5 py-2.5 min-h-[44px] border border-neutral-300 text-sm focus:border-[#0F766E] focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-black mb-1">County / Location</label>
                    <select value={county} onChange={(e) => setCounty(e.target.value)} className="w-full px-3 py-2.5 min-h-[44px] border border-neutral-300 text-sm bg-white focus:border-[#0F766E] focus:outline-none">
                      {KENYA_COUNTIES.map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-black mb-1">Your Role</label>
                    <select value={role} onChange={(e) => setRole(e.target.value)} className="w-full px-3 py-2.5 min-h-[44px] border border-neutral-300 text-sm bg-white focus:border-[#0F766E] focus:outline-none">
                      {['Property Developer', 'Main Contractor', 'Electrical Contractor', 'Architect / QS', 'Facility Manager', 'Other'].map((r) => (
                        <option key={r} value={r}>{r}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-black mb-2">What Do You Need?</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {CONTRACTOR_REQUEST_TYPES.map((req) => {
                      const active = selectedRequests.includes(req);
                      return (
                        <button
                          key={req}
                          type="button"
                          onClick={() => toggleRequest(req)}
                          className={`px-3 py-2.5 min-h-[42px] text-left text-xs font-semibold border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#0F766E] text-white border-[#0F766E]'
                              : 'bg-neutral-50 text-neutral-800 border-neutral-300 hover:border-black'
                          }`}
                        >
                          {req}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-black mb-1">Project Scope Summary *</label>
                  <textarea required rows={3} value={projectScope} onChange={(e) => setProjectScope(e.target.value)} placeholder="Site type, approximate floors/units, key systems required, and current construction stage" className="w-full px-3.5 py-2.5 border border-neutral-300 text-sm focus:border-[#0F766E] focus:outline-none" />
                </div>

                <div>
                  <label className="block text-xs font-bold text-black mb-1">Expected Timeline (Optional)</label>
                  <input type="text" value={timeline} onChange={(e) => setTimeline(e.target.value)} placeholder="e.g. Tender submission Q2 / First-fix next month" className="w-full px-3.5 py-2.5 min-h-[44px] border border-neutral-300 text-sm focus:border-[#0F766E] focus:outline-none" />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 min-h-[48px] bg-black hover:bg-[#0F766E] text-white text-xs font-extrabold tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{submitting ? 'SUBMITTING...' : 'SUBMIT CONTRACTOR REGISTRATION'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

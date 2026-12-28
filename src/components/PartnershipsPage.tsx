/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Download,
  Handshake,
} from 'lucide-react';
import { PageView } from '../types.ts';
import { PARTNERSHIP_OPPORTUNITIES } from '../data/enterpriseContent.ts';
import { COMPANY_INFO } from '../data/content.ts';
import { Breadcrumbs } from './Breadcrumbs.tsx';

interface PartnershipsPageProps {
  onNavigate: (page: PageView) => void;
}

export const PartnershipsPage: React.FC<PartnershipsPageProps> = ({ onNavigate }) => {
  const [organisation, setOrganisation] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('Kenya');
  const [partnershipType, setPartnershipType] = useState('Technology Vendor / OEM');
  const [selectedAreas, setSelectedAreas] = useState<string[]>(['Technology Infrastructure']);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [refId, setRefId] = useState('');

  const toggleArea = (title: string) => {
    setSelectedAreas((prev) =>
      prev.includes(title) ? prev.filter((x) => x !== title) : [...prev, title]
    );
  };

  const handleDownloadStatement = () => {
    const htmlDoc = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Demi Tech Solutions — Company Capability Statement</title>
<style>
  body { font-family: Arial, sans-serif; color: #111; max-width: 820px; margin: 32px auto; padding: 0 20px; line-height: 1.55; }
  h1 { margin: 0 0 6px; font-size: 26px; letter-spacing: -0.02em; }
  h2 { font-size: 16px; margin-top: 24px; border-bottom: 1px solid #ddd; padding-bottom: 4px; color: #0F766E; text-transform: uppercase; }
  .meta { font-size: 13px; color: #444; margin-bottom: 18px; }
  ul { padding-left: 18px; font-size: 14px; }
  .note { background: #f4f4f4; border: 1px solid #ddd; padding: 12px; font-size: 12px; margin-top: 24px; }
</style>
</head>
<body>
  <h1>DEMI TECH SOLUTIONS</h1>
  <div class="meta"><strong>${COMPANY_INFO.divisionStatement}</strong> · Kisumu, Kenya<br/>
  Tel / WhatsApp: ${COMPANY_INFO.phone} · Email: ${COMPANY_INFO.email} · Web: ${COMPANY_INFO.website}</div>
  <p><strong>Positioning:</strong> ${COMPANY_INFO.primarySlogan}</p>
  <h2>Core Service Divisions</h2>
  <ul>
    <li>Solar &amp; Energy Management (hybrid inverters, LiFePO4 backup, surge protection)</li>
    <li>Smart Homes &amp; Building Automation</li>
    <li>CCTV Surveillance &amp; Security Installations (Hikvision, Dahua, ZKTeco, perimeter fencing)</li>
    <li>Enterprise Networks &amp; Structured Cabling (Cat6A, fibre, MikroTik failover)</li>
    <li>POS Systems &amp; Business Automation (ERPNext, Dolibarr, SambaPOS, M-Pesa &amp; eTIMS workflows)</li>
    <li>Electrical &amp; Property Technology (regulated mains works via licensed personnel)</li>
    <li>Technology Sourcing &amp; Procurement Advisory</li>
    <li>SQL Database Integration &amp; Metabase Business Intelligence</li>
    <li>Remote IT Support &amp; Automated Technical Support Portal</li>
  </ul>
  <h2>Delivery Model &amp; Geographic Coverage</h2>
  <p>On-site engineering dispatch anchored in Kisumu serving Western Kenya, Nairobi, and scheduled nationwide projects, plus remote global delivery for ERPNext, Dolibarr, SQL, and Metabase BI.</p>
  <div class="note"><strong>Transparency Notice:</strong> This capability statement reflects active service capabilities only. No unverified revenue figures, investor commitments, or third-party compliance certifications are asserted. Verified statutory and project references are supplied upon formal NDA / procurement enquiry.</div>
</body>
</html>`;
    const blob = new Blob([htmlDoc], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Demi-Tech-Solutions-Capability-Statement.html';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!organisation.trim() || !contactPerson.trim() || !email.trim() || !message.trim()) {
      setErrorMsg('Please complete organisation, contact person, email, and message.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/partnerships', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          organisation: organisation.trim(),
          contactPerson: contactPerson.trim(),
          email: email.trim(),
          phone: phone.trim(),
          country: country.trim() || 'Kenya',
          opportunityAreas: selectedAreas,
          partnershipType,
          message: message.trim(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        setErrorMsg(data.error || 'Could not submit enquiry. Please try again.');
      } else {
        setRefId(data.id);
      }
    } catch {
      setErrorMsg('Network error submitting enquiry. Please try again.');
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
              { label: 'Investors & Strategic Partners' },
            ]}
          />
          <div className="max-w-3xl">
            <div className="text-xs font-mono uppercase tracking-widest text-[#2DD4BF] mb-3 flex items-center gap-2">
              <Handshake className="w-4 h-4" />
              <span>Strategic Partnerships · {COMPANY_INFO.divisionStatement}</span>
            </div>
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4 text-balance">
              Partnering to Scale Integrated Technology Engineering Across Kenya
            </h1>
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed mb-7">
              Demi Tech Solutions connects OEM equipment supply, field installation, remote IT support, solar backup, and open-source enterprise software under one disciplined operational platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={handleDownloadStatement}
                className="px-6 py-3.5 min-h-[46px] bg-[#0F766E] hover:bg-[#115E59] text-white text-xs font-extrabold tracking-wider flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>DOWNLOAD CAPABILITY STATEMENT</span>
              </button>
              <a
                href="#partnership-form"
                className="px-6 py-3.5 min-h-[46px] bg-white text-black hover:bg-neutral-200 text-xs font-extrabold tracking-wider flex items-center justify-center gap-2"
              >
                <span>START PARTNERSHIP ENQUIRY</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono uppercase tracking-widest text-[#0F766E] font-bold mb-2">
              Collaboration Opportunities
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-black tracking-tight mb-3">
              EIGHT STRATEGIC FOCUS AREAS
            </h2>
            <p className="text-sm text-neutral-600 leading-relaxed">
              We present verified operational capabilities honestly—without invented investor commitments, revenue figures, or unverified certifications.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {PARTNERSHIP_OPPORTUNITIES.map((opp) => (
              <div key={opp.code} className="p-5 bg-neutral-50 border border-neutral-200">
                <div className="text-[11px] font-mono font-bold text-[#0F766E] mb-2">
                  AREA {opp.code}
                </div>
                <h3 className="text-base font-extrabold text-black mb-2">{opp.title}</h3>
                <p className="text-xs text-neutral-600 leading-relaxed">{opp.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="partnership-form" className="py-14 sm:py-20 bg-neutral-50 border-b border-neutral-200 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-neutral-200 p-6 sm:p-8">
            <h2 className="text-2xl font-extrabold text-black mb-2">
              Strategic Partnership Enquiry
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 mb-6">
              For OEM distributors, software vendors, implementation partners, institutional buyers, and strategic investors.
            </p>

            {refId ? (
              <div className="p-6 bg-neutral-50 border border-neutral-300 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-[#0F766E] mx-auto" />
                <div className="text-xs font-mono text-[#0F766E] uppercase">Enquiry Logged</div>
                <div className="text-2xl font-mono font-extrabold text-black">{refId}</div>
                <p className="text-xs text-neutral-600">
                  Leadership will review your submission and respond directly to {email}.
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
                    <label className="block text-xs font-bold text-black mb-1">Organisation *</label>
                    <input type="text" required value={organisation} onChange={(e) => setOrganisation(e.target.value)} className="w-full px-3.5 py-2.5 min-h-[44px] border border-neutral-300 text-sm focus:border-[#0F766E] focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-black mb-1">Contact Person *</label>
                    <input type="text" required value={contactPerson} onChange={(e) => setContactPerson(e.target.value)} className="w-full px-3.5 py-2.5 min-h-[44px] border border-neutral-300 text-sm focus:border-[#0F766E] focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-black mb-1">Email *</label>
                    <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-3.5 py-2.5 min-h-[44px] border border-neutral-300 text-sm focus:border-[#0F766E] focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-black mb-1">Phone (Optional)</label>
                    <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full px-3.5 py-2.5 min-h-[44px] border border-neutral-300 text-sm focus:border-[#0F766E] focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-black mb-1">Country</label>
                    <input type="text" value={country} onChange={(e) => setCountry(e.target.value)} className="w-full px-3.5 py-2.5 min-h-[44px] border border-neutral-300 text-sm focus:border-[#0F766E] focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-black mb-1">Partnership Type</label>
                    <select value={partnershipType} onChange={(e) => setPartnershipType(e.target.value)} className="w-full px-3 py-2.5 min-h-[44px] border border-neutral-300 text-sm bg-white focus:border-[#0F766E] focus:outline-none">
                      {[
                        'Technology Vendor / OEM',
                        'Equipment Distributor',
                        'Software / ERP Partner',
                        'Regional Implementation Partner',
                        'Strategic Investor',
                        'Institutional / NGO Collaboration',
                      ].map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-black mb-2">Opportunity Areas</label>
                  <div className="flex flex-wrap gap-2">
                    {PARTNERSHIP_OPPORTUNITIES.map((opp) => {
                      const active = selectedAreas.includes(opp.title);
                      return (
                        <button
                          key={opp.code}
                          type="button"
                          onClick={() => toggleArea(opp.title)}
                          className={`px-3 py-2 min-h-[38px] text-xs font-semibold border cursor-pointer ${
                            active
                              ? 'bg-[#0F766E] text-white border-[#0F766E]'
                              : 'bg-neutral-50 text-neutral-800 border-neutral-300 hover:border-black'
                          }`}
                        >
                          {opp.title}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-black mb-1">Message / Proposal Summary *</label>
                  <textarea required rows={4} value={message} onChange={(e) => setMessage(e.target.value)} className="w-full px-3.5 py-2.5 border border-neutral-300 text-sm focus:border-[#0F766E] focus:outline-none" />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 min-h-[48px] bg-black hover:bg-[#0F766E] text-white text-xs font-extrabold tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{submitting ? 'SUBMITTING...' : 'SUBMIT PARTNERSHIP ENQUIRY'}</span>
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

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  TrendingUp,
  Building2,
  Cpu,
  ShieldCheck,
  Zap,
  Globe2,
  Handshake,
  ArrowUpRight,
  CheckCircle2,
  FileText,
  Mail,
  MapPin,
  Lock,
} from 'lucide-react';
import { InvestorEnquiry } from '../types.ts';
import { saveInvestorEnquiry } from '../utils/storage.ts';
import { COMPANY_INFO } from '../data/content.ts';

interface InvestorsSectionProps {
  onOpenConsultation: () => void;
}

export const InvestorsSection: React.FC<InvestorsSectionProps> = ({
  onOpenConsultation,
}) => {
  const [organisation, setOrganisation] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [country, setCountry] = useState('Kenya');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [website, setWebsite] = useState('');
  const [partnershipCategory, setPartnershipCategory] = useState<InvestorEnquiry['partnershipCategory']>('Technology Manufacturer');
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const partnershipInterests = [
    'Commercial Security & AI Video Surveillance',
    'POS & Enterprise ERP Automation (eTIMS/Daraja)',
    'Enterprise Networking & Structured Cabling',
    'Commercial Solar & LiFePO4 Power Systems',
    'Western Kenya & Regional Expansion',
    'Authorized Equipment Distribution Dealership',
    'Technician Partner Network Co-Investment',
  ];

  const toggleInterest = (interest: string) => {
    setSelectedInterests((prev) =>
      prev.includes(interest) ? prev.filter((i) => i !== interest) : [...prev, interest]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!organisation.trim() || !contactPerson.trim() || !email.trim()) {
      setErrorMsg('Please complete all required fields (Organisation, Contact Person, and Email).');
      return;
    }

    const newEnquiry: InvestorEnquiry = {
      id: `INV-${Date.now().toString().slice(-6)}`,
      submittedAt: new Date().toISOString(),
      organisation: organisation.trim(),
      contactPerson: contactPerson.trim(),
      country: country.trim(),
      email: email.trim(),
      phone: phone.trim(),
      website: website.trim(),
      partnershipCategory,
      areasOfInterest: selectedInterests.length > 0 ? selectedInterests : ['General Strategic Partnership'],
      message: message.trim(),
      status: 'New',
    };

    saveInvestorEnquiry(newEnquiry);
    setSubmitted(true);
  };

  return (
    <div className="bg-white text-neutral-900">
      {/* Hero Header */}
      <section className="bg-[#0A0A0A] text-white pt-16 pb-20 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="text-xs font-mono uppercase tracking-widest text-[#2DD4BF] mb-4">
              Corporate Growth &amp; Strategic Alliances
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-6 text-balance">
              INVESTORS &amp; STRATEGIC PARTNERS.
            </h1>
            <div className="w-16 h-1 bg-[#2DD4BF] mb-6" />
            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed">
              We collaborate with hardware OEMs, authorised equipment distributors, software vendors, and institutional partners to deliver dependable technology infrastructure across Kenya and East Africa.
            </p>
          </div>
        </div>
      </section>

      {/* Business Overview & Key Fundamentals */}
      <section className="py-16 sm:py-24 border-b border-neutral-200 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <div className="text-xs font-mono uppercase tracking-widest text-[#0F766E] mb-2">
              Corporate Positioning
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight mb-4">
              Multi-Discipline Systems Integration in an Accelerating Market
            </h2>
            <p className="text-sm text-neutral-700 leading-relaxed">
              Kenya’s growing residential, hospitality, healthcare, and commercial sectors demand integrated solar energy, smart control, security, enterprise networking, and statutory digital compliance (KRA eTIMS). Demi Tech Solutions coordinates design, third-party platform integration, and on-site engineering delivery around real client environments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 border border-neutral-200">
              <div className="w-10 h-10 bg-black text-white flex items-center justify-center mb-6">
                <Building2 className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-black mb-3">Regional Engineering Hub</h3>
              <p className="text-xs text-neutral-600 leading-relaxed mb-4">
                Operating remotely from Kisumu with scheduled field dispatch, we serve Western Kenya—Kisumu, Kakamega, Bungoma, Busia, Siaya, Homa Bay, and nearby commercial hubs—alongside selected engagements in Nairobi and nationwide.
              </p>
              <div className="text-[11px] font-mono text-[#0F766E] uppercase tracking-wider">
                Model: Remote-First · Field-Dispatched
              </div>
            </div>

            <div className="bg-white p-8 border border-neutral-200">
              <div className="w-10 h-10 bg-black text-white flex items-center justify-center mb-6">
                <TrendingUp className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-black mb-3">Capex + Lifecycle Service Model</h3>
              <p className="text-xs text-neutral-600 leading-relaxed mb-4">
                Our commercial model pairs turnkey engineering installations (solar hybrid storage, smart automation, CCTV, structured cabling, electrical tech) with recurring maintenance agreements and third-party ERP/POS implementation support.
              </p>
              <div className="text-[11px] font-mono text-[#0F766E] uppercase tracking-wider">
                Structure: Project Delivery + Maintenance SLAs
              </div>
            </div>

            <div className="bg-white p-8 border border-neutral-200">
              <div className="w-10 h-10 bg-black text-white flex items-center justify-center mb-6">
                <Handshake className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-black mb-3">Developing Technician Network</h3>
              <p className="text-xs text-neutral-600 leading-relaxed mb-4">
                We are building a quality-vetted network of independent skilled technicians across Kenya, enabling reliable project support, preventative maintenance, and coordinated multi-county field coverage.
              </p>
              <div className="text-[11px] font-mono text-[#0F766E] uppercase tracking-wider">
                Footprint: Growing Kenya Field Network
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Strategic Partnership Opportunities */}
      <section className="py-16 sm:py-24 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-mono uppercase tracking-widest text-neutral-500 mb-2">
            Collaboration Tracks
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight mb-12">
            Partnership Frameworks We Welcome
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 border border-neutral-200 bg-white">
              <div className="flex items-center gap-3 mb-4">
                <ShieldCheck className="w-6 h-6 text-[#0F766E]" />
                <h3 className="text-lg font-bold text-black">Technology &amp; Hardware Manufacturers (OEMs)</h3>
              </div>
              <p className="text-xs text-neutral-600 leading-relaxed mb-6">
                We work with established hardware platforms across surveillance (Hikvision, Dahua), networking (MikroTik, Ubiquiti), solar storage inverters, and access control—supporting local integration, warranty coordination, and technical deployment.
              </p>
              <ul className="text-xs font-mono text-neutral-700 space-y-2">
                <li>• Regional Systems Integrator collaboration</li>
                <li>• Certified RMA coordination &amp; field commissioning</li>
                <li>• Commercial pilot installations &amp; partner training</li>
              </ul>
            </div>

            <div className="p-8 border border-neutral-200 bg-white">
              <div className="flex items-center gap-3 mb-4">
                <Cpu className="w-6 h-6 text-[#0F766E]" />
                <h3 className="text-lg font-bold text-black">Enterprise Software &amp; FinTech Vendors</h3>
              </div>
              <p className="text-xs text-neutral-600 leading-relaxed mb-6">
                We act as implementation and integration partners deploying third-party ERP, POS, and hospital systems alongside local KRA eTIMS compliance workflows and M-Pesa payment integration.
              </p>
              <ul className="text-xs font-mono text-neutral-700 space-y-2">
                <li>• Implementation partner for Kenya &amp; East Africa</li>
                <li>• Hardware pairing, local networking &amp; onsite onboarding</li>
                <li>• Tier-1 / Tier-2 client technical support coordination</li>
              </ul>
            </div>

            <div className="p-8 border border-neutral-200 bg-white">
              <div className="flex items-center gap-3 mb-4">
                <Zap className="w-6 h-6 text-[#0F766E]" />
                <h3 className="text-lg font-bold text-black">Clean Energy &amp; Infrastructure Partners</h3>
              </div>
              <p className="text-xs text-neutral-600 leading-relaxed mb-6">
                Collaboration opportunities around commercial solar hybrid sizing, lithium storage integration, and structured maintenance programs for clinics, retail chains, and hospitality facilities.
              </p>
              <ul className="text-xs font-mono text-neutral-700 space-y-2">
                <li>• Site load profiling &amp; remote inverter telemetry</li>
                <li>• LiFePO4 battery integration &amp; lifecycle inspection</li>
                <li>• Transparent bill-of-quantities &amp; scheduled care</li>
              </ul>
            </div>

            <div className="p-8 border border-neutral-200 bg-white">
              <div className="flex items-center gap-3 mb-4">
                <Globe2 className="w-6 h-6 text-[#0F766E]" />
                <h3 className="text-lg font-bold text-black">Strategic &amp; Expansion Capital</h3>
              </div>
              <p className="text-xs text-neutral-600 leading-relaxed mb-6">
                We engage selectively with strategic partners aligned with disciplined project execution, clean financial governance, and infrastructure expansion across East Africa.
              </p>
              <ul className="text-xs font-mono text-neutral-700 space-y-2">
                <li>• Commercial tender procurement &amp; working capital</li>
                <li>• Regional equipment logistics &amp; field tooling scale</li>
                <li>• Documented milestone governance &amp; reporting</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Strategic Investor Enquiry Form */}
      <section className="py-16 sm:py-24 bg-[#0A0A0A] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-xs font-mono uppercase tracking-widest text-[#2DD4BF] mb-2">
              Direct Executive Engagement
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-4">
              Initiate a Strategic Partnership or Investment Inquiry
            </h2>
            <p className="text-xs sm:text-sm text-neutral-300 max-w-xl mx-auto leading-relaxed">
              All discussions are treated in confidence. Our leadership team reviews every inquiry directly before arranging an introductory briefing.
            </p>
          </div>

          <div className="bg-white text-black p-8 sm:p-12 border border-neutral-200 shadow-xl">
            {submitted ? (
              <div className="text-center py-8 space-y-4">
                <CheckCircle2 className="w-14 h-14 text-[#0F766E] mx-auto" />
                <h3 className="text-xl font-extrabold text-black">
                  Inquiry Received &amp; Documented
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 max-w-md mx-auto leading-relaxed">
                  Thank you for reaching out to Demi Tech Solutions. Our leadership team has logged your communication and will respond within 1–2 business days to arrange a briefing.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setOrganisation('');
                      setContactPerson('');
                      setEmail('');
                      setPhone('');
                      setWebsite('');
                      setMessage('');
                    }}
                    className="px-6 py-2.5 text-xs font-bold text-white bg-black hover:bg-neutral-800 uppercase tracking-wider cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {errorMsg && (
                  <div className="p-3 bg-neutral-100 border border-black text-xs font-semibold text-black">
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="inv-org" className="block text-xs font-bold text-black mb-1">
                      Organisation / Institution *
                    </label>
                    <input
                      id="inv-org"
                      type="text"
                      required
                      placeholder="e.g. Hikvision East Africa / Venture Capital Ltd"
                      value={organisation}
                      onChange={(e) => setOrganisation(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs border border-neutral-300 bg-white focus:border-black focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="inv-contact" className="block text-xs font-bold text-black mb-1">
                      Contact Person & Title *
                    </label>
                    <input
                      id="inv-contact"
                      type="text"
                      required
                      placeholder="e.g. Dr. Arthur Mwangi (Head of Partnerships)"
                      value={contactPerson}
                      onChange={(e) => setContactPerson(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs border border-neutral-300 bg-white focus:border-black focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div>
                    <label htmlFor="inv-email" className="block text-xs font-bold text-black mb-1">
                      Corporate Email *
                    </label>
                    <input
                      id="inv-email"
                      type="email"
                      required
                      placeholder="e.g. partnerships@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs border border-neutral-300 bg-white focus:border-black focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="inv-phone" className="block text-xs font-bold text-black mb-1">
                      Telephone / WhatsApp
                    </label>
                    <input
                      id="inv-phone"
                      type="tel"
                      placeholder="e.g. +254 700 000000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs border border-neutral-300 bg-white focus:border-black focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="inv-country" className="block text-xs font-bold text-black mb-1">
                      Country of Operation
                    </label>
                    <input
                      id="inv-country"
                      type="text"
                      placeholder="e.g. Kenya / South Africa / UK"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs border border-neutral-300 bg-white focus:border-black focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="inv-category" className="block text-xs font-bold text-black mb-1">
                      Partnership Category
                    </label>
                    <select
                      id="inv-category"
                      value={partnershipCategory}
                      onChange={(e) => setPartnershipCategory(e.target.value as any)}
                      className="w-full px-3.5 py-2.5 text-xs border border-neutral-300 bg-white focus:border-black focus:outline-none"
                    >
                      <option value="Technology Manufacturer">Technology Manufacturer (OEM)</option>
                      <option value="Equipment Distributor">Authorized Equipment Distributor</option>
                      <option value="Software Vendor">Enterprise Software / Cloud Vendor</option>
                      <option value="Infrastructure Investor">Infrastructure / Clean Energy Investor</option>
                      <option value="Institutional Partner">Institutional / Government Partner</option>
                      <option value="Other">Other Strategic Opportunity</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="inv-website" className="block text-xs font-bold text-black mb-1">
                      Corporate Website
                    </label>
                    <input
                      id="inv-website"
                      type="url"
                      placeholder="https://www.company.com"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs border border-neutral-300 bg-white focus:border-black focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-black mb-2">
                    Areas of Mutual Strategic Interest
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {partnershipInterests.map((interest) => {
                      const isChecked = selectedInterests.includes(interest);
                      return (
                        <label
                          key={interest}
                          className={`flex items-center gap-2 p-2.5 border cursor-pointer transition-colors ${
                            isChecked ? 'border-black bg-neutral-50 font-bold' : 'border-neutral-200 text-neutral-600'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => toggleInterest(interest)}
                            className="accent-black w-4 h-4"
                          />
                          <span>{interest}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label htmlFor="inv-msg" className="block text-xs font-bold text-black mb-1">
                    Nature of Proposed Partnership / Executive Summary
                  </label>
                  <textarea
                    id="inv-msg"
                    rows={4}
                    placeholder="Briefly describe your firm's proposition, product range, investment mandate, or proposed collaboration model..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs border border-neutral-300 bg-white focus:border-black focus:outline-none"
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                  <div className="flex items-center gap-2 text-neutral-500 text-xs">
                    <Lock className="w-4 h-4" />
                    <span>Protected under strict executive non-disclosure guidelines.</span>
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-3.5 text-xs font-bold tracking-wider text-white bg-black hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                  >
                    <span>TRANSMIT EXECUTIVE INQUIRY</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

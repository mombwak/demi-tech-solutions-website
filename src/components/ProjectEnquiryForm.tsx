/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, MessageSquare, AlertCircle, CalendarCheck } from 'lucide-react';
import { KENYA_COUNTIES, COMPANY_INFO } from '../data/content.ts';
import { saveCustomerEnquiry, inferTrackFromText } from '../utils/storage.ts';
import { trackEvent } from '../utils/analytics.ts';
import { isValidKenyanPhone } from '../utils/validation.ts';
import { CustomerEnquiry } from '../types.ts';

interface ProjectEnquiryFormProps {
  id?: string;
  initialServices?: string[];
  sourcePage?: string;
  heading?: string;
  subheading?: string;
  compact?: boolean;
  onOpenPaidConsultation?: () => void;
}

const SERVICE_OPTIONS = [
  'Intelligent Solar & Energy Management',
  'Smart Homes & Building Automation',
  'Advanced Security & Surveillance',
  'Enterprise Networks & Digital Infrastructure',
  'Business Systems & Automation',
  'Electrical & Property Technology',
  'Technology Sourcing & Procurement',
  'ERPNext Configuration, Deployment & Support',
  'SQL Database Integration & Metabase Business Intelligence',
  'Integrated Multi-System Solution',
];

const ENQUIRY_TYPE_OPTIONS = [
  'Technical consultation',
  'Site inspection',
  'Equipment sourcing',
  'Installation',
  'System upgrade',
  'Maintenance',
];

const PROJECT_TYPES: CustomerEnquiry['projectType'][] = [
  'Residential',
  'Commercial',
  'Hospitality',
  'Institutional',
  'Industrial',
  'Other',
];

const BUDGET_OPTIONS = [
  'Not yet determined',
  'Below KES 100,000',
  'KES 100,000 – 300,000',
  'KES 300,000 – 500,000',
  'KES 500,000 – 1,000,000',
  'KES 1,000,000 – 3,000,000',
  'Above KES 3,000,000',
];

const TIMELINE_OPTIONS = [
  'Immediate (Within 2 weeks)',
  'Short Term (1 – 2 months)',
  'Upcoming Build / Planning Stage (3 – 6 months)',
  'Exploratory / Budgeting Phase',
];

export const ProjectEnquiryForm: React.FC<ProjectEnquiryFormProps> = ({
  id = 'project-enquiry',
  initialServices = [],
  sourcePage = 'website',
  heading = 'Start an Engineering Consultation or Project Enquiry',
  subheading = 'Share your property requirements and desired systems below. General project enquiries are free, and our engineering team responds during business hours.',
  onOpenPaidConsultation,
}) => {
  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [county, setCounty] = useState('Kisumu');
  const [projectLocation, setProjectLocation] = useState('');
  const [projectType, setProjectType] = useState<CustomerEnquiry['projectType']>('Residential');
  const [servicesRequired, setServicesRequired] = useState<string[]>(initialServices);
  const [enquiryTypes, setEnquiryTypes] = useState<string[]>(['Technical consultation']);
  const [estimatedBudget, setEstimatedBudget] = useState('Not yet determined');
  const [projectTimeline, setProjectTimeline] = useState('Short Term (1 – 2 months)');
  const [projectDescription, setProjectDescription] = useState('');
  const [honeypot, setHoneypot] = useState(''); // Anti-spam hidden field
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<CustomerEnquiry | null>(null);

  useEffect(() => {
    if (initialServices.length > 0) {
      setServicesRequired(initialServices);
    }
  }, [initialServices]);

  const toggleService = (service: string) => {
    setServicesRequired((prev) =>
      prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service]
    );
  };

  const toggleEnquiryType = (typeLabel: string) => {
    setEnquiryTypes((prev) =>
      prev.includes(typeLabel) ? prev.filter((t) => t !== typeLabel) : [...prev, typeLabel]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (honeypot.trim().length > 0) {
      // Silently drop automated spam submission without alarming bots
      return;
    }

    if (
      !fullName.trim() ||
      !phone.trim() ||
      !projectLocation.trim() ||
      !projectDescription.trim()
    ) {
      setErrorMsg('Please provide your full name, phone or WhatsApp number, project location, and technical summary.');
      return;
    }

    if (!isValidKenyanPhone(phone)) {
      setErrorMsg(
        'Please enter a valid Kenyan phone or WhatsApp number (e.g. 0712 345 678, 0112 345 678, or +254 712 345 678).'
      );
      return;
    }

    const trimmedEmail = email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (trimmedEmail && !emailRegex.test(trimmedEmail)) {
      setErrorMsg('If providing an email address, please ensure it is valid.');
      return;
    }

    const selectedList =
      servicesRequired.length > 0 ? servicesRequired : ['General Engineering Consultation'];
    const selectedNature =
      enquiryTypes.length > 0 ? enquiryTypes : ['Technical consultation'];

    setIsSubmitting(true);
    trackEvent('enquiry_attempt', {
      source_page: sourcePage,
      county,
      services_count: selectedList.length,
    });

    const enquiryId = `DTS-ENQ-${Date.now().toString().slice(-6)}`;
    const record: CustomerEnquiry = {
      id: enquiryId,
      name: fullName.trim(),
      company: company.trim() || undefined,
      email: trimmedEmail || undefined,
      phone: phone.trim(),
      county,
      projectType,
      servicesRequired: selectedList,
      enquiryTypes: selectedNature,
      estimatedBudget,
      projectLocation: projectLocation.trim(),
      projectTimeline,
      message: projectDescription.trim(),
      sourcePage,
      submittedAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
      status: 'New',
      track: inferTrackFromText(`${selectedList.join(' ')} ${projectDescription}`),
      region: 'Kenya On-Site',
      paymentStatus: 'Unpaid',
      stage: 'New',
      updatedAt: new Date().toISOString(),
    };

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...record,
          website_url: honeypot,
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        setErrorMsg(
          `Unable to reach the enquiry server right now. Please try again shortly or message us directly on WhatsApp (${COMPANY_INFO.phone}).`
        );
        setIsSubmitting(false);
        return;
      }

      const data = await response.json().catch(() => ({}));
      if (!response.ok || data.success === false) {
        setErrorMsg(
          data.error ||
            (response.status === 429
              ? 'Too many enquiries submitted recently. Please wait a few minutes before trying again.'
              : `Unable to submit your enquiry right now. Please verify all fields or contact us on WhatsApp (${COMPANY_INFO.phone}).`)
        );
        setIsSubmitting(false);
        return;
      }
    } catch {
      setErrorMsg(
        `Network error: your enquiry was not submitted. Please retry or send your project details via WhatsApp (${COMPANY_INFO.phone}).`
      );
      setIsSubmitting(false);
      return;
    }

    saveCustomerEnquiry(record);
    trackEvent('project_enquiry_submitted', {
      project_type: projectType || 'Other',
      county,
      services_count: selectedList.length,
    });

    setIsSubmitting(false);
    setSubmittedRecord(record);
  };

  if (submittedRecord) {
    const whatsappFollowupText = encodeURIComponent(
      `Hello Demi Tech Solutions, I submitted project enquiry ${submittedRecord.id} for a ${submittedRecord.projectType} project in ${submittedRecord.projectLocation}, ${submittedRecord.county} covering: ${(submittedRecord.servicesRequired || []).join(', ')}.`
    );

    return (
      <div id={id} className="bg-white border border-neutral-300 p-5 sm:p-10 text-black">
        <div className="max-w-2xl mx-auto text-center space-y-4">
          <CheckCircle2 className="w-12 h-12 text-[#0F766E] mx-auto" />
          <div className="text-xs font-mono uppercase tracking-widest text-neutral-500">
            Enquiry Reference · {submittedRecord.id}
          </div>
          <h3 className="text-2xl font-extrabold text-black tracking-tight">
            Your Project Enquiry Has Been Received
          </h3>
          <p className="text-sm text-neutral-600 leading-relaxed">
            Thank you, <strong className="text-black">{submittedRecord.name}</strong>. Our engineering desk has logged your requirements for{' '}
            <strong className="text-black">{submittedRecord.projectLocation}, {submittedRecord.county}</strong>. We will review your scope and follow up via phone or email within business hours.
          </p>

          <div className="bg-neutral-50 border border-neutral-200 p-4 text-left text-xs font-mono space-y-1.5 my-6">
            <div>
              <span className="text-neutral-500">PROPERTY TYPE:</span>{' '}
              <span className="font-bold text-black">{submittedRecord.projectType}</span>
            </div>
            <div>
              <span className="text-neutral-500">SERVICES:</span>{' '}
              <span className="font-bold text-black">
                {(submittedRecord.servicesRequired || []).join(', ')}
              </span>
            </div>
            <div>
              <span className="text-neutral-500">TIMELINE:</span>{' '}
              <span className="font-bold text-black">{submittedRecord.projectTimeline}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <a
              href={`https://wa.me/${COMPANY_INFO.phoneRaw}?text=${whatsappFollowupText}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { context: 'enquiry_confirmation' })}
              className="w-full sm:w-auto px-6 py-3.5 text-xs font-bold tracking-wider text-white bg-[#0F766E] hover:bg-[#115E59] transition-colors flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              <span>OPTIONAL WHATSAPP FOLLOW-UP</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={() => {
                setSubmittedRecord(null);
                setProjectDescription('');
              }}
              className="w-full sm:w-auto px-6 py-3.5 text-xs font-bold tracking-wider text-black border border-neutral-300 hover:bg-neutral-100 transition-colors cursor-pointer"
            >
              Submit Another Enquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div id={id} className="bg-white border border-neutral-200 p-5 sm:p-10 text-black">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 mb-6 border-b border-neutral-200">
        <div className="max-w-2xl">
          <div className="text-xs font-mono uppercase tracking-widest text-[#0F766E] font-semibold mb-2">
            Engineering Consultation &amp; Project Desk
          </div>
          <h3 className="text-xl sm:text-3xl font-extrabold text-black tracking-tight mb-2 text-balance">
            {heading}
          </h3>
          <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">{subheading}</p>
        </div>

        {onOpenPaidConsultation && (
          <button
            type="button"
            onClick={() => {
              trackEvent('consultation_modal_open', { source: sourcePage });
              onOpenPaidConsultation();
            }}
            className="w-full sm:w-auto px-4 py-3 sm:py-2.5 min-h-[44px] text-xs font-bold border border-neutral-900 text-black hover:bg-neutral-900 hover:text-white transition-colors flex items-center justify-center gap-2 shrink-0 self-start cursor-pointer"
          >
            <CalendarCheck className="w-4 h-4 shrink-0" />
            <span>Book Paid Assessment (KES 2,000 / 5,000)</span>
          </button>
        )}
      </div>

      {errorMsg && (
        <div className="mb-6 p-3.5 bg-neutral-100 border border-black text-xs text-black font-semibold flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6" noValidate>
        {/* Honeypot anti-spam trap (hidden from users) */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor={`${id}-website-trap`}>Leave this field empty</label>
          <input
            id={`${id}-website-trap`}
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        {/* Contact Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label htmlFor={`${id}-name`} className="block text-xs font-bold text-black mb-1.5">
              Full Name *
            </label>
            <input
              id={`${id}-name`}
              type="text"
              required
              placeholder="e.g. Grace Achieng"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-3 py-2.5 min-h-[44px] text-base sm:text-xs border border-neutral-300 bg-white focus:border-black focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor={`${id}-company`} className="block text-xs font-bold text-black mb-1.5">
              Company / Organisation (Optional)
            </label>
            <input
              id={`${id}-company`}
              type="text"
              placeholder="e.g. Victoria Plaza Ltd"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="w-full px-3 py-2.5 min-h-[44px] text-base sm:text-xs border border-neutral-300 bg-white focus:border-black focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor={`${id}-email`} className="block text-xs font-bold text-black mb-1.5">
              Email Address (Optional)
            </label>
            <input
              id={`${id}-email`}
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2.5 min-h-[44px] text-base sm:text-xs border border-neutral-300 bg-white focus:border-black focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor={`${id}-phone`} className="block text-xs font-bold text-black mb-1.5">
              Phone / WhatsApp *
            </label>
            <input
              id={`${id}-phone`}
              type="tel"
              required
              placeholder="e.g. 0712 345 678 or +254 712 345 678"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-3 py-2.5 min-h-[44px] text-base sm:text-xs border border-neutral-300 bg-white focus:border-black focus:outline-none"
            />
          </div>
        </div>

        {/* Location & Property Classification */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label htmlFor={`${id}-type`} className="block text-xs font-bold text-black mb-1.5">
              Property / Project Type *
            </label>
            <select
              id={`${id}-type`}
              value={projectType}
              onChange={(e) => setProjectType(e.target.value as CustomerEnquiry['projectType'])}
              className="w-full px-3 py-2.5 min-h-[44px] text-base sm:text-xs border border-neutral-300 bg-white focus:border-black focus:outline-none"
            >
              {PROJECT_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor={`${id}-county`} className="block text-xs font-bold text-black mb-1.5">
              County *
            </label>
            <select
              id={`${id}-county`}
              value={county}
              onChange={(e) => setCounty(e.target.value)}
              className="w-full px-3 py-2.5 min-h-[44px] text-base sm:text-xs border border-neutral-300 bg-white focus:border-black focus:outline-none"
            >
              {KENYA_COUNTIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor={`${id}-location`} className="block text-xs font-bold text-black mb-1.5">
              Project Location / Town *
            </label>
            <input
              id={`${id}-location`}
              type="text"
              required
              placeholder="e.g. Milimani, Kisumu / Westlands"
              value={projectLocation}
              onChange={(e) => setProjectLocation(e.target.value)}
              className="w-full px-3 py-2.5 min-h-[44px] text-base sm:text-xs border border-neutral-300 bg-white focus:border-black focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor={`${id}-timeline`} className="block text-xs font-bold text-black mb-1.5">
              Project Timeline *
            </label>
            <select
              id={`${id}-timeline`}
              value={projectTimeline}
              onChange={(e) => setProjectTimeline(e.target.value)}
              className="w-full px-3 py-2.5 min-h-[44px] text-base sm:text-xs border border-neutral-300 bg-white focus:border-black focus:outline-none"
            >
              {TIMELINE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Nature of Engagement */}
        <div>
          <span className="block text-xs font-bold text-black mb-2">
            How Can We Help? (Select all that apply)
          </span>
          <div className="grid grid-cols-1 min-[375px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {ENQUIRY_TYPE_OPTIONS.map((typeLabel) => {
              const checked = enquiryTypes.includes(typeLabel);
              return (
                <label
                  key={typeLabel}
                  className={`flex items-center gap-2 p-2.5 min-h-[44px] border text-xs cursor-pointer transition-colors ${
                    checked
                      ? 'border-[#0F766E] bg-[#F0FDFA] text-black font-semibold'
                      : 'border-neutral-200 bg-neutral-50 text-neutral-700 hover:border-neutral-400'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleEnquiryType(typeLabel)}
                    className="accent-[#0F766E]"
                  />
                  <span className="leading-tight">{typeLabel}</span>
                </label>
              );
            })}
          </div>
        </div>

        {/* Multi-Select Services Required */}
        <div>
          <span className="block text-xs font-bold text-black mb-2">
            Services Required (Select all divisions or systems relevant to your project)
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {SERVICE_OPTIONS.map((service) => {
              const checked = servicesRequired.includes(service);
              return (
                <label
                  key={service}
                  className={`flex items-start gap-2.5 p-3 border text-xs cursor-pointer transition-colors ${
                    checked
                      ? 'border-[#0F766E] bg-[#F0FDFA] text-black font-semibold'
                      : 'border-neutral-200 bg-neutral-50 text-neutral-700 hover:border-neutral-400'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleService(service)}
                    className="mt-0.5 accent-[#0F766E]"
                  />
                  <span className="leading-snug">{service}</span>
                </label>
              );
            })}
          </div>
        </div>

        {/* Budget & Project Description */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-4">
            <label htmlFor={`${id}-budget`} className="block text-xs font-bold text-black mb-1.5">
              Estimated Project Budget (Optional)
            </label>
            <select
              id={`${id}-budget`}
              value={estimatedBudget}
              onChange={(e) => setEstimatedBudget(e.target.value)}
              className="w-full px-3 py-2.5 min-h-[44px] text-base sm:text-xs border border-neutral-300 bg-white focus:border-black focus:outline-none"
            >
              {BUDGET_OPTIONS.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
            <p className="text-[11px] text-neutral-500 mt-1.5 leading-relaxed">
              Sharing an indicative range helps us propose practical hardware &amp; phased options.
            </p>
          </div>

          <div className="lg:col-span-8">
            <label htmlFor={`${id}-desc`} className="block text-xs font-bold text-black mb-1.5">
              Project Description &amp; Technical Goals *
            </label>
            <textarea
              id={`${id}-desc`}
              required
              rows={4}
              placeholder="Describe the property stage (new build vs existing), key challenges (backup power, smart lighting, cameras, Wi-Fi, ERP/POS), and any specific requirements..."
              value={projectDescription}
              onChange={(e) => setProjectDescription(e.target.value)}
              className="w-full px-3 py-2.5 min-h-[44px] text-base sm:text-xs border border-neutral-300 bg-white focus:border-black focus:outline-none"
            />
          </div>
        </div>

        {/* Submit Footer */}
        <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border-t border-neutral-100">
          <p className="text-[11px] text-neutral-500 leading-relaxed max-w-lg">
            Fee clarity: Project enquiries &amp; WhatsApp discussions are free. Dedicated remote consultations are KES 2,000 and on-site property assessments from KES 5,000 (indicative, subject to location &amp; confirmation).
          </p>

          <button
            type="submit"
            disabled={isSubmitting}
            className="px-8 py-4 text-xs font-bold tracking-wider text-white bg-black hover:bg-[#0F766E] transition-colors flex items-center justify-center gap-2 cursor-pointer shrink-0 disabled:opacity-60"
          >
            <span>{isSubmitting ? 'SUBMITTING ENQUIRY...' : 'SUBMIT PROJECT ENQUIRY'}</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  );
};

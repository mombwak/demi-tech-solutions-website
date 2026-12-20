/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  MessageSquare,
  AlertCircle,
  PackageSearch,
  ShieldCheck,
  FileText,
  HelpCircle,
  Upload,
} from 'lucide-react';
import {
  COMPANY_INFO,
  KENYA_COUNTIES,
  SOURCING_EQUIPMENT_CATEGORIES,
} from '../data/content.ts';
import { ENGINEERING_DIVISIONS } from '../data/divisions.ts';
import { PageView, CustomerEnquiry } from '../types.ts';
import { Breadcrumbs } from './Breadcrumbs.tsx';
import { saveCustomerEnquiry } from '../utils/storage.ts';
import { trackEvent } from '../utils/analytics.ts';
import { isValidKenyanPhone } from '../utils/validation.ts';

interface TechnologySourcingPageProps {
  onNavigate: (page: PageView) => void;
  onOpenConsultation: () => void;
  initialCategory?: string;
}

const BUDGET_RANGES_KES = [
  'Not sure yet — advise me',
  'Below KES 50,000',
  'KES 50,000 – 150,000',
  'KES 150,000 – 400,000',
  'KES 400,000 – 1,000,000',
  'Above KES 1,000,000',
];

const APPLICATION_ENVIRONMENTS = [
  'Private Home / Residence',
  'Shop / Retail / Restaurant',
  'Corporate Office / SME',
  'Clinic / Hospital / Pharmacy',
  'School / College / NGO',
  'Hotel / Lodge / Apartments',
  'Warehouse / Industrial Site',
];

const TIMELINE_OPTIONS = [
  'Urgent (This Week)',
  'Within 2 – 4 Weeks',
  'Planning Stage (1 – 3 Months)',
  'Comparing Options / Budgeting',
];

const QUOTATION_LINE_ITEMS = [
  'Equipment brand',
  'Exact model & part code',
  'Key technical specifications',
  'Quantity',
  'Unit price (verified at quote date)',
  'Confirmed availability window',
  'Manufacturer warranty information',
  'Delivery or dispatch charges',
  'Sourcing or procurement fees (where applicable)',
  'Optional installation & configuration costs',
];

export const TechnologySourcingPage: React.FC<TechnologySourcingPageProps> = ({
  onNavigate,
  onOpenConsultation,
  initialCategory,
}) => {
  const divisionMeta = ENGINEERING_DIVISIONS.find((d) => d.page === 'service-sourcing');

  // Procurement form states
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [county, setCounty] = useState('Kisumu');
  const [town, setTown] = useState('');
  const [equipmentCategory, setEquipmentCategory] = useState(
    initialCategory || SOURCING_EQUIPMENT_CATEGORIES[0].title
  );
  const [unsureGuidance, setUnsureGuidance] = useState(false);
  const [equipmentDescription, setEquipmentDescription] = useState('');
  const [intendedApplication, setIntendedApplication] = useState(APPLICATION_ENVIRONMENTS[0]);
  const [budgetRange, setBudgetRange] = useState(BUDGET_RANGES_KES[0]);
  const [quantity, setQuantity] = useState('1 unit / system');
  const [timeline, setTimeline] = useState(TIMELINE_OPTIONS[1]);
  const [additionalInfo, setAdditionalInfo] = useState('');
  const [attachmentNote, setAttachmentNote] = useState('');
  const [attachmentError, setAttachmentError] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<CustomerEnquiry | null>(null);

  useEffect(() => {
    trackEvent('service_division_view', {
      division_id: 'technology-sourcing',
      division_title: 'Technology Sourcing & Procurement',
    });
  }, []);

  useEffect(() => {
    if (initialCategory) {
      setEquipmentCategory(initialCategory);
    }
  }, [initialCategory]);

  const scrollToProcurementForm = (selectedCat?: string) => {
    if (selectedCat) {
      setEquipmentCategory(selectedCat);
      setUnsureGuidance(false);
    }
    const el = document.getElementById('procurement-request-form');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleFileAttach = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAttachmentError('');
    const file = e.target.files?.[0];
    if (!file) {
      setAttachmentNote('');
      return;
    }
    const allowed = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
    if (!allowed.includes(file.type)) {
      setAttachmentError('Please attach only JPG, PNG, WebP images or PDF specification sheets.');
      e.target.value = '';
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setAttachmentError('Reference file must be 5 MB or smaller.');
      e.target.value = '';
      return;
    }
    const kb = Math.max(1, Math.round(file.size / 1024));
    setAttachmentNote(`Reference document selected: ${file.name} (${kb} KB — share copy directly via WhatsApp or email follow-up)`);
  };

  // Contextual WhatsApp message builder matching Section 7 exactly
  const activeLocationText = [town.trim(), county].filter(Boolean).join(', ');
  const activeReqSummary =
    equipmentDescription.trim() ||
    (unsureGuidance
      ? 'Not sure on exact models — requesting technical guidance'
      : `Seeking suitable ${equipmentCategory}`);
  const contextualWhatsappUrl = `https://wa.me/${COMPANY_INFO.phoneRaw}?text=${encodeURIComponent(
    `Hello Demi Tech Solutions. I need help sourcing equipment.\n\nEquipment category: ${
      unsureGuidance ? 'Technical Guidance Requested / ' + equipmentCategory : equipmentCategory
    }\nMy requirements: ${activeReqSummary}\nLocation: ${
      activeLocationText || county
    }\nBudget: ${budgetRange}\n\nPlease advise on the best available options.`
  )}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (honeypot.trim().length > 0) return;

    trackEvent('procurement_attempt', {
      category: unsureGuidance ? 'technical_guidance' : equipmentCategory,
      county,
    });

    if (!fullName.trim() || !phone.trim() || !town.trim() || !equipmentDescription.trim()) {
      setErrorMsg('Please enter your name, telephone number, location, and a brief description of what you need.');
      return;
    }

    if (!isValidKenyanPhone(phone)) {
      setErrorMsg(
        'Please enter a valid Kenyan phone or WhatsApp number (e.g. 0712 345 678, 0112 345 678, or +254 712 345 678).'
      );
      return;
    }

    const cleanEmail = email.trim();
    if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMsg('Please provide a valid email address or leave the optional email field blank.');
      return;
    }

    setIsSubmitting(true);

    const enquiryId = `DTS-SRC-${Date.now().toString().slice(-6)}`;
    const compiledMessage = [
      `[PROCUREMENT REQUEST] Category: ${equipmentCategory}`,
      unsureGuidance ? 'Client requested technical guidance (unsure of exact hardware specs).' : '',
      `Application: ${intendedApplication} · Quantity: ${quantity.trim() || '1'}`,
      `Description: ${equipmentDescription.trim()}`,
      additionalInfo.trim() ? `Notes: ${additionalInfo.trim()}` : '',
      attachmentNote ? attachmentNote : '',
    ]
      .filter(Boolean)
      .join(' | ');

    const record: CustomerEnquiry = {
      id: enquiryId,
      name: fullName.trim(),
      email: cleanEmail || undefined,
      phone: phone.trim(),
      county,
      projectType: intendedApplication.includes('Clinic')
        ? 'Institutional'
        : intendedApplication.includes('Hotel')
        ? 'Hospitality'
        : intendedApplication.includes('Private')
        ? 'Residential'
        : 'Commercial',
      servicesRequired: ['Technology Sourcing & Procurement', equipmentCategory],
      enquiryTypes: ['Equipment sourcing', ...(unsureGuidance ? ['Technical consultation'] : [])],
      procurementMeta: {
        category: equipmentCategory,
        quantity: quantity.trim() || '1',
        intendedApplication,
        unsureGuidance,
        attachmentNote: attachmentNote || undefined,
      },
      estimatedBudget: budgetRange,
      projectLocation: town.trim(),
      projectTimeline: timeline,
      message: compiledMessage,
      sourcePage: 'technology-sourcing',
      submittedAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
      status: 'New',
    };

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...record, website_url: honeypot }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || data.success === false) {
        setErrorMsg(
          data.error ||
            'Unable to submit your procurement request right now. Please verify your details or use the direct WhatsApp button below.'
        );
        setIsSubmitting(false);
        return;
      }
    } catch {
      setErrorMsg(
        'Could not reach our server to log the form submission. Please retry or send your sourcing requirements directly via WhatsApp (+254 703 293201).'
      );
      setIsSubmitting(false);
      return;
    }

    saveCustomerEnquiry(record);
    trackEvent('procurement_enquiry_submitted', {
      category: equipmentCategory,
      county,
      unsure_guidance: unsureGuidance,
    });

    setIsSubmitting(false);
    setSubmittedRecord(record);
  };

  return (
    <div className="bg-white text-neutral-900">
      {/* 1. Hero Banner */}
      <section className="bg-[#0A0A0A] text-white pt-10 pb-16 sm:pt-14 sm:pb-24 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            dark={true}
            onNavigate={onNavigate}
            items={[
              { label: 'Home', page: 'home' },
              { label: 'Technology Sourcing & Procurement' },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="text-xs font-mono uppercase tracking-widest text-[#2DD4BF] mb-3">
                Division 07 · Technology Sourcing &amp; Procurement in Kenya
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.1] mb-5 text-balance">
                THE RIGHT TECHNOLOGY. WITHOUT THE GUESSWORK.
              </h1>

              <p className="text-base sm:text-lg text-neutral-200 leading-relaxed max-w-2xl mb-4">
                You don’t need to understand technical specifications, compare dozens of suppliers, or risk buying equipment that doesn’t meet your needs.
              </p>

              <p className="text-sm text-neutral-300 leading-relaxed max-w-2xl mb-8">
                Tell us what you want to achieve, your budget, and where the equipment will be used. We’ll assess your requirements, identify suitable equipment, compare options, and provide a transparent quotation.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => {
                    trackEvent('cta_click', { cta: 'sourcing_hero_source_for_me' });
                    scrollToProcurementForm();
                  }}
                  className="px-5 sm:px-7 py-4 min-h-[46px] text-xs font-bold tracking-wider text-white bg-[#0F766E] hover:bg-[#115E59] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>SOURCE EQUIPMENT FOR ME</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </button>

                <a
                  href={contextualWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { context: 'sourcing_hero' })}
                  className="px-5 sm:px-6 py-4 min-h-[46px] text-xs font-bold tracking-wider text-white border border-neutral-700 hover:border-[#2DD4BF] hover:bg-neutral-900 transition-colors flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4 text-[#2DD4BF] shrink-0" />
                  <span>WHATSAPP SOURCING DESK</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[4/3] bg-neutral-900 border border-neutral-800 overflow-hidden relative">
                <picture>
                  <source
                    type="image/webp"
                    media="(max-width: 640px)"
                    srcSet="/assets/images/division_tech_sourcing_1794818033827-mobile.webp"
                  />
                  <source
                    type="image/webp"
                    srcSet="/assets/images/division_tech_sourcing_1794818033827.webp"
                  />
                  <img
                    src="/assets/images/division_tech_sourcing_1794818033827.jpg"
                    alt="Enterprise IP cameras, managed switches, hybrid solar inverter, and business workstation curated on an engineering inspection bench"
                    width={800}
                    height={600}
                    className="w-full h-full object-cover"
                    loading="eager"
                    decoding="async"
                  />
                </picture>
              </div>
            </div>
          </div>

          {/* Truthfulness & Stock Verification Notice */}
          <div className="mt-10 p-4 bg-neutral-950 border border-neutral-800 flex items-start gap-3 text-xs text-neutral-300 leading-relaxed">
            <ShieldCheck className="w-4 h-4 text-[#2DD4BF] shrink-0 mt-0.5" />
            <span>
              <strong className="text-white">Procurement Transparency Commitment:</strong> We never publish unverified prices, fake stock statuses, or exaggerated warranty claims. Live unit pricing, availability, and manufacturer warranty terms are verified prior to every written quotation.
            </span>
          </div>
        </div>
      </section>

      {/* Indicative Sourcing Bundles */}
      {divisionMeta?.packages && divisionMeta.packages.length > 0 && (
        <section className="py-14 sm:py-20 bg-neutral-50 border-b border-neutral-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10">
              <div className="text-xs font-mono uppercase tracking-widest text-[#0F766E] mb-2">
                Indicative Procurement Benchmarks
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight mb-2">
                Typical SME &amp; Enterprise Hardware Supply Tiers
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                Every written quote compares Essential, Recommended, and Premium genuine OEM specifications verified against live distributor stock.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {divisionMeta.packages.map((pkg) => (
                <div
                  key={pkg.tierCode}
                  className={`p-5 sm:p-7 border flex flex-col justify-between ${
                    pkg.featured ? 'bg-white border-black shadow-sm' : 'bg-white border-neutral-200'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-mono pb-3 mb-3 border-b border-neutral-100">
                      <span className="text-[#0F766E] font-bold">{pkg.tierCode} BUNDLE</span>
                      <span className="text-neutral-500">{pkg.idealFor}</span>
                    </div>
                    <h3 className="text-lg font-extrabold text-black mb-1">{pkg.name}</h3>
                    <div className="text-lg sm:text-xl font-mono font-extrabold text-[#0F766E] tabular-nums mb-3">
                      {pkg.startingPrice}
                    </div>
                    <p className="text-xs text-neutral-600 leading-relaxed mb-4">{pkg.summary}</p>
                    <ul className="space-y-2 mb-6">
                      {pkg.deliverables.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-neutral-800">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#0F766E] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => scrollToProcurementForm()}
                    className="w-full py-3.5 min-h-[44px] text-xs font-bold tracking-wider text-white bg-black hover:bg-[#0F766E] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>REQUEST VERIFIED QUOTE</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 2. 12 Equipment Categories Grid */}
      <section className="py-16 sm:py-24 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-3xl">
              <div className="text-xs font-mono uppercase tracking-widest text-[#0F766E] mb-2">
                12 Core Procurement Categories
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-black tracking-tight mb-3 text-balance">
                Equipment We Assess, Verify &amp; Source Across Kenya
              </h2>
              <p className="text-sm text-neutral-600 leading-relaxed">
                Select any equipment category below to pre-fill the procurement form—or skip directly to technical guidance if you are unsure what you need.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setUnsureGuidance(true);
                scrollToProcurementForm();
              }}
              className="px-5 py-3 text-xs font-bold border border-black text-black hover:bg-black hover:text-white transition-colors shrink-0 self-start cursor-pointer"
            >
              Not Sure? Ask an Engineer
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SOURCING_EQUIPMENT_CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                className="p-6 bg-white border border-neutral-200 hover:border-black transition-colors flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono mb-3 pb-3 border-b border-neutral-100">
                    <span className="text-[#0F766E] font-bold">CATEGORY {cat.number}</span>
                    <PackageSearch className="w-4 h-4 text-neutral-400 group-hover:text-black transition-colors" />
                  </div>
                  <h3 className="text-base font-extrabold text-black mb-2 leading-snug">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-neutral-600 leading-relaxed mb-3">{cat.summary}</p>
                  <div className="text-[11px] font-mono text-neutral-500 mb-5">
                    Typical scope: {cat.examples}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => scrollToProcurementForm(cat.title)}
                  className="pt-3 border-t border-neutral-100 text-xs font-bold text-black group-hover:text-[#0F766E] flex items-center justify-between cursor-pointer"
                >
                  <span>Request quote for this category</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Customer Journey: 5 Structured Steps + Three Recommendation Levels + Quote Breakdown */}
      <section className="py-16 sm:py-24 bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <div className="max-w-3xl mb-10">
              <div className="text-xs font-mono uppercase tracking-widest text-[#0F766E] mb-2">
                How Technology Sourcing Works
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-black tracking-tight mb-3 text-balance">
                Five Clear Steps From Requirement to Verified Delivery
              </h2>
              <p className="text-sm text-neutral-600 leading-relaxed">
                Designed around practical Kenyan procurement realities: eliminating counterfeit risk, unclear warranties, incompatible parts, and surprise charges.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
              {[
                {
                  step: 'STEP 1',
                  title: 'Tell us what you need',
                  desc: 'Describe your task, site conditions, and target budget—no prior knowledge of model numbers or technical specs required.',
                },
                {
                  step: 'STEP 2',
                  title: 'We assess your requirements',
                  desc: 'Our technical team evaluates the application environment, expected workload, power compatibility, and realistic budget range.',
                },
                {
                  step: 'STEP 3',
                  title: 'We identify suitable options',
                  desc: 'Where suitable, we compare up to three practical equipment levels side by side: Essential, Recommended, and Premium.',
                },
                {
                  step: 'STEP 4',
                  title: 'Receive your quotation',
                  desc: 'Get a written quote itemizing brands, exact models, unit pricing, availability, warranty, shipping, and optional installation.',
                },
                {
                  step: 'STEP 5',
                  title: 'Procurement and delivery',
                  desc: 'Upon written approval and agreed payment terms, we coordinate verified sourcing, delivery, optional setup, and after-sales support.',
                },
              ].map((s) => (
                <div
                  key={s.step}
                  className="bg-white p-6 border border-neutral-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="text-xs font-mono font-bold text-[#0F766E] mb-2.5">
                      {s.step}
                    </div>
                    <h3 className="text-sm font-extrabold text-black mb-2">{s.title}</h3>
                    <p className="text-xs text-neutral-600 leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Essential / Recommended / Premium Recommendation Tiers */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 bg-white border border-neutral-200 p-5 sm:p-8">
              <div className="text-xs font-mono uppercase tracking-widest text-[#0F766E] mb-2">
                Step 3 Comparison Framework
              </div>
              <h3 className="text-xl font-extrabold text-black mb-3">
                Three Recommendation Levels Without Upselling
              </h3>
              <p className="text-xs text-neutral-600 leading-relaxed mb-6">
                Where multiple hardware choices fit your request, we explain trade-offs candidly so you choose what makes genuine financial and operational sense.
              </p>

              <div className="space-y-4">
                {[
                  {
                    tier: 'ESSENTIAL',
                    desc: 'A practical, dependable specification that meets your core requirement cleanly without paying for unused features.',
                  },
                  {
                    tier: 'RECOMMENDED',
                    desc: 'A balanced option offering stronger build quality, longer lifecycle performance, and superior long-term value.',
                  },
                  {
                    tier: 'PREMIUM',
                    desc: 'Higher commercial specifications, advanced capabilities, extended throughput, and greater multi-year scalability.',
                  },
                ].map((level) => (
                  <div key={level.tier} className="p-4 bg-neutral-50 border border-neutral-200">
                    <div className="text-xs font-mono font-bold text-[#0F766E] mb-1">
                      {level.tier}
                    </div>
                    <p className="text-xs text-neutral-700 leading-relaxed">{level.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Step 4 Quotation Transparency Checklist */}
            <div className="lg:col-span-6 bg-[#0A0A0A] text-white border border-neutral-800 p-5 sm:p-8">
              <div className="text-xs font-mono uppercase tracking-widest text-[#2DD4BF] mb-2 flex items-center gap-2">
                <FileText className="w-3.5 h-3.5" />
                <span>Step 4 Quotation Standard</span>
              </div>
              <h3 className="text-xl font-extrabold text-white mb-3">
                What Every Verified Quotation Clearly Shows
              </h3>
              <p className="text-xs text-neutral-300 leading-relaxed mb-6">
                No vague one-line totals. Every formal sourcing proposal itemizes hardware, logistics, and optional engineering costs clearly before commitment.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {QUOTATION_LINE_ITEMS.map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-neutral-200">
                    <CheckCircle2 className="w-4 h-4 text-[#2DD4BF] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Dedicated Procurement Request Form + Live Contextual WhatsApp */}
      <section id="procurement-request-form" className="py-16 sm:py-24 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {submittedRecord ? (
            <div className="bg-neutral-50 border border-neutral-300 p-5 sm:p-10 text-black max-w-3xl mx-auto text-center space-y-5">
              <CheckCircle2 className="w-12 h-12 text-[#0F766E] mx-auto" />
              <div className="text-xs font-mono uppercase tracking-widest text-neutral-500">
                Procurement Request Reference · {submittedRecord.id}
              </div>
              <h3 className="text-2xl font-extrabold text-black">
                Your Equipment Sourcing Request Was Received
              </h3>
              <p className="text-sm text-neutral-700 leading-relaxed">
                Thank you, <strong className="text-black">{submittedRecord.name}</strong>. Our technical sourcing team has logged your request for{' '}
                <strong className="text-black">
                  {submittedRecord.procurementMeta?.category || 'Equipment Sourcing'}
                </strong>{' '}
                in <strong className="text-black">{submittedRecord.projectLocation}, {submittedRecord.county}</strong>. We will verify compatible options, live pricing, and availability before following up.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <a
                  href={contextualWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { context: 'sourcing_confirmation' })}
                  className="w-full sm:w-auto px-6 py-3.5 text-xs font-bold tracking-wider text-white bg-[#0F766E] hover:bg-[#115E59] transition-colors flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>SEND CONTEXT VIA WHATSAPP</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRecord(null);
                    setEquipmentDescription('');
                  }}
                  className="w-full sm:w-auto px-6 py-3.5 text-xs font-bold border border-neutral-300 text-black hover:bg-white cursor-pointer"
                >
                  Submit Another Request
                </button>
              </div>
            </div>
          ) : (
            <div className="border border-neutral-200 bg-white p-5 sm:p-10">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 mb-8 border-b border-neutral-200">
                <div className="max-w-2xl">
                  <div className="text-xs font-mono uppercase tracking-widest text-[#0F766E] font-semibold mb-2">
                    Equipment Procurement Desk
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight mb-2">
                    Tell Us What You Want to Source
                  </h2>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                    Requesting a sourcing quotation is free. If you want an engineer to also inspect your site or install the equipment, mention it below.
                  </p>
                </div>

                <a
                  href={contextualWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { context: 'sourcing_form_header' })}
                  className="px-4 py-2.5 text-xs font-bold border border-[#0F766E] text-[#0F766E] hover:bg-[#0F766E] hover:text-white transition-colors flex items-center gap-2 shrink-0 self-start"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Ask via WhatsApp Instead</span>
                </a>
              </div>

              {errorMsg && (
                <div className="mb-6 p-4 bg-neutral-100 border border-black text-xs text-black font-semibold flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                {/* Honeypot anti-spam trap */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="src-website-trap">Leave empty</label>
                  <input
                    id="src-website-trap"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                {/* Unsure of technical specs toggle */}
                <label
                  className={`flex items-start gap-3 p-4 border cursor-pointer transition-colors ${
                    unsureGuidance
                      ? 'bg-[#F0FDFA] border-[#0F766E] text-black'
                      : 'bg-neutral-50 border-neutral-200 text-neutral-800 hover:border-neutral-400'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={unsureGuidance}
                    onChange={(e) => setUnsureGuidance(e.target.checked)}
                    className="mt-0.5 accent-[#0F766E]"
                  />
                  <div className="text-xs leading-relaxed">
                    <span className="font-bold block text-black">
                      I am not sure what equipment I need. I would like technical guidance.
                    </span>
                    <span className="text-neutral-600">
                      Tick this if you know the problem you want solved (e.g., power during blackouts, better Wi-Fi, 5 office laptops) without knowing brand models.
                    </span>
                  </div>
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="src-name" className="block text-xs font-bold text-black mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="src-name"
                      type="text"
                      required
                      placeholder="e.g. Daniel Ochieng"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-3 py-2.5 min-h-[44px] text-base sm:text-xs border border-neutral-300 bg-white focus:border-black focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="src-phone" className="block text-xs font-bold text-black mb-1.5">
                      Phone / WhatsApp (+254) *
                    </label>
                    <input
                      id="src-phone"
                      type="tel"
                      required
                      placeholder="e.g. 0712 345 678 or +254 712 345 678"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3 py-2.5 min-h-[44px] text-base sm:text-xs border border-neutral-300 bg-white focus:border-black focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="src-email" className="block text-xs font-bold text-black mb-1.5">
                      Email Address (Optional)
                    </label>
                    <input
                      id="src-email"
                      type="email"
                      placeholder="name@company.co.ke"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3 py-2.5 min-h-[44px] text-base sm:text-xs border border-neutral-300 bg-white focus:border-black focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <label htmlFor="src-county" className="block text-xs font-bold text-black mb-1.5">
                      County *
                    </label>
                    <select
                      id="src-county"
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
                    <label htmlFor="src-town" className="block text-xs font-bold text-black mb-1.5">
                      Town / Delivery Location *
                    </label>
                    <input
                      id="src-town"
                      type="text"
                      required
                      placeholder="e.g. Kisumu CBD / Kakamega"
                      value={town}
                      onChange={(e) => setTown(e.target.value)}
                      className="w-full px-3 py-2.5 min-h-[44px] text-base sm:text-xs border border-neutral-300 bg-white focus:border-black focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="src-category" className="block text-xs font-bold text-black mb-1.5">
                      Equipment Category *
                    </label>
                    <select
                      id="src-category"
                      value={equipmentCategory}
                      onChange={(e) => setEquipmentCategory(e.target.value)}
                      className="w-full px-3 py-2.5 min-h-[44px] text-base sm:text-xs border border-neutral-300 bg-white focus:border-black focus:outline-none"
                    >
                      {SOURCING_EQUIPMENT_CATEGORIES.map((c) => (
                        <option key={c.id} value={c.title}>
                          {c.title}
                        </option>
                      ))}
                      <option value="Multiple Categories / Mixed Order">
                        Multiple Categories / Mixed Order
                      </option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="src-qty" className="block text-xs font-bold text-black mb-1.5">
                      Quantity / Scale
                    </label>
                    <input
                      id="src-qty"
                      type="text"
                      placeholder="e.g. 6 cameras, 4 laptops, 1 inverter"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      className="w-full px-3 py-2.5 min-h-[44px] text-base sm:text-xs border border-neutral-300 bg-white focus:border-black focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="src-app" className="block text-xs font-bold text-black mb-1.5">
                      Where It Will Be Used
                    </label>
                    <select
                      id="src-app"
                      value={intendedApplication}
                      onChange={(e) => setIntendedApplication(e.target.value)}
                      className="w-full px-3 py-2.5 min-h-[44px] text-base sm:text-xs border border-neutral-300 bg-white focus:border-black focus:outline-none"
                    >
                      {APPLICATION_ENVIRONMENTS.map((env) => (
                        <option key={env} value={env}>
                          {env}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="src-budget" className="block text-xs font-bold text-black mb-1.5">
                      Indicative Budget Range (KES)
                    </label>
                    <select
                      id="src-budget"
                      value={budgetRange}
                      onChange={(e) => setBudgetRange(e.target.value)}
                      className="w-full px-3 py-2.5 min-h-[44px] text-base sm:text-xs border border-neutral-300 bg-white focus:border-black focus:outline-none"
                    >
                      {BUDGET_RANGES_KES.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="src-timeline" className="block text-xs font-bold text-black mb-1.5">
                      Preferred Timeline
                    </label>
                    <select
                      id="src-timeline"
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      className="w-full px-3 py-2.5 min-h-[44px] text-base sm:text-xs border border-neutral-300 bg-white focus:border-black focus:outline-none"
                    >
                      {TIMELINE_OPTIONS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                  <div className="lg:col-span-7">
                    <label htmlFor="src-desc" className="block text-xs font-bold text-black mb-1.5">
                      Equipment Description or What You Want to Achieve *
                    </label>
                    <textarea
                      id="src-desc"
                      required
                      rows={4}
                      placeholder="Tell us what you need—e.g. '4 laptops for accounting staff running QuickBooks/ERPNext', or 'Hybrid inverter & battery to keep lighting, fridge, Wi-Fi and CCTV running overnight'..."
                      value={equipmentDescription}
                      onChange={(e) => setEquipmentDescription(e.target.value)}
                      className="w-full px-3 py-2.5 min-h-[44px] text-base sm:text-xs border border-neutral-300 bg-white focus:border-black focus:outline-none"
                    />
                  </div>

                  <div className="lg:col-span-5 space-y-4">
                    <div>
                      <label htmlFor="src-extra" className="block text-xs font-bold text-black mb-1.5">
                        Additional Information (Installation Needed / Existing System)
                      </label>
                      <input
                        id="src-extra"
                        type="text"
                        placeholder="e.g. Also quote installation in Kisumu"
                        value={additionalInfo}
                        onChange={(e) => setAdditionalInfo(e.target.value)}
                        className="w-full px-3 py-2.5 min-h-[44px] text-base sm:text-xs border border-neutral-300 bg-white focus:border-black focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="src-file" className="block text-xs font-bold text-black mb-1.5">
                        Reference Photo / Spec Sheet (Optional, JPG/PNG/PDF max 5MB)
                      </label>
                      <label
                        htmlFor="src-file"
                        className="flex items-center gap-2 px-3 py-2.5 border border-dashed border-neutral-400 bg-neutral-50 text-xs text-neutral-700 hover:border-black cursor-pointer"
                      >
                        <Upload className="w-4 h-4 text-[#0F766E] shrink-0" />
                        <span className="truncate">
                          {attachmentNote || 'Attach existing device label, BOQ or site photo reference'}
                        </span>
                        <input
                          id="src-file"
                          type="file"
                          accept=".jpg,.jpeg,.png,.webp,.pdf"
                          onChange={handleFileAttach}
                          className="sr-only"
                        />
                      </label>
                      {attachmentError && (
                        <p className="text-[11px] text-red-700 mt-1">{attachmentError}</p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-neutral-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-8 py-4 text-xs font-bold tracking-wider text-white bg-black hover:bg-[#0F766E] transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                    >
                      <span>
                        {isSubmitting ? 'SUBMITTING REQUEST...' : 'SUBMIT PROCUREMENT REQUEST'}
                      </span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>

                    <a
                      href={contextualWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent('whatsapp_click', { context: 'sourcing_form_footer' })}
                      className="px-6 py-4 text-xs font-bold tracking-wider border border-neutral-300 text-black hover:border-[#0F766E] hover:text-[#0F766E] transition-colors flex items-center justify-center gap-2"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>WHATSAPP THESE DETAILS</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={onOpenConsultation}
                    className="text-xs font-semibold text-neutral-600 hover:text-black underline underline-offset-4 cursor-pointer self-start sm:self-center"
                  >
                    Need a paid on-site inspection instead?
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </section>

      {/* 5. FAQs + Related Engineering Divisions */}
      {divisionMeta && (
        <section className="py-16 bg-neutral-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-6">
              <div className="text-xs font-mono uppercase tracking-widest text-neutral-500 mb-3 flex items-center gap-1.5">
                <HelpCircle className="w-3.5 h-3.5 text-[#0F766E]" />
                <span>Procurement Clarifications</span>
              </div>
              <div className="space-y-3">
                {divisionMeta.faqItems.map((faq, idx) => (
                  <div key={idx} className="p-5 bg-white border border-neutral-200">
                    <h3 className="text-xs font-bold text-black mb-1.5">{faq.question}</h3>
                    <p className="text-xs text-neutral-600 leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="text-xs font-mono uppercase tracking-widest text-neutral-500 mb-3">
                Pair Equipment With Engineering Installation
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {divisionMeta.relatedSolutions.map((rel, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => rel.page && onNavigate(rel.page)}
                    className="p-5 bg-white border border-neutral-200 hover:border-black text-left transition-colors cursor-pointer group"
                  >
                    <h3 className="text-sm font-bold text-black group-hover:text-[#0F766E] mb-1.5 flex items-center justify-between">
                      <span>{rel.title}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-[#0F766E]" />
                    </h3>
                    <p className="text-xs text-neutral-600 leading-relaxed">{rel.summary}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

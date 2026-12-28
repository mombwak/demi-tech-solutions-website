/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  INSIGHTS_ARTICLES,
  DIGITAL_FIELD_GUIDES,
  COMPANY_INFO,
  buildWhatsappUrl,
} from '../data/content.ts';
import { InsightArticle, DigitalFieldGuide } from '../types.ts';
import {
  Search,
  ArrowUpRight,
  X,
  CheckCircle,
  CheckCircle2,
  BookOpen,
  Copy,
  Check,
  MessageSquare,
  ShieldCheck,
} from 'lucide-react';
import { getAdminSettings, saveGuideOrder, getStoredSeoSettings } from '../utils/storage.ts';
import { trackEvent } from '../utils/analytics.ts';
import { buildTechArticleSchema, injectJsonLdScript } from '../utils/seoSchema.ts';
import { DiagnosticChecklistsSection } from './DualTrackSections.tsx';
import { SelfServiceGuidesSection } from './SelfServiceGuidesSection.tsx';
import { ClientRegion, EngagementTrack, PageView, SupportCategory } from '../types.ts';

interface FieldGuideCheckoutModalProps {
  guide: DigitalFieldGuide | null;
  onClose: () => void;
}

export const FieldGuideCheckoutModal: React.FC<FieldGuideCheckoutModalProps> = ({
  guide,
  onClose,
}) => {
  const settings = getAdminSettings();
  const tillNumber = settings.mpesaTill || COMPANY_INFO.mpesaTillNumber;

  const [buyerName, setBuyerName] = useState('');
  const [deliveryContact, setDeliveryContact] = useState('');
  const [mpesaRef, setMpesaRef] = useState('');
  const [copiedTill, setCopiedTill] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    setSubmitted(false);
    setErrorMsg('');
    setMpesaRef('');
    if (guide) {
      trackEvent('checkout_initiated', {
        item_type: 'field_guide',
        guide_id: guide.id,
        price: guide.priceKes,
      });
    }
  }, [guide?.id]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && guide) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [guide, onClose]);

  if (!guide) return null;

  const copyTill = () => {
    try {
      navigator.clipboard?.writeText(tillNumber);
      setCopiedTill(true);
      setTimeout(() => setCopiedTill(false), 2000);
    } catch {
      setCopiedTill(true);
    }
  };

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!buyerName.trim() || !deliveryContact.trim()) {
      setErrorMsg('Please enter your name and WhatsApp/Email for digital delivery.');
      return;
    }
    const cleanRef = mpesaRef.trim().toUpperCase();
    const orderPayload = {
      id: `DTS-GDE-${Date.now().toString().slice(-6)}`,
      guideId: guide.id,
      guideTitle: guide.title,
      guideCode: guide.code,
      priceKes: guide.priceKes,
      buyerName: buyerName.trim(),
      deliveryContact: deliveryContact.trim(),
      mpesaRef: cleanRef || 'PENDING_WHATSAPP',
      paymentStatus: cleanRef.length >= 6 ? ('Paid' as const) : ('Pending' as const),
      createdAt: new Date().toISOString(),
    };
    saveGuideOrder(orderPayload);
    if (cleanRef.length >= 6) {
      fetch('/api/guide-orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload),
      }).catch(() => {});
    }

    trackEvent('field_guide_order_logged', {
      guide_id: guide.id,
      price: guide.priceKes,
      has_code: Boolean(cleanRef),
    });
    trackEvent('checkout_completed', {
      item_type: 'field_guide',
      guide_id: guide.id,
      price: guide.priceKes,
      payment_mode: 'manual_till',
      has_code: Boolean(cleanRef),
    });
    setSubmitted(true);
  };

  const whatsappFulfillUrl = `https://wa.me/${COMPANY_INFO.phoneRaw}?text=${encodeURIComponent(
    `Hello Demi Tech Solutions, I have paid KES ${guide.priceKes.toLocaleString()} to Till ${tillNumber} for Field Guide "${guide.title}" (${guide.code}). Name: ${buyerName.trim() || 'Client'}, Delivery Contact: ${deliveryContact.trim() || 'WhatsApp'}, M-Pesa Ref: ${mpesaRef.trim().toUpperCase() || 'PENDING'}.`
  )}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="field-guide-modal-title"
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
    >
      <div className="bg-white max-w-xl w-full my-4 sm:my-8 border border-neutral-300 shadow-2xl overflow-hidden">
        <div className="bg-[#0A0A0A] text-white p-4 sm:p-6 flex items-start justify-between gap-3">
          <div>
            <div className="text-[11px] font-mono tracking-widest text-[#2DD4BF] uppercase mb-1">
              {guide.code} · {guide.format}
            </div>
            <h3 id="field-guide-modal-title" className="text-lg sm:text-xl font-extrabold tracking-tight">
              {guide.title}
            </h3>
            <p className="text-xs text-neutral-300 mt-1 font-mono">
              Price: <strong className="text-white">KES {guide.priceKes.toLocaleString()}</strong> · Instant WhatsApp / Email Delivery
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close field guide checkout modal"
            className="w-10 h-10 flex items-center justify-center text-neutral-400 hover:text-white cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-7 max-h-[78dvh] overflow-y-auto space-y-5">
          {submitted ? (
            <div className="space-y-5">
              <div className="p-5 bg-neutral-50 border border-neutral-200 text-center">
                <CheckCircle2 className="w-10 h-10 text-[#0F766E] mx-auto mb-2.5" />
                <h4 className="text-base font-extrabold text-black mb-1">
                  Toolkit Delivery Request Ready
                </h4>
                <p className="text-xs text-neutral-600">
                  Tap below to send your order reference straight to our WhatsApp Engineering Desk for immediate digital file dispatch.
                </p>
              </div>

              <div className="p-4 bg-neutral-50 border border-neutral-200 text-xs font-mono space-y-1.5">
                <div className="flex justify-between gap-2">
                  <span className="text-neutral-500">TOOLKIT:</span>
                  <span className="font-bold text-black text-right">{guide.title}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-neutral-500">BUYER:</span>
                  <span className="font-bold text-black">{buyerName}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-neutral-500">DELIVERY TARGET:</span>
                  <span className="font-bold text-black">{deliveryContact}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-neutral-500">M-PESA REF:</span>
                  <span className="font-bold text-[#0F766E]">{mpesaRef.trim().toUpperCase() || 'CONFIRMING VIA WHATSAPP'}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={whatsappFulfillUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3.5 px-4 text-xs font-extrabold tracking-wider text-white bg-[#0F766E] hover:bg-[#115E59] transition-colors flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>RECEIVE FILES ON WHATSAPP</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-3.5 text-xs font-semibold text-neutral-700 border border-neutral-300 hover:bg-neutral-100 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="p-4 bg-neutral-50 border border-neutral-200 space-y-2">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#0F766E] font-bold">
                  Included Deliverables
                </div>
                <ul className="space-y-1.5">
                  {guide.includedAssets.map((asset, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-neutral-800">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0F766E] shrink-0 mt-0.5" />
                      <span>{asset}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 bg-white border-2 border-black">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-500">
                    Lipa na M-Pesa · Buy Goods Till
                  </span>
                  <button
                    type="button"
                    onClick={copyTill}
                    className="text-[11px] font-mono text-[#0F766E] underline flex items-center gap-1 cursor-pointer"
                  >
                    {copiedTill ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedTill ? 'Copied' : 'Copy Till'}</span>
                  </button>
                </div>
                <div className="text-2xl font-mono font-extrabold text-black tracking-wider">
                  {tillNumber} — KES {guide.priceKes.toLocaleString()}
                </div>
              </div>

              {errorMsg && (
                <div className="p-3 bg-neutral-100 border border-black text-xs font-semibold text-black">
                  {errorMsg}
                </div>
              )}

              <form onSubmit={handleConfirmOrder} className="space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-bold text-black mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Samuel Ochieng"
                      value={buyerName}
                      onChange={(e) => setBuyerName(e.target.value)}
                      className="w-full px-3 py-2.5 sm:py-2 min-h-[42px] text-base sm:text-xs border border-neutral-300 focus:border-[#0F766E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-black mb-1">
                      WhatsApp or Email for Delivery *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 0712345678 / email"
                      value={deliveryContact}
                      onChange={(e) => setDeliveryContact(e.target.value)}
                      className="w-full px-3 py-2.5 sm:py-2 min-h-[42px] text-base sm:text-xs border border-neutral-300 focus:border-[#0F766E] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-black mb-1">
                    M-Pesa Confirmation Code (if already paid)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. TK92MX14QP"
                    value={mpesaRef}
                    onChange={(e) => setMpesaRef(e.target.value)}
                    className="w-full px-3 py-2.5 sm:py-2 min-h-[42px] text-base sm:text-xs font-mono uppercase border border-neutral-300 focus:border-[#0F766E] focus:outline-none"
                  />
                </div>

                <div className="flex items-start gap-2 text-[11px] text-neutral-600 pt-1">
                  <ShieldCheck className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                  <span>
                    100% of any field guide purchase is also redeemable against a full Demi Tech turnkey installation within 30 days.
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 min-h-[46px] text-xs font-extrabold tracking-wider text-white bg-black hover:bg-[#0F766E] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>CONFIRM ORDER &amp; UNLOCK FILES</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

interface InsightsSectionProps {
  onOpenConsultation: (defaultDivision?: string, track?: EngagementTrack, region?: ClientRegion) => void;
  onOrderGuide?: (guide: DigitalFieldGuide) => void;
  onNavigate?: (page: PageView) => void;
  onStartSupportTicket?: (category: SupportCategory) => void;
}

export const InsightsSection: React.FC<InsightsSectionProps> = ({
  onOpenConsultation,
  onOrderGuide,
  onNavigate,
  onStartSupportTicket,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeArticle, setActiveArticle] = useState<InsightArticle | null>(null);
  const [localOrderGuide, setLocalOrderGuide] = useState<DigitalFieldGuide | null>(null);

  useEffect(() => {
    if (!activeArticle) {
      const existing = document.getElementById('dynamic-article-schema');
      if (existing) existing.remove();
      return;
    }
    const settings = getStoredSeoSettings();
    const articleSchema = buildTechArticleSchema(
      {
        id: activeArticle.id,
        slug: activeArticle.slug || activeArticle.id,
        itemType: 'Article',
        title: activeArticle.title,
        category: activeArticle.category,
        metaTitle: activeArticle.metaTitle || activeArticle.title,
        metaDescription: activeArticle.metaDescription || activeArticle.summary,
        summary: activeArticle.summary,
        directAnswer: activeArticle.directAnswer || activeArticle.summary,
        author: activeArticle.author,
        content: activeArticle.content,
        faqs: activeArticle.faqs || [],
        published: true,
        datePublished: activeArticle.datePublished || '2026-01-15',
        dateModified: activeArticle.dateModified || '2026-12-22',
      },
      settings
    );
    injectJsonLdScript('dynamic-article-schema', {
      '@context': 'https://schema.org',
      ...articleSchema,
    });
  }, [activeArticle]);

  const categories = [
    'All',
    'Solar & Energy',
    'Smart Buildings',
    'Business Automation',
    'Electrical Engineering',
    'Security Technology',
    'Enterprise Networks',
  ];

  const filteredArticles = INSIGHTS_ARTICLES.filter((article) => {
    const matchesCat = selectedCategory === 'All' || article.category === selectedCategory;
    const matchesSearch =
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleOrderClick = (guide: DigitalFieldGuide) => {
    trackEvent('field_guide_select', { guide_id: guide.id, price: guide.priceKes, source: 'insights_page' });
    if (onOrderGuide) {
      onOrderGuide(guide);
    } else {
      setLocalOrderGuide(guide);
    }
  };

  return (
    <section id="insights" className="py-16 sm:py-24 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Paid Field Guides & Implementation Toolkits Storefront */}
        <div className="mb-16 sm:mb-20 pb-16 border-b border-neutral-200">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-xs font-mono uppercase tracking-widest text-[#0F766E] mb-3 flex items-center gap-2">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Digital Toolkits · Paid Field Guides &amp; Templates</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-black tracking-tight mb-4 text-balance">
                FIELD GUIDES, SIZING WORKBOOKS &amp; CONFIGURATION KITS.
              </h1>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                Download practical, Kenya-tested templates used by our own field engineers—available 24/7 via M-Pesa Buy Goods Till {COMPANY_INFO.mpesaTillNumber} with instant WhatsApp delivery.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {DIGITAL_FIELD_GUIDES.map((guide) => (
              <article
                key={guide.id}
                className="border border-neutral-200 bg-neutral-50 p-5 sm:p-6 flex flex-col justify-between hover:border-black transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono pb-3 mb-3 border-b border-neutral-200">
                    <span className="text-[#0F766E] font-bold">{guide.code}</span>
                    <span className="font-extrabold text-black tabular-nums">
                      KES {guide.priceKes.toLocaleString()}
                    </span>
                  </div>
                  <div className="text-[11px] font-mono text-neutral-500 mb-1.5">
                    {guide.format}
                  </div>
                  <h2 className="text-base font-extrabold text-black mb-2 leading-snug">
                    {guide.title}
                  </h2>
                  <p className="text-xs text-neutral-600 leading-relaxed mb-4">
                    {guide.summary}
                  </p>
                  <ul className="space-y-1.5 mb-5">
                    {guide.includedAssets.map((asset, i) => (
                      <li key={i} className="flex items-start gap-2 text-[11px] text-neutral-800">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0F766E] shrink-0 mt-0.5" />
                        <span>{asset}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-neutral-200 space-y-2">
                  <button
                    type="button"
                    onClick={() => handleOrderClick(guide)}
                    className="w-full py-3 min-h-[44px] text-xs font-bold tracking-wider text-white bg-black hover:bg-[#0F766E] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>ORDER KIT (KES {guide.priceKes.toLocaleString()})</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                  <a
                    href={buildWhatsappUrl(
                      `Hello Demi Tech Solutions. I would like to ask about "${guide.title}" (${guide.code}, KES ${guide.priceKes.toLocaleString()}) before ordering.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent('product_enquiry_click', {
                        product_id: guide.id,
                        product_title: guide.title,
                        source: 'insights_field_guides',
                      })
                    }
                    className="w-full py-2.5 min-h-[40px] text-[11px] font-bold tracking-wider text-black bg-white border border-neutral-300 hover:border-[#0F766E] hover:text-[#0F766E] transition-colors flex items-center justify-center gap-1.5"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
                    <span>ASK ABOUT THIS PRODUCT</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Free Diagnostic Checklists (DIY vs Escalate) */}
        <div className="mb-16">
          <DiagnosticChecklistsSection
            compact={true}
            onNavigate={(page) => (onNavigate ? onNavigate(page) : undefined)}
            onOpenConsultation={(svc, trk, reg) => onOpenConsultation(svc, trk, reg)}
            onSelectGuideId={(guideId) => {
              const found = DIGITAL_FIELD_GUIDES.find((g) => g.id === guideId);
              if (found) handleOrderClick(found);
            }}
          />
        </div>

        {/* Free Engineering Advisories Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-3xl">
            <div className="text-xs font-mono uppercase tracking-widest text-[#0F766E] mb-3">
              Free Engineering Advisories &amp; Whitepapers
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-black tracking-tight mb-4">
              INSIGHTS &amp; KNOWLEDGE BASE
            </h2>
            <p className="text-base text-neutral-600 leading-relaxed">
              Practical engineering briefs covering solar load profiling, smart-ready wiring, business automation compliance, and electrical protection across Kenyan facilities.
            </p>
          </div>

          <div className="w-full md:w-72">
            <div className="relative">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search technical guides..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 sm:py-2 min-h-[44px] sm:min-h-0 text-base sm:text-xs border border-neutral-300 focus:border-[#0F766E] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Categories Bar */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-neutral-100 border border-neutral-200 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 text-xs font-semibold tracking-wider transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-black text-white shadow-sm'
                  : 'text-neutral-600 hover:text-black hover:bg-neutral-200/60'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        {filteredArticles.length === 0 ? (
          <div className="p-10 bg-neutral-50 border border-neutral-200 text-center text-xs text-neutral-600">
            No published engineering notes match that category or filter yet. Select &quot;All&quot; to browse all advisories.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.map((article) => (
              <article
                key={article.id}
                className="p-6 bg-neutral-50 border border-neutral-200 flex flex-col justify-between hover:border-black transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2 text-[11px] font-mono text-[#0F766E] mb-3">
                    <span>{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-neutral-500">{article.readTime}</span>
                  </div>

                  <h3 className="text-base font-bold text-black mb-3 leading-snug">
                    {article.title}
                  </h3>

                  <p className="text-xs text-neutral-600 leading-relaxed mb-6">
                    {article.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-neutral-200 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-neutral-400">
                    {article.date}
                  </span>

                  <button
                    onClick={() => setActiveArticle(article)}
                    className="text-xs font-bold text-black hover:text-[#0F766E] hover:underline underline-offset-4 flex items-center gap-1 cursor-pointer"
                  >
                    <span>READ TECHNICAL BRIEF</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        <SelfServiceGuidesSection
          onNavigate={onNavigate}
          onOpenSupport={onStartSupportTicket}
        />
      </div>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
          <div className="bg-white max-w-3xl w-full my-4 sm:my-8 border border-neutral-300 shadow-2xl p-5 sm:p-10 max-h-[85dvh] overflow-y-auto">
            <div className="flex items-start justify-between border-b border-neutral-200 pb-4 mb-6">
              <div>
                <div className="text-xs font-mono text-[#0F766E] uppercase tracking-widest mb-1">
                  {activeArticle.category} · {activeArticle.readTime} · {activeArticle.date}
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-black leading-tight">
                  {activeArticle.title}
                </h3>
                <div className="text-xs font-mono text-neutral-400 mt-1">
                  By {activeArticle.author}
                </div>
              </div>
              <button
                onClick={() => setActiveArticle(null)}
                aria-label="Close article"
                className="p-1.5 text-neutral-500 hover:text-black cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Key Takeaways */}
            <div className="p-5 bg-neutral-50 border border-neutral-200 mb-8">
              <h4 className="text-xs font-mono uppercase tracking-wider text-black font-bold mb-3">
                Key Engineering Takeaways:
              </h4>
              <div className="space-y-2">
                {activeArticle.keyTakeaways.map((takeaway, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-neutral-800">
                    <CheckCircle className="w-4 h-4 text-black shrink-0 mt-0.5" />
                    <span>{takeaway}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Full Body Prose */}
            <div className="space-y-4 text-sm text-neutral-700 leading-relaxed font-sans mb-10">
              {activeArticle.content.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* Action Bar */}
            <div className="pt-6 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4">
              <button
                onClick={() => {
                  setActiveArticle(null);
                  onOpenConsultation();
                }}
                className="px-6 py-3 text-xs font-bold tracking-wider text-white bg-black hover:bg-[#0F766E] transition-colors cursor-pointer"
              >
                BOOK REDEEMABLE SITE SURVEY
              </button>
              <button
                onClick={() => setActiveArticle(null)}
                className="px-4 py-2 text-xs font-semibold text-neutral-600 hover:text-black cursor-pointer"
              >
                Close Article
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Standalone Field Guide Checkout Modal if no parent handler */}
      {!onOrderGuide && (
        <FieldGuideCheckoutModal
          guide={localOrderGuide}
          onClose={() => setLocalOrderGuide(null)}
        />
      )}
    </section>
  );
};

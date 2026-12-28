/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  ClipboardList,
  Lock,
  MessageSquare,
  Search,
  ShieldCheck,
  Star,
  Upload,
} from 'lucide-react';
import { PageView, SupportCategory, SupportTicket } from '../types.ts';
import { COMPANY_INFO } from '../data/content.ts';
import { Breadcrumbs } from './Breadcrumbs.tsx';
import { trackEvent } from '../utils/analytics.ts';

interface SupportPortalPageProps {
  onNavigate: (page: PageView) => void;
  defaultCategory?: SupportCategory;
}

const SUPPORT_CATEGORIES: SupportCategory[] = [
  'Windows Support',
  'Network Support',
  'Email & Cloud',
  'Business Systems (POS / ERP / SQL)',
  'Security & Backup',
  'CCTV / Security Hardware',
  'Solar & Backup Power',
  'Other Technical Issue',
];

const MAX_SCREENSHOT_BYTES = 2 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = new Set(['image/png', 'image/jpeg', 'image/webp']);

type PublicTicketView = Omit<
  SupportTicket,
  'screenshotDataUrl' | 'invoiceAmountKes' | 'invoiceStatus'
> & {
  hasScreenshot?: boolean;
};

export const SupportPortalPage: React.FC<SupportPortalPageProps> = ({
  onNavigate,
  defaultCategory = 'Windows Support',
}) => {
  const [activeTab, setActiveTab] = useState<'new' | 'lookup'>('new');

  // New Ticket Form
  const [customerName, setCustomerName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [preferredContact, setPreferredContact] = useState<'WhatsApp' | 'Email' | 'Phone Call'>('WhatsApp');
  const [category, setCategory] = useState<SupportCategory>(defaultCategory);
  const [deviceInfo, setDeviceInfo] = useState('');
  const [problemDescription, setProblemDescription] = useState('');
  const [urgency, setUrgency] = useState<'Normal' | 'High' | 'Business Critical'>('Normal');
  const [escalateOnsite, setEscalateOnsite] = useState(false);
  const [remoteConsent, setRemoteConsent] = useState(false);
  const [screenshotDataUrl, setScreenshotDataUrl] = useState('');
  const [screenshotName, setScreenshotName] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [createdTicket, setCreatedTicket] = useState<{
    id: string;
    customerName: string;
    category: string;
    preferredContact: string;
  } | null>(null);

  // Lookup state
  const [lookupId, setLookupId] = useState('');
  const [lookupContact, setLookupContact] = useState('');
  const [lookupBusy, setLookupBusy] = useState(false);
  const [lookupError, setLookupError] = useState('');
  const [lookupTicket, setLookupTicket] = useState<PublicTicketView | null>(null);

  // Feedback state
  const [rating, setRating] = useState(5);
  const [feedbackComment, setFeedbackComment] = useState('');
  const [feedbackSaved, setFeedbackSaved] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormError('');
    const file = e.target.files?.[0];
    if (!file) {
      setScreenshotDataUrl('');
      setScreenshotName('');
      return;
    }
    if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
      setFormError('Screenshot must be a PNG, JPEG, or WebP image.');
      e.target.value = '';
      return;
    }
    if (file.size > MAX_SCREENSHOT_BYTES) {
      setFormError('Screenshot must be smaller than 2 MB.');
      e.target.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setScreenshotDataUrl(reader.result);
        setScreenshotName(file.name.slice(0, 100));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmitTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!customerName.trim() || !phone.trim() || !email.trim() || !problemDescription.trim()) {
      setFormError('Please fill in your name, phone, email, and problem description.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/support/tickets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: customerName.trim(),
          company: company.trim(),
          phone: phone.trim(),
          email: email.trim(),
          preferredContact,
          category,
          deviceInfo: deviceInfo.trim(),
          problemDescription: problemDescription.trim(),
          urgency,
          escalateOnsite,
          remoteConsent,
          screenshotDataUrl: screenshotDataUrl || undefined,
          screenshotName: screenshotName || undefined,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success || !data.ticketId) {
        setFormError(data.error || 'Could not submit your support ticket. Please try again.');
        setSubmitting(false);
        return;
      }
      setCreatedTicket({
        id: data.ticketId,
        customerName: customerName.trim(),
        category,
        preferredContact,
      });
      trackEvent('cta_click', { cta: 'support_ticket_created', category });
    } catch {
      setFormError('Network error while submitting ticket. Please retry or use WhatsApp.');
    }
    setSubmitting(false);
  };

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLookupError('');
    setLookupTicket(null);
    setFeedbackSaved(false);
    if (!lookupId.trim() || !lookupContact.trim()) {
      setLookupError('Enter both your ticket number and the email or phone used on the ticket.');
      return;
    }
    setLookupBusy(true);
    try {
      const res = await fetch('/api/support/lookup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ticketId: lookupId.trim().toUpperCase(),
          contact: lookupContact.trim(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success || !data.ticket) {
        setLookupError(data.error || 'No matching ticket found for those details.');
      } else {
        setLookupTicket(data.ticket);
      }
    } catch {
      setLookupError('Unable to reach the support lookup service.');
    }
    setLookupBusy(false);
  };

  const handleFeedback = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!lookupTicket) return;
    try {
      const res = await fetch('/api/support/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ticketId: lookupTicket.id,
          contact: lookupContact.trim(),
          rating,
          comment: feedbackComment.trim(),
        }),
      });
      if (res.ok) {
        setFeedbackSaved(true);
        setLookupTicket({ ...lookupTicket, feedbackRating: rating, feedbackComment: feedbackComment.trim() });
      }
    } catch {
      // ignore
    }
  };

  const waTicketUrl = createdTicket
    ? `https://wa.me/${COMPANY_INFO.phoneRaw}?text=${encodeURIComponent(
        `Hello Demi Tech Solutions, I have logged Support Ticket ${createdTicket.id} (${createdTicket.category}) for ${createdTicket.customerName}. Please confirm next steps.`
      )}`
    : COMPANY_INFO.whatsappUrl;

  return (
    <div className="bg-white text-neutral-900">
      <section className="bg-[#0A0A0A] text-white pt-10 pb-12 sm:pt-14 sm:pb-16 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            dark={true}
            onNavigate={onNavigate}
            items={[
              { label: 'Home', page: 'home' },
              { label: 'Technical Support Portal' },
            ]}
          />
          <div className="max-w-3xl">
            <div className="text-xs font-mono uppercase tracking-widest text-[#2DD4BF] mb-2">
              Automated Technical Support Portal
            </div>
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4 text-balance">
              Submit a Support Ticket or Track Progress
            </h1>
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
              Every request receives a unique <span className="font-mono text-[#2DD4BF]">DTS-TKT</span> reference number. Unattended remote access is disabled by default—no technician connects without your explicit approval.
            </p>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-16 bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Tabs */}
          <div className="flex flex-wrap gap-2 mb-8 border-b border-neutral-300 pb-4">
            <button
              type="button"
              onClick={() => setActiveTab('new')}
              className={`px-5 py-3 min-h-[44px] text-xs font-bold tracking-wider flex items-center gap-2 cursor-pointer transition-colors ${
                activeTab === 'new'
                  ? 'bg-black text-white'
                  : 'bg-white text-neutral-700 border border-neutral-300 hover:border-black'
              }`}
            >
              <ClipboardList className="w-4 h-4 shrink-0" />
              <span>NEW SUPPORT REQUEST</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('lookup')}
              className={`px-5 py-3 min-h-[44px] text-xs font-bold tracking-wider flex items-center gap-2 cursor-pointer transition-colors ${
                activeTab === 'lookup'
                  ? 'bg-black text-white'
                  : 'bg-white text-neutral-700 border border-neutral-300 hover:border-black'
              }`}
            >
              <Search className="w-4 h-4 shrink-0" />
              <span>TRACK EXISTING TICKET</span>
            </button>
          </div>

          {activeTab === 'new' && (
            <div className="bg-white border border-neutral-200 p-5 sm:p-8">
              {createdTicket ? (
                <div className="space-y-6 text-center py-6">
                  <CheckCircle2 className="w-12 h-12 text-[#0F766E] mx-auto" />
                  <div>
                    <div className="text-xs font-mono uppercase tracking-widest text-[#0F766E] mb-1">
                      Ticket Logged Successfully
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-mono font-extrabold text-black tracking-wider">
                      {createdTicket.id}
                    </h2>
                    <p className="text-xs sm:text-sm text-neutral-600 max-w-lg mx-auto mt-2">
                      Save this reference number. You can check status, technician assignment, and session logs anytime under <strong>Track Existing Ticket</strong> using your email or phone.
                    </p>
                  </div>

                  <div className="max-w-md mx-auto bg-neutral-50 border border-neutral-200 p-4 text-left text-xs font-mono space-y-1.5">
                    <div className="flex justify-between gap-2">
                      <span className="text-neutral-500">CATEGORY:</span>
                      <span className="font-bold text-black">{createdTicket.category}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-neutral-500">PREFERRED CONTACT:</span>
                      <span className="font-bold text-black">{createdTicket.preferredContact}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-neutral-500">UNATTENDED ACCESS:</span>
                      <span className="font-bold text-[#0F766E]">Disabled (Approval Required)</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row justify-center gap-3">
                    <a
                      href={waTicketUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3.5 min-h-[46px] bg-[#0F766E] hover:bg-[#115E59] text-white text-xs font-extrabold tracking-wider flex items-center justify-center gap-2"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>CONFIRM ON WHATSAPP</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setLookupId(createdTicket.id);
                        setLookupContact(email || phone);
                        setCreatedTicket(null);
                        setActiveTab('lookup');
                      }}
                      className="px-6 py-3.5 min-h-[46px] border border-black text-black hover:bg-black hover:text-white text-xs font-bold tracking-wider cursor-pointer"
                    >
                      Track This Ticket
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmitTicket} className="space-y-5">
                  <div className="p-4 bg-neutral-50 border border-neutral-300 flex items-start gap-2.5 text-xs text-neutral-700">
                    <Lock className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-black">Security Reminder:</strong> Never enter passwords, PINs, M-Pesa codes, or remote-access codes in this form. Technician session approval happens live only after verification.
                    </span>
                  </div>

                  {formError && (
                    <div className="p-3.5 bg-red-50 border border-red-300 text-xs font-semibold text-red-900 flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{formError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-black mb-1">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="e.g. Jane Otieno"
                        className="w-full px-3.5 py-2.5 min-h-[44px] border border-neutral-300 text-sm focus:border-[#0F766E] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-black mb-1">Company / Organisation</label>
                      <input
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Optional"
                        className="w-full px-3.5 py-2.5 min-h-[44px] border border-neutral-300 text-sm focus:border-[#0F766E] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-black mb-1">Phone / WhatsApp *</label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+254 7XX XXX XXX"
                        className="w-full px-3.5 py-2.5 min-h-[44px] border border-neutral-300 text-sm focus:border-[#0F766E] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-black mb-1">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.co.ke"
                        className="w-full px-3.5 py-2.5 min-h-[44px] border border-neutral-300 text-sm focus:border-[#0F766E] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-black mb-1">Problem Category *</label>
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value as SupportCategory)}
                        className="w-full px-3 py-2.5 min-h-[44px] border border-neutral-300 text-xs sm:text-sm bg-white focus:border-[#0F766E] focus:outline-none"
                      >
                        {SUPPORT_CATEGORIES.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-black mb-1">Preferred Contact</label>
                      <select
                        value={preferredContact}
                        onChange={(e) => setPreferredContact(e.target.value as 'WhatsApp' | 'Email' | 'Phone Call')}
                        className="w-full px-3 py-2.5 min-h-[44px] border border-neutral-300 text-xs sm:text-sm bg-white focus:border-[#0F766E] focus:outline-none"
                      >
                        <option value="WhatsApp">WhatsApp</option>
                        <option value="Email">Email</option>
                        <option value="Phone Call">Phone Call</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-black mb-1">Urgency</label>
                      <select
                        value={urgency}
                        onChange={(e) => setUrgency(e.target.value as 'Normal' | 'High' | 'Business Critical')}
                        className="w-full px-3 py-2.5 min-h-[44px] border border-neutral-300 text-xs sm:text-sm bg-white focus:border-[#0F766E] focus:outline-none"
                      >
                        <option value="Normal">Normal</option>
                        <option value="High">High</option>
                        <option value="Business Critical">Business Critical (Outage)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-black mb-1">
                      Device &amp; System Information
                    </label>
                    <input
                      type="text"
                      value={deviceInfo}
                      onChange={(e) => setDeviceInfo(e.target.value)}
                      placeholder="e.g. Windows 11 laptop (Dell), MikroTik router, SambaPOS v5, Hikvision 8-ch DVR"
                      className="w-full px-3.5 py-2.5 min-h-[44px] border border-neutral-300 text-sm focus:border-[#0F766E] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-black mb-1">
                      Problem Description *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={problemDescription}
                      onChange={(e) => setProblemDescription(e.target.value)}
                      placeholder="Describe symptoms, when the issue started, and any exact error message shown. Do not include passwords."
                      className="w-full px-3.5 py-2.5 border border-neutral-300 text-sm focus:border-[#0F766E] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-black mb-1">
                      Optional Screenshot (PNG, JPEG, WebP · max 2 MB)
                    </label>
                    <label className="flex items-center gap-2.5 px-4 py-3 min-h-[44px] border border-dashed border-neutral-400 bg-neutral-50 hover:border-black cursor-pointer text-xs text-neutral-700">
                      <Upload className="w-4 h-4 text-[#0F766E] shrink-0" />
                      <span>{screenshotName || 'Choose screenshot showing the error message (no passwords visible)'}</span>
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        onChange={handleFileChange}
                        className="sr-only"
                      />
                    </label>
                  </div>

                  <div className="space-y-3 pt-2 border-t border-neutral-200 text-xs">
                    <label className="flex items-start gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={escalateOnsite}
                        onChange={(e) => setEscalateOnsite(e.target.checked)}
                        className="mt-0.5 accent-[#0F766E]"
                      />
                      <span className="text-neutral-700">
                        This may be a hardware or physical cabling fault — please advise on <strong className="text-black">onsite technical support</strong> if needed.
                      </span>
                    </label>

                    <label className="flex items-start gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={remoteConsent}
                        onChange={(e) => setRemoteConsent(e.target.checked)}
                        className="mt-0.5 accent-[#0F766E]"
                      />
                      <span className="text-neutral-700">
                        I understand remote support only starts with my live, explicit approval for this ticket and unattended access remains disabled by default. I have read the{' '}
                        <button
                          type="button"
                          onClick={() => onNavigate('remote-support-policy')}
                          className="text-[#0F766E] underline font-semibold cursor-pointer"
                        >
                          Remote Support Policy
                        </button>{' '}
                        and{' '}
                        <button
                          type="button"
                          onClick={() => onNavigate('privacy-policy')}
                          className="text-[#0F766E] underline font-semibold cursor-pointer"
                        >
                          Privacy Policy
                        </button>
                        .
                      </span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 min-h-[48px] bg-black hover:bg-[#0F766E] disabled:opacity-60 text-white text-xs font-extrabold tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>{submitting ? 'SUBMITTING TICKET...' : 'SUBMIT SUPPORT REQUEST'}</span>
                  </button>
                </form>
              )}
            </div>
          )}

          {activeTab === 'lookup' && (
            <div className="bg-white border border-neutral-200 p-5 sm:p-8 space-y-6">
              <form onSubmit={handleLookup} className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
                <div>
                  <label className="block text-xs font-bold text-black mb-1">Ticket Number *</label>
                  <input
                    type="text"
                    required
                    value={lookupId}
                    onChange={(e) => setLookupId(e.target.value)}
                    placeholder="DTS-TKT-123456"
                    className="w-full px-3.5 py-2.5 min-h-[44px] border border-neutral-300 text-sm font-mono uppercase focus:border-[#0F766E] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-black mb-1">Email or Phone Used *</label>
                  <input
                    type="text"
                    required
                    value={lookupContact}
                    onChange={(e) => setLookupContact(e.target.value)}
                    placeholder="Verification contact"
                    className="w-full px-3.5 py-2.5 min-h-[44px] border border-neutral-300 text-sm focus:border-[#0F766E] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={lookupBusy}
                  className="py-3 px-5 min-h-[44px] bg-black hover:bg-[#0F766E] text-white text-xs font-bold tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Search className="w-4 h-4" />
                  <span>{lookupBusy ? 'CHECKING...' : 'LOOKUP TICKET'}</span>
                </button>
              </form>

              {lookupError && (
                <div className="p-3.5 bg-neutral-100 border border-neutral-400 text-xs font-semibold text-neutral-800">
                  {lookupError}
                </div>
              )}

              {lookupTicket && (
                <div className="border-t border-neutral-200 pt-6 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="text-[11px] font-mono text-neutral-500">TICKET REFERENCE</div>
                      <div className="text-xl font-mono font-extrabold text-black">{lookupTicket.id}</div>
                    </div>
                    <div className="px-3.5 py-1.5 bg-[#0F766E] text-white text-xs font-bold font-mono">
                      {lookupTicket.status}
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs bg-neutral-50 border border-neutral-200 p-4">
                    <div>
                      <dt className="text-neutral-500 font-mono uppercase">Category</dt>
                      <dd className="font-bold text-black mt-0.5">{lookupTicket.category}</dd>
                    </div>
                    <div>
                      <dt className="text-neutral-500 font-mono uppercase">Assigned Technician</dt>
                      <dd className="font-bold text-black mt-0.5">
                        {lookupTicket.assignedTechnician || 'Pending assignment'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-neutral-500 font-mono uppercase">Remote Consent</dt>
                      <dd className="font-bold text-black mt-0.5">
                        {lookupTicket.remoteConsent ? 'Approval acknowledged' : 'Not requested'} · Unattended off
                      </dd>
                    </div>
                    <div>
                      <dt className="text-neutral-500 font-mono uppercase">Last Updated</dt>
                      <dd className="font-mono text-black mt-0.5">
                        {new Date(lookupTicket.updatedAt).toLocaleString()}
                      </dd>
                    </div>
                  </dl>

                  {lookupTicket.diagnosis && (
                    <div className="p-4 border border-neutral-200 text-xs">
                      <div className="font-mono uppercase text-[#0F766E] font-bold mb-1">Diagnosis</div>
                      <p className="text-neutral-700 leading-relaxed">{lookupTicket.diagnosis}</p>
                    </div>
                  )}

                  {lookupTicket.workPerformed && (
                    <div className="p-4 border border-neutral-200 text-xs">
                      <div className="font-mono uppercase text-[#0F766E] font-bold mb-1">Work Performed</div>
                      <p className="text-neutral-700 leading-relaxed">{lookupTicket.workPerformed}</p>
                    </div>
                  )}

                  {lookupTicket.sessionLogs && lookupTicket.sessionLogs.length > 0 && (
                    <div className="space-y-2">
                      <div className="text-xs font-mono uppercase font-bold text-black">
                        Authorised Remote Session Logs
                      </div>
                      {lookupTicket.sessionLogs.map((log) => (
                        <div key={log.id} className="p-3 bg-neutral-50 border border-neutral-200 text-xs space-y-1">
                          <div className="flex flex-wrap justify-between gap-2 font-mono text-[11px] text-neutral-600">
                            <span>Technician: {log.technicianName} ({log.technicianId})</span>
                            <span>{new Date(log.startedAt).toLocaleString()}</span>
                          </div>
                          <div><strong>Scope:</strong> {log.scope}</div>
                          <div><strong>Summary:</strong> {log.workSummary}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  {(lookupTicket.status === 'Resolved' || lookupTicket.status === 'Closed') && (
                    <div className="p-5 bg-neutral-50 border border-neutral-300 space-y-3">
                      <div className="text-xs font-bold text-black">Customer Satisfaction Feedback</div>
                      {feedbackSaved || lookupTicket.feedbackRating ? (
                        <div className="text-xs text-[#0F766E] font-semibold">
                          Thank you — feedback recorded ({lookupTicket.feedbackRating || rating}/5).
                        </div>
                      ) : (
                        <form onSubmit={handleFeedback} className="space-y-3">
                          <div className="flex items-center gap-2">
                            {[1, 2, 3, 4, 5].map((n) => (
                              <button
                                key={n}
                                type="button"
                                onClick={() => setRating(n)}
                                className={`p-2 border cursor-pointer ${
                                  n <= rating ? 'border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]' : 'border-neutral-300 text-neutral-400'
                                }`}
                                aria-label={`Rate ${n} out of 5`}
                              >
                                <Star className="w-4 h-4 fill-current" />
                              </button>
                            ))}
                          </div>
                          <textarea
                            rows={2}
                            value={feedbackComment}
                            onChange={(e) => setFeedbackComment(e.target.value)}
                            placeholder="Optional comment on response quality and clarity"
                            className="w-full px-3 py-2 border border-neutral-300 text-xs bg-white focus:border-[#0F766E] focus:outline-none"
                          />
                          <button
                            type="submit"
                            className="px-5 py-2.5 bg-black hover:bg-[#0F766E] text-white text-xs font-bold cursor-pointer inline-flex items-center gap-1.5"
                          >
                            <span>Submit Feedback</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        </form>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

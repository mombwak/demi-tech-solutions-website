/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  ConsultationBooking,
  TechnicianApplication,
  InvestorEnquiry,
  EngineeringProposalRequest,
  CustomerEnquiry,
  ProjectItem,
} from '../types.ts';
import { COMPANY_INFO, SHOWCASE_PROJECTS } from '../data/content.ts';

const CONSULTATIONS_KEY = 'demitech_consultations_v1';
const APPLICATIONS_KEY = 'demitech_applications_v1';
const INVESTORS_KEY = 'demitech_investors_v1';
const PROPOSALS_KEY = 'demitech_proposals_v1';
const ENQUIRIES_KEY = 'demitech_customer_enquiries_v1';
const PORTFOLIO_KEY = 'demitech_portfolio_items_v1';
const SETTINGS_KEY = 'demitech_admin_settings_v2';

export interface AdminSettings {
  consultationFeeRemote: number;
  consultationFeeLocal: number;
  consultationFeeRegional: number;
  mpesaTill: string;
}

const DEFAULT_SETTINGS: AdminSettings = {
  consultationFeeRemote: COMPANY_INFO.consultationFeeRemote,
  consultationFeeLocal: COMPANY_INFO.consultationFeeLocal,
  consultationFeeRegional: COMPANY_INFO.consultationFeeRegional,
  mpesaTill: COMPANY_INFO.mpesaTillNumber,
};

export function getStoredConsultations(): ConsultationBooking[] {
  try {
    const raw = localStorage.getItem(CONSULTATIONS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveConsultation(booking: ConsultationBooking): void {
  try {
    const current = getStoredConsultations();
    const updated = [booking, ...current];
    localStorage.setItem(CONSULTATIONS_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error('Failed to save consultation', err);
  }
}

export function updateConsultationStatus(id: string, status: ConsultationBooking['status']): void {
  try {
    const current = getStoredConsultations();
    const updated = current.map((c) => (c.id === id ? { ...c, status } : c));
    localStorage.setItem(CONSULTATIONS_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error('Failed to update consultation status', err);
  }
}

export function getStoredApplications(): TechnicianApplication[] {
  try {
    const raw = localStorage.getItem(APPLICATIONS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveTechnicianApplication(application: TechnicianApplication): void {
  try {
    const current = getStoredApplications();
    const updated = [application, ...current];
    localStorage.setItem(APPLICATIONS_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error('Failed to save technician application', err);
  }
}

export function updateApplicationStatus(id: string, status: TechnicianApplication['status']): void {
  try {
    const current = getStoredApplications();
    const updated = current.map((a) => (a.id === id ? { ...a, status } : a));
    localStorage.setItem(APPLICATIONS_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error('Failed to update application status', err);
  }
}

export function getAdminSettings(): AdminSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(DEFAULT_SETTINGS));
      return DEFAULT_SETTINGS;
    }
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveAdminSettings(settings: AdminSettings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (err) {
    console.error('Failed to save admin settings', err);
  }
}

export function getStoredInvestorEnquiries(): InvestorEnquiry[] {
  try {
    const raw = localStorage.getItem(INVESTORS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveInvestorEnquiry(enquiry: InvestorEnquiry): void {
  try {
    const current = getStoredInvestorEnquiries();
    const updated = [enquiry, ...current];
    localStorage.setItem(INVESTORS_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error('Failed to save investor enquiry', err);
  }
}

export function getStoredProposalRequests(): EngineeringProposalRequest[] {
  try {
    const raw = localStorage.getItem(PROPOSALS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveProposalRequest(proposal: EngineeringProposalRequest): void {
  try {
    const current = getStoredProposalRequests();
    const updated = [proposal, ...current];
    localStorage.setItem(PROPOSALS_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error('Failed to save proposal request', err);
  }
}

export function getStoredCustomerEnquiries(): CustomerEnquiry[] {
  try {
    const raw = localStorage.getItem(ENQUIRIES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveCustomerEnquiry(enquiry: CustomerEnquiry): void {
  try {
    const current = getStoredCustomerEnquiries();
    const updated = [enquiry, ...current];
    localStorage.setItem(ENQUIRIES_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error('Failed to save customer enquiry', err);
  }
}

export function getStoredPortfolioItems(): ProjectItem[] {
  try {
    const raw = localStorage.getItem(PORTFOLIO_KEY);
    if (!raw) return SHOWCASE_PROJECTS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : SHOWCASE_PROJECTS;
  } catch {
    return SHOWCASE_PROJECTS;
  }
}

export function savePortfolioItems(items: ProjectItem[]): void {
  try {
    localStorage.setItem(PORTFOLIO_KEY, JSON.stringify(items));
  } catch (err) {
    console.error('Failed to save portfolio items', err);
  }
}

// ---------------------------------------------------------------------------
// Additive Dual-Track CMS, Case Studies, Knowledge, SEO Settings & Pipeline
// ---------------------------------------------------------------------------

import {
  CaseStudyProofBlock,
  FieldGuideOrder,
  ManagedKnowledgeItem,
  OutcomeServiceCard,
  SeoSiteSettings,
  UnifiedPipelineLead,
} from '../types.ts';
import {
  buildInitialManagedKnowledgeItems,
  DEFAULT_SEO_SITE_SETTINGS,
  INITIAL_CASE_STUDY_BLOCKS,
  INITIAL_OUTCOME_SERVICE_CARDS,
} from '../data/dualTrackContent.ts';

const SERVICES_CMS_KEY = 'demitech_services_cms_v1';
const CASE_STUDIES_KEY = 'demitech_case_studies_v1';
const KNOWLEDGE_CMS_KEY = 'demitech_knowledge_cms_v1';
const SEO_SETTINGS_KEY = 'demitech_seo_settings_v1';
const GUIDE_ORDERS_KEY = 'demitech_guide_orders_v1';

export function getStoredServices(): OutcomeServiceCard[] {
  try {
    const raw = localStorage.getItem(SERVICES_CMS_KEY);
    if (!raw) return INITIAL_OUTCOME_SERVICE_CARDS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_OUTCOME_SERVICE_CARDS;
  } catch {
    return INITIAL_OUTCOME_SERVICE_CARDS;
  }
}

export function saveStoredServices(services: OutcomeServiceCard[]): void {
  try {
    localStorage.setItem(SERVICES_CMS_KEY, JSON.stringify(services));
  } catch (err) {
    console.error('Failed to save services', err);
  }
}

export function getStoredCaseStudies(): CaseStudyProofBlock[] {
  try {
    const raw = localStorage.getItem(CASE_STUDIES_KEY);
    if (!raw) return INITIAL_CASE_STUDY_BLOCKS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_CASE_STUDY_BLOCKS;
  } catch {
    return INITIAL_CASE_STUDY_BLOCKS;
  }
}

export function saveStoredCaseStudies(blocks: CaseStudyProofBlock[]): void {
  try {
    localStorage.setItem(CASE_STUDIES_KEY, JSON.stringify(blocks));
  } catch (err) {
    console.error('Failed to save case studies', err);
  }
}

export function getStoredKnowledgeItems(): ManagedKnowledgeItem[] {
  try {
    const raw = localStorage.getItem(KNOWLEDGE_CMS_KEY);
    if (!raw) return buildInitialManagedKnowledgeItems();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : buildInitialManagedKnowledgeItems();
  } catch {
    return buildInitialManagedKnowledgeItems();
  }
}

export function saveStoredKnowledgeItems(items: ManagedKnowledgeItem[]): void {
  try {
    localStorage.setItem(KNOWLEDGE_CMS_KEY, JSON.stringify(items));
  } catch (err) {
    console.error('Failed to save knowledge items', err);
  }
}

export function getStoredSeoSettings(): SeoSiteSettings {
  try {
    const raw = localStorage.getItem(SEO_SETTINGS_KEY);
    if (!raw) return DEFAULT_SEO_SITE_SETTINGS;
    return { ...DEFAULT_SEO_SITE_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SEO_SITE_SETTINGS;
  }
}

export function saveStoredSeoSettings(settings: SeoSiteSettings): void {
  try {
    localStorage.setItem(SEO_SETTINGS_KEY, JSON.stringify(settings));
    // Keep legacy fee settings synchronized
    saveAdminSettings({
      consultationFeeRemote: settings.consultationFeeRemote,
      consultationFeeLocal: settings.consultationFeeLocal,
      consultationFeeRegional: settings.consultationFeeRegional,
      mpesaTill: settings.mpesaTill,
    });
  } catch (err) {
    console.error('Failed to save SEO settings', err);
  }
}

export function getStoredGuideOrders(): FieldGuideOrder[] {
  try {
    const raw = localStorage.getItem(GUIDE_ORDERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveGuideOrder(order: FieldGuideOrder): void {
  try {
    const current = getStoredGuideOrders();
    const updated = [order, ...current.filter((o) => o.id !== order.id)];
    localStorage.setItem(GUIDE_ORDERS_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error('Failed to save guide order', err);
  }
}

export function saveStoredGuideOrders(orders: FieldGuideOrder[]): void {
  try {
    localStorage.setItem(GUIDE_ORDERS_KEY, JSON.stringify(orders));
  } catch (err) {
    console.error('Failed to save guide orders', err);
  }
}

export function updateEnquiryPipeline(id: string, patch: Partial<CustomerEnquiry>): void {
  try {
    const current = getStoredCustomerEnquiries();
    const updated = current.map((e) =>
      e.id === id ? { ...e, ...patch, updatedAt: new Date().toISOString() } : e
    );
    localStorage.setItem(ENQUIRIES_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error('Failed to update enquiry pipeline', err);
  }
}

export function updateConsultationPipeline(id: string, patch: Partial<ConsultationBooking>): void {
  try {
    const current = getStoredConsultations();
    const updated = current.map((c) =>
      c.id === id ? { ...c, ...patch, updatedAt: new Date().toISOString() } : c
    );
    localStorage.setItem(CONSULTATIONS_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error('Failed to update consultation pipeline', err);
  }
}

export function inferTrackFromText(text: string): 'Rescue Existing' | 'New Deploy' {
  const lower = (text || '').toLowerCase();
  const rescueKeywords = [
    'fix',
    'repair',
    'broken',
    'orphan',
    'recover',
    'slow',
    'corrupt',
    'audit',
    'rescue',
    'stabiliz',
    'troubleshoot',
    'unstable',
    'reconcil',
    'replace',
    'existing',
    'down',
  ];
  return rescueKeywords.some((kw) => lower.includes(kw)) ? 'Rescue Existing' : 'New Deploy';
}

export function buildUnifiedPipelineLeads(
  enquiries: CustomerEnquiry[],
  consultations: ConsultationBooking[]
): UnifiedPipelineLead[] {
  const mappedConsultations: UnifiedPipelineLead[] = consultations.map((c) => {
    const isPaid = Boolean(c.mpesaCode && c.mpesaCode.trim().length >= 6);
    const region =
      c.region ||
      (c.location?.toLowerCase().includes('remote') || c.location?.toLowerCase().includes('global')
        ? 'Global Remote'
        : 'Kenya On-Site');
    return {
      id: c.id,
      kind: 'consultation',
      name: c.fullName,
      organization: c.organization || 'Individual / Direct',
      phone: c.phoneNumber,
      email: c.email || '',
      location: c.location || (region === 'Global Remote' ? 'Remote (Global)' : 'Kisumu'),
      summary: c.projectDescription || '',
      serviceLabel: c.solutionType || 'Technical Consultation',
      track: c.track || inferTrackFromText(`${c.solutionType} ${c.projectDescription}`),
      region,
      paymentStatus: c.paymentStatus || (isPaid ? 'Paid Consultation' : 'Unpaid'),
      stage:
        c.stage ||
        (c.status === 'Completed' ? 'Completed' : isPaid ? 'Discovery Paid' : 'New'),
      feeKes: Number(c.consultationFee) || 0,
      mpesaRef: c.mpesaCode || '',
      internalNotes: c.internalNotes || '',
      followUpSummary: c.followUpSummary || '',
      createdAt: c.createdAt,
      updatedAt: c.updatedAt || c.createdAt,
    };
  });

  const mappedEnquiries: UnifiedPipelineLead[] = enquiries.map((e) => {
    const region =
      e.region ||
      (e.county?.toLowerCase().includes('remote') || e.county?.toLowerCase().includes('global')
        ? 'Global Remote'
        : 'Kenya On-Site');
    const services = Array.isArray(e.servicesRequired) ? e.servicesRequired.join(', ') : '';
    const isPaid = Boolean(e.mpesaRef && e.mpesaRef.trim().length >= 6);
    return {
      id: e.id,
      kind: 'enquiry',
      name: e.name,
      organization: e.company || e.projectType || 'Direct Enquiry',
      phone: e.phone,
      email: e.email || '',
      location: e.projectLocation || e.county || 'Kisumu',
      summary: e.message || '',
      serviceLabel: services || e.enquiryTypes?.[0] || 'Project Enquiry',
      track: e.track || inferTrackFromText(`${services} ${e.message}`),
      region,
      paymentStatus: e.paymentStatus || (isPaid ? 'Paid Consultation' : 'Unpaid'),
      stage: e.stage || (e.status === 'Closed' ? 'Completed' : 'New'),
      feeKes: 0,
      mpesaRef: e.mpesaRef || '',
      internalNotes: e.internalNotes || '',
      followUpSummary: e.followUpSummary || '',
      createdAt: e.submittedAt || (e as unknown as { createdAt?: string }).createdAt || new Date().toISOString(),
      updatedAt: e.updatedAt || e.submittedAt || new Date().toISOString(),
    };
  });

  return [...mappedConsultations, ...mappedEnquiries].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function buildClientFollowUpSummary(lead: UnifiedPipelineLead): string {
  const scopeLabel =
    lead.region === 'Global Remote'
      ? 'Global Remote Engineering Delivery'
      : `On-Site Kenya Delivery (${lead.location})`;
  const paymentNote =
    lead.paymentStatus === 'Paid Consultation'
      ? `Paid Discovery confirmed (Ref: ${lead.mpesaRef || 'Verified'}) — 100% credited toward implementation.`
      : lead.paymentStatus === 'Redeemed'
      ? 'Discovery fee redeemed toward active implementation scope.'
      : 'Next step: book a Paid Technical Diagnostic (fee credited 100% toward implementation) to receive a written architecture memo, itemised BOM, and risk register.';

  return [
    `Hello ${lead.name},`,
    ``,
    `Thank you for reaching out to Demi Tech Solutions regarding ${lead.serviceLabel} (${lead.track} Track — ${scopeLabel}).`,
    ``,
    `Summary recorded: ${lead.summary.slice(0, 220)}${lead.summary.length > 220 ? '...' : ''}`,
    `Current stage: ${lead.stage}`,
    paymentNote,
    ``,
    `Reply here on WhatsApp or email info@demitechsolutions.com to confirm a convenient slot for your technical scoping call.`,
    `— Engineering Desk, Demi Tech Solutions`,
  ].join('\n');
}


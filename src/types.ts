/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PageView =
  | 'home'
  | 'about'
  | 'solutions'
  | 'solution-rescue'
  | 'solution-new-deploy'
  | 'maintenance'
  | 'service-solar'
  | 'service-smart-homes'
  | 'service-security'
  | 'cctv-prices'
  | 'calculators'
  | 'service-remote-it'
  | 'support'
  | 'contractors'
  | 'partnerships'
  | 'privacy-policy'
  | 'cookie-policy'
  | 'terms-of-service'
  | 'remote-support-policy'
  | 'data-processing-policy'
  | 'service-networking'
  | 'service-business-systems'
  | 'service-electrical'
  | 'service-sourcing'
  | 'service-erpnext'
  | 'service-sql-bi'
  | 'service-erpnext-etims'
  | 'service-metabase-pos-bi'
  | 'service-cctv-stabilization'
  | 'service-solar-resilience'
  | 'global-remote'
  | 'projects'
  | 'insights'
  | 'investors'
  | 'proposals'
  | 'technician-network'
  | 'contact'
  | 'admin';

export type DeliveryScope = 'On-Site (Kenya)' | 'Remote (Global)' | 'Hybrid (Kenya & Remote)';
export type EngagementTrack = 'Rescue Existing' | 'New Deploy';
export type ClientRegion = 'Kenya On-Site' | 'Global Remote';
export type PaymentStatus = 'Unpaid' | 'Paid Consultation' | 'Redeemed';
export type PipelineStage = 'New' | 'Discovery Paid' | 'Quoted' | 'In Progress' | 'Completed';

export type EngineeringDivisionSlug =
  | 'service-solar'
  | 'service-smart-homes'
  | 'service-security'
  | 'service-networking'
  | 'service-business-systems'
  | 'service-electrical'
  | 'service-sourcing'
  | 'service-erpnext'
  | 'service-sql-bi';

export interface CustomerEnquiry {
  id: string;
  name: string;
  company?: string;
  email?: string;
  phone: string;
  county: string;
  projectType?: 'Residential' | 'Commercial' | 'Hospitality' | 'Institutional' | 'Industrial' | 'Other';
  servicesRequired?: string[];
  enquiryTypes?: string[];
  procurementMeta?: {
    category: string;
    quantity?: string;
    intendedApplication?: string;
    unsureGuidance?: boolean;
    attachmentNote?: string;
  };
  estimatedBudget?: string;
  projectLocation?: string;
  projectTimeline?: string;
  message: string;
  sourcePage?: string;
  submittedAt: string;
  status: 'New' | 'Contacted' | 'Closed';
  // Additive pipeline fields
  track?: EngagementTrack;
  region?: ClientRegion;
  paymentStatus?: PaymentStatus;
  stage?: PipelineStage;
  mpesaRef?: string;
  internalNotes?: string;
  followUpSummary?: string;
  updatedAt?: string;
}

export interface InvestorEnquiry {
  id: string;
  submittedAt: string;
  organisation: string;
  contactPerson: string;
  country: string;
  email: string;
  phone?: string;
  website?: string;
  partnershipCategory:
    | 'Technology Manufacturer'
    | 'Equipment Distributor'
    | 'Software Vendor'
    | 'Infrastructure Investor'
    | 'Institutional Partner'
    | 'Other';
  areasOfInterest: string[];
  message: string;
  status: 'New' | 'Under Review' | 'Meeting Scheduled';
}

export interface EngineeringProposalRequest {
  id: string;
  submittedAt: string;
  organisation: string;
  contactPerson: string;
  phone: string;
  email: string;
  location: string;
  division:
    | 'Intelligent Solar & Energy Management'
    | 'Smart Homes & Building Automation'
    | 'Advanced Security & Surveillance'
    | 'Enterprise Networks & Digital Infrastructure'
    | 'Business Systems & Automation'
    | 'ERPNext Configuration, Deployment & Support'
    | 'SQL Database Integration & Metabase Business Intelligence'
    | 'Electrical & Property Technology'
    | 'Technology Sourcing & Procurement'
    | 'Multi-Division Integrated Infrastructure';
  estimatedScope: string;
  expectedTimeline: string;
  budgetRange?: string;
  projectDescription: string;
  status: 'Pending Review' | 'Technical Survey Slated' | 'Proposal Drafted';
}

export interface DivisionCapabilityCategory {
  title: string;
  subtitle?: string;
  summary: string;
  items: string[];
  tagNote?: string;
}

export interface DivisionPackageTier {
  tierCode: 'BASIC' | 'BUSINESS' | 'ENTERPRISE';
  name: string;
  startingPrice: string;
  idealFor: string;
  summary: string;
  deliverables: string[];
  featured?: boolean;
  deliveryNote?: string;
}

export interface EngineeringDivisionDetail {
  id: string;
  page: EngineeringDivisionSlug;
  number: string;
  shortTitle: string;
  title: string;
  headline: string;
  subheadline: string;
  summary: string;
  startingFrom?: string;
  deliveryScope?: DeliveryScope;
  image: string;
  imageMobile: string;
  imageWebp: string;
  imageAlt: string;
  scopeNote?: string;
  benefits: { title: string; description: string }[];
  packages?: DivisionPackageTier[];
  categories: DivisionCapabilityCategory[];
  technicalConsiderations?: {
    title: string;
    summary: string;
    points: { heading: string; detail: string }[];
  };
  applications: string[];
  relatedSolutions: { title: string; summary: string; page?: PageView }[];
  faqItems: { question: string; answer: string }[];
  ctaLabel: string;
  preselectedService: string;
}

export interface IntegratedSolutionPackage {
  id: string;
  code: string;
  title: string;
  audience: string;
  headline: string;
  description: string;
  deliveryScope?: DeliveryScope;
  includedCapabilities: {
    divisionTitle: string;
    divisionPage: EngineeringDivisionSlug;
    scope: string;
  }[];
  configurableNote: string;
  ctaLabel: string;
  image: string;
  imageAlt: string;
  recommendedServices: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category:
    | 'Solar & Energy Management'
    | 'Smart Homes & Automation'
    | 'Security & Surveillance'
    | 'Enterprise Networks'
    | 'Business Systems & Automation'
    | 'Electrical & Property Tech';
  recordType: 'Demonstration Architecture' | 'Verified Completed Project';
  location: string;
  clientType: string;
  challenge: string;
  solution: string;
  specifications: string[];
  equipmentUsed?: string[];
  outcome: string;
  image: string;
  year: string;
}

export interface InsightArticle {
  id: string;
  title: string;
  category:
    | 'Solar & Energy'
    | 'Smart Buildings'
    | 'Security Technology'
    | 'Enterprise Networks'
    | 'Business Automation'
    | 'Electrical Engineering';
  readTime: string;
  date: string;
  summary: string;
  author: string;
  content: string[];
  keyTakeaways: string[];
  slug?: string;
  datePublished?: string;
  dateModified?: string;
  directAnswer?: string;
  metaTitle?: string;
  metaDescription?: string;
  faqs?: { question: string; answer: string }[];
}

export interface ConsultationBooking {
  id: string;
  createdAt: string;
  fullName: string;
  organization: string;
  phoneNumber: string;
  email: string;
  location: string;
  solutionType: string;
  projectDescription: string;
  consultationMethod: 'Remote Consultation' | 'On-site Consultation (Kisumu & Western Kenya)';
  consultationFee: number;
  mpesaCode?: string;
  status: 'Pending Review' | 'Confirmed' | 'Completed';
  // Additive pipeline fields
  track?: EngagementTrack;
  region?: ClientRegion;
  paymentStatus?: PaymentStatus;
  stage?: PipelineStage;
  internalNotes?: string;
  followUpSummary?: string;
  updatedAt?: string;
}

export interface TechnicianApplication {
  id: string;
  submittedAt: string;
  fullName: string;
  phoneNumber: string;
  email: string;
  county: string;
  town: string;
  specialisations: string[];
  yearsExperience: string;
  toolsOwned: string[];
  brandsFamiliar: string[];
  previousExperience: string;
  availability: 'Immediate' | 'Within 1 Week' | 'Weekends / Flexible' | 'Project Basis';
  fileNameCV?: string;
  certifications?: string;
  status: 'Received' | 'Under Verification' | 'Shortlisted' | 'Onboarded';
}

export interface DigitalFieldGuide {
  id: string;
  code: string;
  category:
    | 'Solar & Energy'
    | 'POS & ERPNext'
    | 'CCTV & Security'
    | 'Networking & MikroTik'
    | 'SQL & Metabase BI';
  format: string;
  title: string;
  summary: string;
  priceKes: number;
  audience: string;
  includedAssets: string[];
  isPublished?: boolean;
  datePublished?: string;
  dateModified?: string;
}

export interface FieldGuideOrder {
  id: string;
  guideId: string;
  guideTitle: string;
  guideCode: string;
  priceKes: number;
  buyerName: string;
  deliveryContact: string;
  mpesaRef: string;
  paymentStatus: 'Pending' | 'Paid' | 'Fulfilled';
  createdAt: string;
}

export interface MaintenanceTier {
  id: string;
  code: string;
  name: string;
  positioning: string;
  startingMonthlyPrice: string;
  responseWindow: string;
  description: string;
  deliverables: string[];
  suitableFor: string;
}

// ---------------------------------------------------------------------------
// Dual-Track Positioning, CMS Services, Case Study Proof Blocks & SEO/GEO
// ---------------------------------------------------------------------------

export interface OutcomeServiceCard {
  id: string;
  title: string;
  track: EngagementTrack | 'Both';
  deliveryScope: DeliveryScope;
  outcomeGroup:
    | 'Hospitality & Retail Shrinkage Control'
    | 'Compliance & Tax Readiness'
    | 'Power & Uptime Resilience'
    | 'Remote ERP & BI Engineering'
    | 'New Build Turnkey Deployment';
  startingPrice: string;
  idealFor: string;
  summary: string;
  deliverables: string[];
  targetPage: PageView;
  ctaLabel: string;
  linkedFaqs: { question: string; answer: string }[];
  active: boolean;
  sortOrder: number;
}

export interface CaseStudyProofBlock {
  id: string;
  title: string;
  sector: string;
  region: ClientRegion;
  track: EngagementTrack;
  isPlaceholder: boolean;
  visible: boolean;
  before: string;
  bottleneck: string;
  fix: string;
  outcome: string;
  stackTags: string[];
  updatedAt: string;
}

export interface ManagedKnowledgeItem {
  id: string;
  slug: string;
  itemType: 'Article' | 'Free Checklist' | 'Paid Field Guide';
  title: string;
  category: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  directAnswer: string;
  priceKes?: number;
  format?: string;
  readTime?: string;
  author: string;
  includedAssets?: string[];
  content: string[];
  faqs: { question: string; answer: string }[];
  published: boolean;
  datePublished: string;
  dateModified: string;
}

export interface SeoLandingSection {
  id: string;
  heading: string;
  directAnswer: string; // 40–60 words for clean AI extraction
  bullets: string[];
  note?: string;
}

export interface SeoComparisonRow {
  criterion: string;
  optionA: string;
  optionB: string;
}

export interface SeoLandingPageConfig {
  page: PageView;
  slug: string;
  eyebrow: string;
  h1: string;
  subtitle: string;
  metaTitle: string;
  metaDescription: string;
  track: EngagementTrack | 'Both';
  deliveryScope: DeliveryScope;
  serviceType: string;
  startingPriceLabel: string;
  datePublished: string;
  dateModified: string;
  sections: SeoLandingSection[];
  comparison: {
    heading: string;
    directAnswer: string;
    columnA: string;
    columnB: string;
    rows: SeoComparisonRow[];
  };
  deliverables: string[];
  faqs: { question: string; answer: string }[];
  recommendedStackTags: string[];
  consultationDefaultDivision: string;
  primaryCtaLabel: string;
  relatedPages: { label: string; page: PageView }[];
}

export interface SeoSiteSettings {
  organizationName: string;
  canonicalDomain: string;
  canonicalEntityStatement: string;
  email: string;
  phone: string;
  locality: string;
  areaServedKenya: string[];
  areaServedGlobal: string;
  sameAs: string[];
  consultationFeeRemote: number;
  consultationFeeRemoteUsd: number;
  consultationFeeLocal: number;
  consultationFeeRegional: number;
  mpesaTill: string;
  updatedAt: string;
}

export interface DiagnosticChecklistMatrix {
  id: string;
  title: string;
  scope: DeliveryScope;
  summary: string;
  diyItems: string[];
  escalateItems: string[];
  recommendedGuideId: string;
  recommendedPage: PageView;
}

export interface UnifiedPipelineLead {
  id: string;
  kind: 'enquiry' | 'consultation';
  name: string;
  organization: string;
  phone: string;
  email: string;
  location: string;
  summary: string;
  serviceLabel: string;
  track: EngagementTrack;
  region: ClientRegion;
  paymentStatus: PaymentStatus;
  stage: PipelineStage;
  feeKes: number;
  mpesaRef: string;
  internalNotes: string;
  followUpSummary: string;
  createdAt: string;
  updatedAt: string;
}

// ---------------------------------------------------------------------------
// Enterprise Expansion: Remote IT Support, Contractors, Partnerships,
// Quotations, Self-Service Guides, Legal Policies & Cookie Preferences
// ---------------------------------------------------------------------------

export type SupportTicketStatus =
  | 'New'
  | 'Triaged'
  | 'Awaiting Customer Approval'
  | 'In Progress'
  | 'Escalated to On-Site'
  | 'Resolved'
  | 'Closed';

export type SupportCategory =
  | 'Windows Support'
  | 'Network Support'
  | 'Email & Cloud'
  | 'Business Systems (POS / ERP / SQL)'
  | 'Security & Backup'
  | 'CCTV / Security Hardware'
  | 'Solar & Backup Power'
  | 'Other Technical Issue';

export interface SupportSessionLog {
  id: string;
  technicianId: string;
  technicianName: string;
  scope: string;
  customerApproved: boolean;
  startedAt: string;
  endedAt?: string;
  terminationNote?: string;
  workSummary: string;
}

export interface SupportTicket {
  id: string;
  customerName: string;
  company?: string;
  phone: string;
  email: string;
  preferredContact: 'WhatsApp' | 'Email' | 'Phone Call';
  category: SupportCategory;
  deviceInfo: string;
  problemDescription: string;
  screenshotDataUrl?: string;
  screenshotName?: string;
  remoteConsent: boolean;
  unattendedAccessAllowed: false;
  urgency: 'Normal' | 'High' | 'Business Critical';
  escalateOnsite: boolean;
  status: SupportTicketStatus;
  assignedTechnician?: string;
  diagnosis?: string;
  workPerformed?: string;
  materialsUsed?: string;
  invoiceAmountKes?: number;
  invoiceStatus?: 'Not Prepared' | 'Draft' | 'Issued' | 'Paid';
  sessionLogs?: SupportSessionLog[];
  feedbackRating?: number;
  feedbackComment?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ContractorRegistration {
  id: string;
  companyName: string;
  contactPerson: string;
  phone: string;
  email: string;
  county: string;
  role: 'Property Developer' | 'Main Contractor' | 'Electrical Contractor' | 'Architect / QS' | 'Facility Manager' | 'Other';
  requestTypes: string[];
  projectScope: string;
  timeline?: string;
  status: 'New' | 'Reviewing' | 'Quoted' | 'Approved Partner';
  createdAt: string;
}

export interface PartnershipEnquiry {
  id: string;
  organisation: string;
  contactPerson: string;
  email: string;
  phone?: string;
  country: string;
  opportunityAreas: string[];
  partnershipType: string;
  message: string;
  status: 'New' | 'Under Review' | 'Discussion Active';
  createdAt: string;
}

export interface QuotationRequest {
  id: string;
  calculatorType: 'cctv' | 'solar' | 'networking' | 'pos' | 'general';
  customerName: string;
  company?: string;
  phone: string;
  email?: string;
  location: string;
  summary: string;
  indicativeEstimateKes?: number;
  configuration: Record<string, unknown>;
  status: 'Pending Human Approval' | 'Under Review' | 'Final Quote Issued' | 'Closed';
  adminNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface TroubleshootingGuide {
  id: string;
  slug: string;
  category:
    | 'Windows & PC'
    | 'Networking & Wi-Fi'
    | 'Email & Cloud'
    | 'POS & ERP'
    | 'CCTV & Security'
    | 'Solar & Power'
    | 'Backups & Access';
  title: string;
  summary: string;
  symptoms: string[];
  possibleCauses: string[];
  safeChecks: string[];
  whenToEscalate: string[];
  safetyWarning?: string;
  relatedServiceLabel: string;
  relatedServicePage: PageView;
  supportCategory: SupportCategory;
}

export interface LegalPolicySection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LegalPolicyDocument {
  page: PageView;
  slug: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  lastUpdated: string;
  sections: LegalPolicySection[];
}

export interface CookiePreferences {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
}


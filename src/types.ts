/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PageView =
  | 'home'
  | 'about'
  | 'solutions'
  | 'maintenance'
  | 'service-solar'
  | 'service-smart-homes'
  | 'service-security'
  | 'service-networking'
  | 'service-business-systems'
  | 'service-electrical'
  | 'service-sourcing'
  | 'service-erpnext'
  | 'service-sql-bi'
  | 'projects'
  | 'insights'
  | 'investors'
  | 'proposals'
  | 'technician-network'
  | 'contact'
  | 'admin';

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

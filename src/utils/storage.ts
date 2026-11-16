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

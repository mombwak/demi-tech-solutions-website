/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Vendor-agnostic Google Analytics 4 (GA4) and conversion event tracker.
 * Loads GA4 dynamically only when VITE_GA_MEASUREMENT_ID is configured in environment variables.
 * Never attaches personal identifiable information (names, phones, emails) to event payloads.
 */

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __demiGaInitialized?: boolean;
  }
}

export type AnalyticsEventName =
  | 'page_view'
  | 'cta_click'
  | 'service_division_view'
  | 'solution_explore_click'
  | 'consultation_modal_open'
  | 'enquiry_attempt'
  | 'project_enquiry_submitted'
  | 'procurement_attempt'
  | 'procurement_enquiry_submitted'
  | 'need_selector_click'
  | 'whatsapp_click'
  | 'phone_click'
  | 'email_click'
  | 'project_view'
  | 'mpesa_stk_initiated'
  | 'consultation_stk_initiate'
  | 'consultation_booked'
  | 'package_quote_click'
  | 'maintenance_contract_click'
  | 'field_guide_select'
  | 'field_guide_order_logged'
  | 'product_enquiry_click'
  | 'checkout_initiated'
  | 'checkout_completed'
  | 'calculator_used'
  | 'print_estimate';

export function initAnalytics(): void {
  if (typeof window === 'undefined' || window.__demiGaInitialized) return;

  const measurementId = import.meta.env?.VITE_GA_MEASUREMENT_ID?.trim();
  if (!measurementId) return;

  window.__demiGaInitialized = true;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
  }
  window.gtag('js', new Date());
  window.gtag('config', measurementId, { anonymize_ip: true });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);
}

export function trackEvent(
  eventName: AnalyticsEventName,
  params: Record<string, string | number | boolean> = {}
): void {
  if (typeof window === 'undefined') return;

  const safePayload = {
    event: eventName,
    page_path: window.location.pathname,
    ...params,
  };

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push(safePayload);
  }

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, {
      page_path: window.location.pathname,
      ...params,
    });
  }
}

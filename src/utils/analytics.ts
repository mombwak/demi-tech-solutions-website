/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Clean, vendor-agnostic conversion and engagement event hooks.
 * Dispatches structured non-PII events to dataLayer / gtag only when analytics scripts are configured in production.
 */

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

export type AnalyticsEventName =
  | 'page_view'
  | 'cta_click'
  | 'service_division_view'
  | 'solution_explore_click'
  | 'consultation_modal_open'
  | 'project_enquiry_submitted'
  | 'whatsapp_click'
  | 'mpesa_stk_initiated'
  | 'consultation_stk_initiate'
  | 'consultation_booked';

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
    window.gtag('event', eventName, params);
  }
}

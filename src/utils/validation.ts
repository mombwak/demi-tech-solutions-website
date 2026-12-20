/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Validates Kenyan phone numbers in standard formats:
 * - 07XXXXXXXX (10 digits starting with 07)
 * - 01XXXXXXXX (10 digits starting with 01)
 * - +254XXXXXXXXX or 254XXXXXXXXX (12 digits starting with 2547 or 2541)
 * Spaces, hyphens, and parentheses are stripped before checking.
 */
export function isValidKenyanPhone(raw: string): boolean {
  const cleaned = raw.replace(/[\s\-()]/g, '');
  return /^(?:\+?254[71]\d{8}|0[71]\d{8})$/.test(cleaned);
}

export function normalizeKenyanPhoneForDisplay(raw: string): string {
  const cleaned = raw.replace(/[\s\-()]/g, '');
  if (/^0[71]\d{8}$/.test(cleaned)) {
    return `+254${cleaned.slice(1)}`;
  }
  if (/^254[71]\d{8}$/.test(cleaned)) {
    return `+${cleaned}`;
  }
  return raw.trim();
}

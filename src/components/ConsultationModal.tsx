/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  CheckCircle2,
  ArrowRight,
  Copy,
  Check,
  Smartphone,
  AlertCircle,
  Loader2,
  ShieldCheck,
} from 'lucide-react';
import { getAdminSettings, saveConsultation } from '../utils/storage.ts';
import { ConsultationBooking, ClientRegion, EngagementTrack } from '../types.ts';
import { KENYA_COUNTIES, COMPANY_INFO } from '../data/content.ts';
import { SafaricomStkPromptModal } from './SafaricomStkPromptModal.tsx';
import { trackEvent } from '../utils/analytics.ts';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultDivision?: string;
  defaultTrack?: EngagementTrack;
  defaultRegion?: ClientRegion;
}

type PaymentMode = 'stk' | 'manual';
type StkStatus = 'idle' | 'initiating' | 'pending_pin' | 'success' | 'cancelled' | 'failed' | 'unconfigured';

interface GatewayStatus {
  checked: boolean;
  configured: boolean;
  hasRealCredentials: boolean;
  environment: string;
  simulatorMode: boolean;
  modeDescription: string;
  tillNumber: string;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose,
  defaultDivision,
  defaultTrack,
  defaultRegion,
}) => {
  const settings = getAdminSettings();

  const [fullName, setFullName] = useState('');
  const [organization, setOrganization] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [county, setCounty] = useState('Kisumu');
  const [town, setTown] = useState('');
  const [track, setTrack] = useState<EngagementTrack>(defaultTrack || 'Rescue Existing');
  const [region, setRegion] = useState<ClientRegion>(defaultRegion || 'Kenya On-Site');
  const [solutionType, setSolutionType] = useState('Intelligent Solar & Energy Management');
  const [projectDescription, setProjectDescription] = useState('');
  const [consultationMethod, setConsultationMethod] = useState<
    'Remote Consultation' | 'On-site Consultation (Kisumu & Western Kenya)'
  >(defaultRegion === 'Global Remote' ? 'Remote Consultation' : 'Remote Consultation');

  const [gatewayStatus, setGatewayStatus] = useState<GatewayStatus>({
    checked: false,
    configured: false,
    hasRealCredentials: false,
    environment: 'production',
    simulatorMode: false,
    modeDescription: 'Checking M-Pesa gateway readiness...',
    tillNumber: settings.mpesaTill || COMPANY_INFO.mpesaTillNumber,
  });

  // Payment states
  const [paymentMode, setPaymentMode] = useState<PaymentMode>('stk');
  const [stkPhone, setStkPhone] = useState('');
  const [stkStatus, setStkStatus] = useState<StkStatus>('idle');
  const [stkMessage, setStkMessage] = useState('');
  const [stkErrorDetails, setStkErrorDetails] = useState('');
  const [checkoutRequestId, setCheckoutRequestId] = useState('');
  const [isSimulatedPrompt, setIsSimulatedPrompt] = useState(false);
  const [showPromptOverlay, setShowPromptOverlay] = useState(false);
  const [mpesaCode, setMpesaCode] = useState('');
  const [copiedTill, setCopiedTill] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState<ConsultationBooking | null>(null);

  const pollTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const pollAttemptsRef = useRef(0);
  const stkStatusRef = useRef<StkStatus>('idle');

  useEffect(() => {
    stkStatusRef.current = stkStatus;
  }, [stkStatus]);

  // Sync optional pre-selected engineering division, track & region when opened
  useEffect(() => {
    if (!isOpen) return;
    if (defaultDivision) setSolutionType(defaultDivision);
    if (defaultTrack) setTrack(defaultTrack);
    if (defaultRegion) {
      setRegion(defaultRegion);
      if (defaultRegion === 'Global Remote') {
        setConsultationMethod('Remote Consultation');
      }
    }
  }, [isOpen, defaultDivision, defaultTrack, defaultRegion]);

  // Fetch gateway readiness when modal opens
  useEffect(() => {
    if (!isOpen) return;

    let cancelled = false;
    fetch('/api/mpesa/config-status', { headers: { Accept: 'application/json' } })
      .then(async (res) => {
        if (!res.ok || !res.headers.get('content-type')?.includes('application/json')) {
          throw new Error('Gateway unavailable');
        }
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;
        const canUseStk = Boolean(data.hasRealCredentials || data.simulatorMode);
        setGatewayStatus({
          checked: true,
          configured: canUseStk,
          hasRealCredentials: Boolean(data.hasRealCredentials),
          environment: data.environment || 'production',
          simulatorMode: Boolean(data.simulatorMode),
          modeDescription:
            data.modeDescription ||
            (data.hasRealCredentials
              ? 'Safaricom Daraja STK Push Active'
              : 'Manual Buy Goods Till Ready'),
          tillNumber: data.tillNumber || settings.mpesaTill || COMPANY_INFO.mpesaTillNumber,
        });
        if (!canUseStk) {
          setPaymentMode('manual');
        }
      })
      .catch(() => {
        if (cancelled) return;
        setGatewayStatus({
          checked: true,
          configured: false,
          hasRealCredentials: false,
          environment: 'production',
          simulatorMode: false,
          modeDescription: 'Manual Buy Goods Till Active',
          tillNumber: settings.mpesaTill || COMPANY_INFO.mpesaTillNumber,
        });
        setPaymentMode('manual');
      });

    return () => {
      cancelled = true;
    };
  }, [isOpen, settings.mpesaTill]);

  // Sync STK phone with contact phone initially
  useEffect(() => {
    if (phoneNumber && !stkPhone) {
      setStkPhone(phoneNumber);
    }
  }, [phoneNumber, stkPhone]);

  // Clean up polling interval
  useEffect(() => {
    return () => {
      if (pollTimerRef.current) {
        clearInterval(pollTimerRef.current);
      }
    };
  }, []);

  // Accessibility: Close modal on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const currentFee =
    consultationMethod === 'Remote Consultation'
      ? settings.consultationFeeRemote
      : county === 'Kisumu'
      ? settings.consultationFeeLocal
      : settings.consultationFeeRegional;

  const tillNumber = settings.mpesaTill || gatewayStatus.tillNumber || COMPANY_INFO.mpesaTillNumber;

  const copyTillNumber = () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(tillNumber);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = tillNumber;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      setCopiedTill(true);
      setTimeout(() => setCopiedTill(false), 2500);
    } catch {
      setCopiedTill(true);
      setTimeout(() => setCopiedTill(false), 2500);
    }
  };

  const validateFormFields = (): boolean => {
    const needsTown = region === 'Kenya On-Site';
    if (!fullName.trim() || !phoneNumber.trim() || !email.trim() || (needsTown && !town.trim()) || !projectDescription.trim()) {
      setErrorMsg(
        needsTown
          ? 'Please complete all required fields (Name, Phone, Email, Town, Project Scope).'
          : 'Please complete all required fields (Name, Phone/WhatsApp, Email, Project Scope).'
      );
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please provide a valid email address.');
      return false;
    }
    return true;
  };

  const handleSimulateAction = async (action: 'CONFIRM' | 'CANCEL') => {
    if (!checkoutRequestId) return;
    try {
      await fetch('/api/mpesa/simulate-action', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ checkoutRequestId, action }),
      });
    } catch {
      // Ignored cleanly
    }
  };

  const handleInitiateStkPush = async () => {
    setErrorMsg('');
    if (!validateFormFields()) return;

    const phoneToCharge = stkPhone.trim() || phoneNumber.trim();
    if (!phoneToCharge) {
      setErrorMsg('Please enter an M-Pesa registered phone number to receive the payment prompt.');
      return;
    }

    setStkStatus('initiating');
    setStkMessage('Connecting to Safaricom Daraja Gateway...');
    setStkErrorDetails('');
    setIsSimulatedPrompt(false);
    trackEvent('consultation_stk_initiate', { division: solutionType, fee: currentFee });
    trackEvent('checkout_initiated', {
      item_type: 'site_survey',
      division: solutionType,
      fee: currentFee,
      payment_mode: 'stk',
    });

    try {
      const response = await fetch('/api/mpesa/stkpush', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          phoneNumber: phoneToCharge,
          amount: currentFee,
          accountReference: `CONS-${Date.now().toString().slice(-4)}`,
          transactionDesc: 'Consultation',
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        setStkStatus('unconfigured');
        setStkMessage('Automated M-Pesa STK Push is temporarily unavailable on this endpoint.');
        setStkErrorDetails(`Please pay via Manual M-Pesa Buy Goods Till Number ${tillNumber} below.`);
        setPaymentMode('manual');
        return;
      }

      const data = await response.json();

      if (response.status === 503 || data.configured === false) {
        setStkStatus('unconfigured');
        setStkMessage(data.error || 'Safaricom Daraja API credentials are not configured on this server.');
        setStkErrorDetails(`Use M-Pesa Buy Goods Till Number ${tillNumber} below and enter your confirmation code.`);
        setPaymentMode('manual');
        return;
      }

      if (response.ok && data.success && data.checkoutRequestId) {
        const isSim = Boolean(data.isSimulated);
        setCheckoutRequestId(data.checkoutRequestId);
        setIsSimulatedPrompt(isSim);
        setStkStatus('pending_pin');
        if (isSim) {
          setShowPromptOverlay(true);
        }
        setStkMessage(
          data.customerMessage ||
            `Payment prompt sent to ${phoneToCharge}. Please enter your M-Pesa PIN on your handset.`
        );
        startPollingStatus(data.checkoutRequestId);
        return;
      }

      setStkStatus('failed');
      setStkMessage(data.error || 'Could not initiate M-Pesa STK Push.');
      setStkErrorDetails(
        typeof data.details === 'string'
          ? data.details
          : `You can retry or pay directly via Buy Goods Till Number ${tillNumber} below.`
      );
    } catch {
      setStkStatus('failed');
      setStkMessage('Could not reach the M-Pesa STK Push service.');
      setStkErrorDetails(`Please pay via Manual M-Pesa Buy Goods Till Number ${tillNumber} below and enter your receipt code.`);
      setPaymentMode('manual');
    }
  };

  const startPollingStatus = (reqId: string) => {
    if (pollTimerRef.current) clearInterval(pollTimerRef.current);
    pollAttemptsRef.current = 0;

    pollTimerRef.current = setInterval(async () => {
      pollAttemptsRef.current += 1;

      try {
        const res = await fetch(`/api/mpesa/status/${encodeURIComponent(reqId)}`, {
          headers: { Accept: 'application/json' },
        });
        if (res.ok && res.headers.get('content-type')?.includes('application/json')) {
          const data = await res.json();

          if (data.status === 'SUCCESS') {
            if (pollTimerRef.current) clearInterval(pollTimerRef.current);
            setShowPromptOverlay(false);
            setStkStatus('success');
            setStkMessage(
              `Payment verified! M-Pesa Receipt: ${data.mpesaReceiptNumber || 'Verified'}`
            );

            finalizeBooking({
              receiptCode: data.mpesaReceiptNumber || `MPESA-${Date.now().toString().slice(-6)}`,
              status: 'Confirmed',
            });
            return;
          }
          if (data.status === 'CANCELLED') {
            if (pollTimerRef.current) clearInterval(pollTimerRef.current);
            setShowPromptOverlay(false);
            setStkStatus('cancelled');
            setStkMessage('The M-Pesa payment prompt was cancelled on your phone.');
            return;
          }
          if (data.status === 'FAILED') {
            if (pollTimerRef.current) clearInterval(pollTimerRef.current);
            setShowPromptOverlay(false);
            setStkStatus('failed');
            setStkMessage(data.resultDesc || 'Payment failed or timed out.');
            return;
          }
        }
      } catch {
        // Continue polling until timeout
      }

      if (pollAttemptsRef.current >= 24) {
        if (pollTimerRef.current) clearInterval(pollTimerRef.current);
        setShowPromptOverlay(false);
        if (stkStatusRef.current === 'pending_pin') {
          setStkStatus('failed');
          setStkMessage(
            `Payment confirmation timed out after 60 seconds. If funds were deducted via M-Pesa, switch to "Manual Buy Goods" and enter your M-Pesa SMS confirmation code.`
          );
        }
      }
    }, 2500);
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!validateFormFields()) return;

    const trimmedCode = mpesaCode.trim().toUpperCase();
    finalizeBooking({
      receiptCode: trimmedCode || 'PAYMENT_PENDING_CONFIRMATION',
      status: trimmedCode ? 'Confirmed' : 'Pending Review',
    });
  };

  const finalizeBooking = (paymentInfo: {
    receiptCode: string;
    status: 'Confirmed' | 'Pending Review';
  }) => {
    const bookingId = `CONS-${Date.now().toString().slice(-6)}`;
    const now = new Date();
    const formattedDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const isPaid = Boolean(
      paymentInfo.receiptCode &&
        paymentInfo.receiptCode !== 'PAYMENT_PENDING_CONFIRMATION' &&
        paymentInfo.receiptCode.length >= 6
    );
    const newBooking: ConsultationBooking = {
      id: bookingId,
      createdAt: formattedDate,
      fullName: fullName.trim(),
      organization: organization.trim() || 'Private Client / Property Owner',
      phoneNumber: phoneNumber.trim(),
      email: email.trim(),
      location:
        region === 'Global Remote'
          ? `${town.trim() ? `${town.trim()}, ` : ''}Global Remote`
          : `${town.trim()}, ${county}`,
      solutionType,
      projectDescription: projectDescription.trim(),
      consultationMethod: region === 'Global Remote' ? 'Remote Consultation' : consultationMethod,
      consultationFee: currentFee,
      mpesaCode: paymentInfo.receiptCode,
      status: paymentInfo.status,
      track,
      region,
      paymentStatus: isPaid ? 'Paid Consultation' : 'Unpaid',
      stage: isPaid ? 'Discovery Paid' : 'New',
      updatedAt: new Date().toISOString(),
    };

    saveConsultation(newBooking);
    // Best-effort server persistence for unified Admin Console operations hub
    fetch('/api/consultations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newBooking),
    }).catch(() => {});

    setConfirmedBooking(newBooking);
    trackEvent('consultation_booked', { division: solutionType, fee: currentFee, track, region });
    trackEvent('checkout_completed', {
      item_type: 'site_survey',
      division: solutionType,
      fee: currentFee,
      payment_status: paymentInfo.status,
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultation-modal-title"
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
    >
      <div className="bg-white max-w-2xl w-full my-4 sm:my-8 border border-neutral-300 shadow-2xl overflow-hidden relative animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="bg-[#0A0A0A] text-white p-4 sm:p-6 flex items-start justify-between gap-3">
          <div>
            <div className="text-[11px] font-mono tracking-widest text-[#2DD4BF] uppercase mb-1">
              Demi Tech Solutions · 100% Redeemable Site Survey
            </div>
            <h3 id="consultation-modal-title" className="text-lg sm:text-xl font-extrabold tracking-tight">
              Book a Redeemable Engineering Site Survey
            </h3>
            <p className="text-xs text-neutral-400 mt-1">
              Remote review (KES {settings.consultationFeeRemote.toLocaleString()}) or on-site survey &amp; BOQ (from KES {settings.consultationFeeLocal.toLocaleString()}) — 100% credited toward installation within 30 days.
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center text-neutral-400 hover:text-white transition-colors cursor-pointer shrink-0"
            aria-label="Close consultation modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        {confirmedBooking ? (
          <div className="p-5 sm:p-8 space-y-6 max-h-[82dvh] overflow-y-auto">
            <div className="p-5 bg-neutral-50 border border-neutral-200 text-center">
              <CheckCircle2 className="w-12 h-12 text-[#0F766E] mx-auto mb-3" />
              <h4 className="text-lg font-extrabold text-black mb-1">
                Consultation Request Logged
              </h4>
              <p className="text-xs text-neutral-600 font-mono">
                Reference ID: <strong className="text-black font-bold">{confirmedBooking.id}</strong>
              </p>
            </div>

            <div className="space-y-3 text-xs bg-white p-5 border border-neutral-200 font-mono">
              <div className="flex justify-between py-1 border-b border-neutral-100">
                <span className="text-neutral-500">CLIENT / COMPANY:</span>
                <span className="font-bold text-black">{confirmedBooking.fullName} ({confirmedBooking.organization})</span>
              </div>
              <div className="flex justify-between py-1 border-b border-neutral-100">
                <span className="text-neutral-500">LOCATION:</span>
                <span className="font-bold text-black">{confirmedBooking.location}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-neutral-100">
                <span className="text-neutral-500">DIVISION / SCOPE:</span>
                <span className="font-bold text-black">{confirmedBooking.solutionType}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-neutral-100">
                <span className="text-neutral-500">METHOD:</span>
                <span className="font-bold text-black">{confirmedBooking.consultationMethod}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-neutral-100">
                <span className="text-neutral-500">INDICATIVE FEE:</span>
                <span className="font-bold text-black">KES {confirmedBooking.consultationFee.toLocaleString()}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-neutral-500">M-PESA REFERENCE:</span>
                <span className="font-bold text-black">{confirmedBooking.mpesaCode}</span>
              </div>
            </div>

            <div className="p-4 bg-neutral-100 text-xs text-neutral-800 leading-relaxed">
              Our engineering coordinator will reach out at <strong>{confirmedBooking.phoneNumber}</strong> to verify payment details and confirm your remote briefing or scheduled site visit slot.
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
              <a
                href={`https://wa.me/${COMPANY_INFO.phoneRaw}?text=${encodeURIComponent(
                  `Hello Demi Tech Solutions, I submitted consultation booking ${confirmedBooking.id} (${confirmedBooking.solutionType}, Ref: ${confirmedBooking.mpesaCode}).`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:flex-1 py-3 text-xs font-bold tracking-wider text-center text-white bg-[#0F766E] hover:bg-[#115E59] transition-colors"
              >
                CONFIRM VIA WHATSAPP ({COMPANY_INFO.phone})
              </a>
              <button
                onClick={onClose}
                className="w-full sm:w-auto px-6 py-3 text-xs font-semibold text-neutral-600 border border-neutral-300 hover:bg-neutral-100 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <div className="p-4 sm:p-8 space-y-5 max-h-[78dvh] sm:max-h-[75vh] overflow-y-auto">
            {errorMsg && (
              <div className="p-3 bg-neutral-100 border border-black text-xs text-black font-semibold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-black shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Track & Region Selectors */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 bg-neutral-50 border border-neutral-200">
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                  Engagement Track
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  {(['Rescue Existing', 'New Deploy'] as const).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setTrack(opt)}
                      className={`py-2 px-2 text-xs font-semibold border cursor-pointer transition-colors ${
                        track === opt
                          ? 'bg-[#07182E] border-[#07182E] text-white'
                          : 'bg-white border-neutral-300 text-neutral-700 hover:border-black'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                  Delivery Region
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  {(['Kenya On-Site', 'Global Remote'] as const).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        setRegion(opt);
                        if (opt === 'Global Remote') {
                          setConsultationMethod('Remote Consultation');
                        }
                      }}
                      className={`py-2 px-2 text-xs font-semibold border cursor-pointer transition-colors ${
                        region === opt
                          ? 'bg-[#0F766E] border-[#0F766E] text-white'
                          : 'bg-white border-neutral-300 text-neutral-700 hover:border-black'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Basic Information */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-black mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Denis Omondi"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3 py-2.5 sm:py-2 min-h-[42px] text-base sm:text-xs border border-neutral-300 bg-white focus:border-[#0F766E] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-black mb-1">
                  Company / Property Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Victoria Plaza / Residence"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  className="w-full px-3 py-2.5 sm:py-2 min-h-[42px] text-base sm:text-xs border border-neutral-300 bg-white focus:border-[#0F766E] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-black mb-1">
                  Contact Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. 0712345678 or +254 712 345678"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full px-3 py-2.5 sm:py-2 min-h-[42px] text-base sm:text-xs border border-neutral-300 bg-white focus:border-[#0F766E] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-black mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. name@company.co.ke"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2.5 sm:py-2 min-h-[42px] text-base sm:text-xs border border-neutral-300 bg-white focus:border-[#0F766E] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-black mb-1">
                  County *
                </label>
                <select
                  value={county}
                  onChange={(e) => setCounty(e.target.value)}
                  className="w-full px-3 py-2.5 sm:py-2 min-h-[42px] text-base sm:text-xs border border-neutral-300 bg-white focus:border-[#0F766E] focus:outline-none"
                >
                  {KENYA_COUNTIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-black mb-1">
                  Town / Estate *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Milimani, Kisumu"
                  value={town}
                  onChange={(e) => setTown(e.target.value)}
                  className="w-full px-3 py-2.5 sm:py-2 min-h-[42px] text-base sm:text-xs border border-neutral-300 bg-white focus:border-[#0F766E] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-black mb-1">
                Engineering Division / Solution Required *
              </label>
              <select
                value={solutionType}
                onChange={(e) => setSolutionType(e.target.value)}
                className="w-full px-3 py-2.5 sm:py-2 min-h-[42px] text-base sm:text-xs border border-neutral-300 bg-white focus:border-[#0F766E] focus:outline-none"
              >
                <option value="Intelligent Solar & Energy Management">01 · Intelligent Solar &amp; Energy Management</option>
                <option value="Smart Homes & Building Automation">02 · Smart Homes &amp; Building Automation</option>
                <option value="Advanced Security & Surveillance">03 · Advanced Security &amp; Surveillance</option>
                <option value="Enterprise Networks & Digital Infrastructure">04 · Enterprise Networks &amp; Digital Infrastructure</option>
                <option value="Business Systems & Automation">05 · Business Systems &amp; Automation (POS, ERP, eTIMS)</option>
                <option value="Electrical & Property Technology">06 · Electrical &amp; Property Technology</option>
                <option value="Technology Sourcing & Procurement">07 · Technology Sourcing &amp; Procurement</option>
                <option value="ERPNext Configuration, Deployment & Support">08 · ERPNext Configuration, Deployment &amp; Support</option>
                <option value="SQL Database Integration & Metabase Business Intelligence">09 · SQL Database Integration &amp; Metabase Business Intelligence</option>
                <option value="Integrated Multi-System Solution">Integrated Multi-System Solution</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-black mb-1">
                Brief Project Scope &amp; Requirements *
              </label>
              <textarea
                required
                rows={2}
                placeholder="Describe property type, number of rooms/zones, backup goals, camera points, or software requirements..."
                value={projectDescription}
                onChange={(e) => setProjectDescription(e.target.value)}
                className="w-full px-3 py-2.5 sm:py-2 min-h-[42px] text-base sm:text-xs border border-neutral-300 bg-white focus:border-[#0F766E] focus:outline-none"
              />
            </div>

            {/* Preferred Consultation Method */}
            <div>
              <label className="block text-xs font-bold text-black mb-2">
                Preferred Assessment Method *
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label
                  className={`p-3.5 border cursor-pointer flex flex-col justify-between transition-colors ${
                    consultationMethod === 'Remote Consultation'
                      ? 'border-black bg-neutral-100'
                      : 'border-neutral-200 bg-white hover:border-neutral-400'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="consultationMethod"
                      checked={consultationMethod === 'Remote Consultation'}
                      onChange={() => setConsultationMethod('Remote Consultation')}
                      className="accent-black"
                    />
                    <span className="text-xs font-bold text-black">Remote Consultation</span>
                  </div>
                  <div className="text-[11px] text-neutral-600 mt-1">
                    Video / Phone Review · KES {settings.consultationFeeRemote.toLocaleString()} (indicative)
                  </div>
                </label>

                <label
                  className={`p-3.5 border cursor-pointer flex flex-col justify-between transition-colors ${
                    consultationMethod === 'On-site Consultation (Kisumu & Western Kenya)'
                      ? 'border-black bg-neutral-100'
                      : 'border-neutral-200 bg-white hover:border-neutral-400'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="consultationMethod"
                      checked={consultationMethod === 'On-site Consultation (Kisumu & Western Kenya)'}
                      onChange={() => setConsultationMethod('On-site Consultation (Kisumu & Western Kenya)')}
                      className="accent-black"
                    />
                    <span className="text-xs font-bold text-black">On-Site Technical Assessment</span>
                  </div>
                  <div className="text-[11px] text-neutral-600 mt-1">
                    {county === 'Kisumu'
                      ? `From KES ${settings.consultationFeeLocal.toLocaleString()} (Kisumu · by appointment)`
                      : `From KES ${settings.consultationFeeRegional.toLocaleString()} (Subject to location & scope)`}
                  </div>
                </label>
              </div>
            </div>

            {/* M-PESA PAYMENT SECTION: STK PUSH OR BUY GOODS TILL 5829259 */}
            <div className="border border-neutral-300 bg-neutral-50 p-4 sm:p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-200 pb-3">
                <div>
                  <div className="font-bold text-black text-sm">
                    Redeemable Survey Fee: <span className="font-mono text-base">KES {currentFee.toLocaleString()}</span>
                  </div>
                  <div className="text-[11px] text-neutral-600">
                    100% deducted from your installation invoice when commissioned within 30 days.
                  </div>
                </div>
                <div className="flex items-center gap-1 p-1 bg-neutral-200 text-xs w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => {
                      setPaymentMode('stk');
                      setErrorMsg('');
                    }}
                    className={`flex-1 sm:flex-initial px-3 py-2 sm:py-1.5 min-h-[38px] font-bold text-xs transition-colors cursor-pointer text-center ${
                      paymentMode === 'stk' ? 'bg-black text-white shadow-sm' : 'text-neutral-700 hover:text-black'
                    }`}
                  >
                    M-Pesa STK Push
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPaymentMode('manual');
                      setErrorMsg('');
                    }}
                    className={`flex-1 sm:flex-initial px-3 py-2 sm:py-1.5 min-h-[38px] font-bold text-xs transition-colors cursor-pointer text-center ${
                      paymentMode === 'manual' ? 'bg-black text-white shadow-sm' : 'text-neutral-700 hover:text-black'
                    }`}
                  >
                    Manual Buy Goods
                  </button>
                </div>
              </div>

              {/* STK PUSH FLOW */}
              {paymentMode === 'stk' && (
                <div className="space-y-4">
                  <div className="p-3 bg-white border border-neutral-300 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#0F766E] shrink-0" />
                      <span className="text-xs font-mono font-bold text-black">
                        {gatewayStatus.checked ? gatewayStatus.modeDescription : 'Checking Safaricom Daraja status...'}
                      </span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-black mb-1">
                      M-Pesa Registered Phone Number *
                    </label>
                    <input
                      type="tel"
                      placeholder="e.g. 0712345678 or 254712345678"
                      value={stkPhone}
                      onChange={(e) => setStkPhone(e.target.value)}
                      disabled={stkStatus === 'initiating' || stkStatus === 'pending_pin'}
                      className="w-full px-3 py-2.5 sm:py-2 min-h-[42px] text-base sm:text-xs font-mono border border-neutral-300 bg-white focus:border-[#0F766E] focus:outline-none disabled:bg-neutral-100"
                    />
                    <span className="text-[11px] text-neutral-500 mt-1 block">
                      Confirm the Safaricom line to receive the Lipa na M-Pesa payment prompt.
                    </span>
                  </div>

                  {stkStatus === 'initiating' && (
                    <div className="p-4 bg-white border border-neutral-300 flex items-center gap-3 text-xs text-neutral-800">
                      <Loader2 className="w-5 h-5 text-[#0F766E] animate-spin shrink-0" />
                      <div>
                        <div className="font-bold">Initiating M-Pesa STK Push...</div>
                        <div className="text-neutral-600 text-[11px]">{stkMessage}</div>
                      </div>
                    </div>
                  )}

                  {stkStatus === 'pending_pin' && (
                    <div className="p-4 bg-[#0A0A0A] text-white border border-[#0F766E] space-y-3">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="font-bold text-[#2DD4BF]">
                          M-PESA PAYMENT PROMPT SENT
                        </span>
                        <span className="bg-neutral-900 border border-neutral-700 px-2 py-0.5 text-[10px] font-mono text-neutral-300">
                          {isSimulatedPrompt ? 'SANDBOX TEST' : 'SAFARICOM DARAJA'}
                        </span>
                      </div>

                      <div className="text-sm font-bold text-white leading-snug">
                        Prompt sent for KES {currentFee.toLocaleString()} to {stkPhone || phoneNumber}
                      </div>

                      <p className="text-xs text-neutral-300 leading-relaxed">
                        {isSimulatedPrompt
                          ? 'Sandbox test prompt active. Enter PIN in the simulator dialog to test booking flow.'
                          : 'Please enter your M-Pesa PIN on your phone handset. Do not close this dialog while we confirm your transaction.'}
                      </p>

                      {isSimulatedPrompt && (
                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => setShowPromptOverlay(true)}
                            className="flex-1 py-2.5 px-3 text-xs font-bold bg-[#0F766E] hover:bg-[#115E59] text-white transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                          >
                            <Smartphone className="w-4 h-4" />
                            <span>Open Sandbox Prompt Dialog</span>
                          </button>
                          <button
                            type="button"
                            onClick={async () => {
                              await handleSimulateAction('CANCEL');
                              setShowPromptOverlay(false);
                              setStkStatus('cancelled');
                              setStkMessage('Payment test cancelled.');
                            }}
                            className="py-2.5 px-3 text-xs font-semibold bg-neutral-900 border border-neutral-700 text-neutral-300 hover:text-white cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      )}

                      <div className="text-[11px] font-mono text-[#2DD4BF] flex items-center gap-1.5 pt-1">
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Waiting for Safaricom payment confirmation...</span>
                      </div>
                    </div>
                  )}

                  {stkStatus === 'cancelled' && (
                    <div className="p-4 bg-white border border-neutral-300 text-xs text-neutral-800 space-y-2">
                      <div className="font-bold text-black flex items-center gap-1.5">
                        <AlertCircle className="w-4 h-4 text-black" />
                        <span>Payment Cancelled</span>
                      </div>
                      <p className="text-neutral-600 leading-relaxed">
                        {stkMessage} Retry below or pay via Manual Buy Goods Till Number {tillNumber}.
                      </p>
                    </div>
                  )}

                  {(stkStatus === 'failed' || stkStatus === 'unconfigured') && (
                    <div className="p-4 bg-white border border-black text-xs text-neutral-800 space-y-2">
                      <div className="font-bold text-black flex items-center gap-1.5">
                        <AlertCircle className="w-4 h-4 text-black" />
                        <span>
                          {stkStatus === 'unconfigured'
                            ? 'Direct STK Push Not Active — Pay via Till Number'
                            : 'STK Push Not Completed'}
                        </span>
                      </div>
                      <p className="text-neutral-700 leading-relaxed">{stkMessage}</p>
                      {stkErrorDetails && (
                        <div className="text-[11px] font-mono text-neutral-600 bg-neutral-50 p-2 border border-neutral-200">
                          {stkErrorDetails}
                        </div>
                      )}
                    </div>
                  )}

                  {stkStatus !== 'pending_pin' && (
                    <button
                      type="button"
                      onClick={handleInitiateStkPush}
                      className="w-full py-4 text-xs font-extrabold tracking-wider text-white bg-black hover:bg-[#0F766E] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Smartphone className="w-4 h-4" />
                      <span>PAY WITH M-PESA STK PUSH (KES {currentFee.toLocaleString()})</span>
                    </button>
                  )}
                </div>
              )}

              {/* MANUAL BUY GOODS TILL NUMBER: 5829259 */}
              <div className="pt-3 border-t border-neutral-200 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="font-bold text-black text-xs uppercase tracking-wide">
                    M-Pesa Buy Goods Till
                  </div>
                  <button
                    type="button"
                    onClick={copyTillNumber}
                    className="text-[11px] font-mono text-[#0F766E] underline flex items-center gap-1 cursor-pointer"
                  >
                    {copiedTill ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedTill ? 'Till Copied' : 'Copy Till'}</span>
                  </button>
                </div>

                <div className="p-3.5 bg-white border-2 border-black text-center">
                  <div className="text-[11px] font-mono text-neutral-500 uppercase tracking-widest">
                    M-Pesa Buy Goods &amp; Services
                  </div>
                  <div className="text-2xl sm:text-3xl font-mono font-extrabold text-black tracking-wider my-1">
                    {tillNumber}
                  </div>
                  <div className="text-xs font-bold text-black">
                    Pay via M-Pesa Buy Goods Till Number: {tillNumber}.
                  </div>
                </div>

                <ol className="list-decimal list-inside space-y-1 text-xs text-neutral-700 font-medium bg-white p-3 border border-neutral-200">
                  <li>Select Lipa na M-Pesa.</li>
                  <li>Select Buy Goods and Services.</li>
                  <li>
                    Enter Till Number: <strong className="text-black font-bold font-mono">{tillNumber}</strong>.
                  </li>
                  <li>
                    Enter the consultation amount (<strong>KES {currentFee.toLocaleString()}</strong>).
                  </li>
                  <li>Confirm payment using your M-Pesa PIN.</li>
                </ol>

                {(paymentMode === 'manual' || stkStatus === 'unconfigured' || stkStatus === 'failed' || stkStatus === 'cancelled') && (
                  <form onSubmit={handleManualSubmit} className="space-y-3 pt-2">
                    <div>
                      <label className="block text-xs font-bold text-black mb-1">
                        M-Pesa Transaction Confirmation Code (or leave blank to pay upon confirmation)
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. SK98MX42LQ"
                        value={mpesaCode}
                        onChange={(e) => setMpesaCode(e.target.value)}
                        className="w-full px-3 py-2.5 sm:py-2 min-h-[42px] text-base sm:text-xs font-mono uppercase border border-neutral-300 bg-white focus:border-[#0F766E] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 text-xs font-bold tracking-wider text-white bg-[#0F766E] hover:bg-[#115E59] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>SUBMIT BOOKING &amp; CONFIRM PAYMENT (KES {currentFee.toLocaleString()})</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Safaricom Sandbox Prompt Dialog (Only triggered if server returned explicit simulated sandbox mode) */}
      <SafaricomStkPromptModal
        isOpen={showPromptOverlay && stkStatus === 'pending_pin' && isSimulatedPrompt}
        phoneNumber={stkPhone || phoneNumber}
        amount={currentFee}
        checkoutRequestId={checkoutRequestId}
        isSimulated={isSimulatedPrompt}
        onConfirm={async () => {
          await handleSimulateAction('CONFIRM');
          try {
            const res = await fetch(`/api/mpesa/status/${encodeURIComponent(checkoutRequestId)}`, {
              headers: { Accept: 'application/json' },
            });
            if (res.ok && res.headers.get('content-type')?.includes('application/json')) {
              const data = await res.json();
              if (data.status === 'SUCCESS') {
                if (pollTimerRef.current) clearInterval(pollTimerRef.current);
                setShowPromptOverlay(false);
                setStkStatus('success');
                finalizeBooking({
                  receiptCode: data.mpesaReceiptNumber || 'SANDBOX_VERIFIED',
                  status: 'Confirmed',
                });
                return;
              }
            }
          } catch {
            // Fall through cleanly without minting fake production receipts
          }
          setShowPromptOverlay(false);
          setStkStatus('failed');
          setStkMessage('Could not verify sandbox transaction status with backend.');
        }}
        onCancel={async () => {
          if (pollTimerRef.current) clearInterval(pollTimerRef.current);
          setShowPromptOverlay(false);
          await handleSimulateAction('CANCEL');
          setStkStatus('cancelled');
          setStkMessage('The payment test was cancelled.');
        }}
      />
    </div>
  );
};

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useState } from 'react';
import {
  X,
  Lock,
  LogOut,
  Sun,
  Moon,
  LayoutDashboard,
  Users,
  Layers,
  Briefcase,
  BookOpen,
  Inbox,
  Settings,
  RefreshCw,
  Search,
  Copy,
  Check,
  Download,
  Menu,
  ShieldCheck,
  AlertCircle,
  LifeBuoy,
  Building2,
} from 'lucide-react';
import {
  CaseStudyProofBlock,
  ClientRegion,
  ConsultationBooking,
  CustomerEnquiry,
  EngagementTrack,
  FieldGuideOrder,
  ManagedKnowledgeItem,
  OutcomeServiceCard,
  PaymentStatus,
  PipelineStage,
  SeoSiteSettings,
  UnifiedPipelineLead,
} from '../types.ts';
import {
  buildClientFollowUpSummary,
  buildUnifiedPipelineLeads,
  getStoredApplications,
  getStoredCaseStudies,
  getStoredConsultations,
  getStoredCustomerEnquiries,
  getStoredGuideOrders,
  getStoredInvestorEnquiries,
  getStoredKnowledgeItems,
  getStoredProposalRequests,
  getStoredSeoSettings,
  getStoredServices,
  saveStoredCaseStudies,
  saveStoredGuideOrders,
  saveStoredKnowledgeItems,
  saveStoredSeoSettings,
  saveStoredServices,
  updateConsultationPipeline,
  updateEnquiryPipeline,
} from '../utils/storage.ts';
import {
  CaseStudiesCmsView,
  KnowledgeSeoView,
  SeoSettingsView,
  ServicesCmsView,
} from './admin/AdminCmsViews.tsx';
import { AdminSupportDeskView, AdminEnterpriseView } from './admin/AdminSupportDeskView.tsx';

interface AdminPortalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCmsUpdated?: () => void;
}

type AdminTab =
  | 'overview'
  | 'pipeline'
  | 'tickets'
  | 'enterprise'
  | 'services'
  | 'cases'
  | 'knowledge'
  | 'submissions'
  | 'settings';

export const AdminPortalModal: React.FC<AdminPortalModalProps> = ({
  isOpen,
  onClose,
  onCmsUpdated,
}) => {
  // Token kept strictly in React memory (never localStorage/sessionStorage)
  const [authToken, setAuthToken] = useState<string>('');
  const [adminUser, setAdminUser] = useState<string>('');
  const [authChecked, setAuthChecked] = useState(false);
  const [setupRequired, setSetupRequired] = useState(false);
  const [configRequired, setConfigRequired] = useState(false);
  const [envManaged, setEnvManaged] = useState(false);

  const [usernameInput, setUsernameInput] = useState('admin_demitech');
  const [passwordInput, setPasswordInput] = useState('');
  const [confirmPassInput, setConfirmPassInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);

  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [loadingData, setLoadingData] = useState(false);
  const [toast, setToast] = useState<string>('');

  // Operations State
  const [enquiries, setEnquiries] = useState<CustomerEnquiry[]>([]);
  const [consultations, setConsultations] = useState<ConsultationBooking[]>([]);
  const [guideOrders, setGuideOrders] = useState<FieldGuideOrder[]>([]);
  const [services, setServices] = useState<OutcomeServiceCard[]>(() => getStoredServices());
  const [caseStudies, setCaseStudies] = useState<CaseStudyProofBlock[]>(() =>
    getStoredCaseStudies()
  );
  const [knowledgeItems, setKnowledgeItems] = useState<ManagedKnowledgeItem[]>(() =>
    getStoredKnowledgeItems()
  );
  const [seoSettings, setSeoSettings] = useState<SeoSiteSettings>(() => getStoredSeoSettings());

  // Legacy Submissions Tabs
  const [submissionSubTab, setSubmissionSubTab] = useState<
    'proposals' | 'partners' | 'technicians' | 'guides'
  >('proposals');

  // Pipeline Filters & Selected Lead
  const [searchQuery, setSearchQuery] = useState('');
  const [trackFilter, setTrackFilter] = useState<'All' | EngagementTrack>('All');
  const [regionFilter, setRegionFilter] = useState<'All' | ClientRegion>('All');
  const [payFilter, setPayFilter] = useState<'All' | PaymentStatus>('All');
  const [stageFilter, setStageFilter] = useState<'All' | PipelineStage>('All');
  const [selectedLeadKey, setSelectedLeadKey] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string>('');

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2800);
  };

  const toggleTheme = () => {
    const next = !darkMode;
    setDarkMode(next);
    document.documentElement.classList.toggle('dark', next);
  };

  useEffect(() => {
    if (!isOpen) return;
    document.documentElement.classList.toggle('dark', darkMode);
    return () => {
      document.documentElement.classList.remove('dark');
    };
  }, [isOpen, darkMode]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || authToken) return;
    setAuthChecked(false);
    fetch('/api/admin/auth-status', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) {
          setSetupRequired(Boolean(data.setupRequired));
          setConfigRequired(Boolean(data.configRequired));
          setEnvManaged(Boolean(data.envManaged));
          if (data.usernameHint) setUsernameInput(String(data.usernameHint));
        }
      })
      .catch(() => {
        setAuthError('Unable to reach server authentication status endpoint.');
      })
      .finally(() => setAuthChecked(true));
  }, [isOpen, authToken]);

  const loadAllData = async (tokenOverride?: string) => {
    const activeToken = tokenOverride || authToken;
    setLoadingData(true);
    const localEnq = getStoredCustomerEnquiries();
    const localCons = getStoredConsultations();
    const localOrders = getStoredGuideOrders();

    try {
      if (activeToken) {
        const res = await fetch('/api/admin/ops-data', {
          headers: { Authorization: `Bearer ${activeToken}` },
          cache: 'no-store',
        });
        if (res.ok) {
          const data = await res.json();
          if (data.success) {
            const mergeById = <T extends { id: string }>(serverArr: T[], localArr: T[]): T[] => {
              const map = new Map<string, T>();
              localArr.forEach((x) => map.set(x.id, x));
              serverArr.forEach((x) => map.set(x.id, x));
              return Array.from(map.values());
            };
            setEnquiries(mergeById(data.enquiries || [], localEnq));
            setConsultations(mergeById(data.consultations || [], localCons));
            const mergedOrders = mergeById(data.guideOrders || [], localOrders);
            setGuideOrders(mergedOrders);
            saveStoredGuideOrders(mergedOrders);

            if (Array.isArray(data.services) && data.services.length > 0) {
              setServices(data.services);
              saveStoredServices(data.services);
            }
            if (Array.isArray(data.caseStudies) && data.caseStudies.length > 0) {
              setCaseStudies(data.caseStudies);
              saveStoredCaseStudies(data.caseStudies);
            }
            if (Array.isArray(data.knowledgeItems) && data.knowledgeItems.length > 0) {
              setKnowledgeItems(data.knowledgeItems);
              saveStoredKnowledgeItems(data.knowledgeItems);
            }
            if (data.seoSettings && typeof data.seoSettings === 'object') {
              const mergedSettings = { ...getStoredSeoSettings(), ...data.seoSettings };
              setSeoSettings(mergedSettings);
              saveStoredSeoSettings(mergedSettings);
            }
            setLoadingData(false);
            return;
          }
        }
      }
    } catch {
      // Fallback to local records seamlessly
    }

    setEnquiries(localEnq);
    setConsultations(localCons);
    setGuideOrders(localOrders);
    setLoadingData(false);
  };

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (setupRequired && passwordInput !== confirmPassInput) {
      setAuthError('Passwords do not match.');
      return;
    }
    setAuthBusy(true);
    try {
      const endpoint = setupRequired ? '/api/admin/bootstrap-setup' : '/api/admin/login';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: usernameInput.trim(), password: passwordInput }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success || !data.token) {
        if (data.setupRequired) setSetupRequired(true);
        if (data.configRequired) setConfigRequired(true);
        setAuthError(data.error || 'Authentication failed.');
        setAuthBusy(false);
        return;
      }
      setAuthToken(data.token);
      setAdminUser(data.username || usernameInput.trim());
      setPasswordInput('');
      setConfirmPassInput('');
      setSetupRequired(false);
      setConfigRequired(false);
      await loadAllData(data.token);
      showToast('Authenticated cleanly.');
    } catch {
      setAuthError('Network error while contacting server.');
    }
    setAuthBusy(false);
  };

  const handleLogout = async () => {
    if (authToken) {
      fetch('/api/admin/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${authToken}` },
      }).catch(() => {});
    }
    setAuthToken('');
    setAdminUser('');
    setPasswordInput('');
  };

  const unifiedLeads = useMemo(
    () => buildUnifiedPipelineLeads(enquiries, consultations),
    [enquiries, consultations]
  );

  const filteredLeads = useMemo(
    () =>
      unifiedLeads.filter((lead) => {
        if (trackFilter !== 'All' && lead.track !== trackFilter) return false;
        if (regionFilter !== 'All' && lead.region !== regionFilter) return false;
        if (payFilter !== 'All' && lead.paymentStatus !== payFilter) return false;
        if (stageFilter !== 'All' && lead.stage !== stageFilter) return false;
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          return (
            lead.name.toLowerCase().includes(q) ||
            lead.organization.toLowerCase().includes(q) ||
            lead.phone.toLowerCase().includes(q) ||
            lead.serviceLabel.toLowerCase().includes(q) ||
            lead.mpesaRef.toLowerCase().includes(q)
          );
        }
        return true;
      }),
    [unifiedLeads, trackFilter, regionFilter, payFilter, stageFilter, searchQuery]
  );

  const selectedLead =
    unifiedLeads.find((l) => `${l.kind}:${l.id}` === selectedLeadKey) || filteredLeads[0] || null;

  // Top KPI Strip calculations
  const kpis = useMemo(() => {
    const now = new Date();
    const ym = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    const paidConsultsThisMonth = consultations.filter((c) => {
      const hasPaid =
        c.paymentStatus === 'Paid Consultation' ||
        c.paymentStatus === 'Redeemed' ||
        Boolean(c.mpesaCode && c.mpesaCode.length >= 6 && c.mpesaCode !== 'PAYMENT_PENDING_CONFIRMATION');
      const isThisMonth = (c.createdAt || '').startsWith(ym);
      return hasPaid && isThisMonth;
    }).length;
    const openRescue = unifiedLeads.filter(
      (l) => l.track === 'Rescue Existing' && l.stage !== 'Completed'
    ).length;
    const openDeploy = unifiedLeads.filter(
      (l) => l.track === 'New Deploy' && l.stage !== 'Completed'
    ).length;
    const publishedGuides = knowledgeItems.filter((k) => k.published).length;

    const consultRevenue = consultations
      .filter(
        (c) =>
          c.paymentStatus === 'Paid Consultation' ||
          c.paymentStatus === 'Redeemed' ||
          Boolean(c.mpesaCode && c.mpesaCode.length >= 6 && c.mpesaCode !== 'PAYMENT_PENDING_CONFIRMATION')
      )
      .reduce((sum, c) => sum + (Number(c.consultationFee) || 0), 0);
    const guideRevenue = guideOrders
      .filter((o) => o.paymentStatus === 'Paid' || o.paymentStatus === 'Fulfilled')
      .reduce((sum, o) => sum + (Number(o.priceKes) || 0), 0);

    return {
      paidConsultsThisMonth,
      openRescue,
      openDeploy,
      publishedGuides,
      totalRevenueKes: consultRevenue + guideRevenue,
      consultRevenue,
      guideRevenue,
    };
  }, [consultations, unifiedLeads, knowledgeItems, guideOrders]);

  const handleUpdateLead = async (lead: UnifiedPipelineLead, patch: Record<string, unknown>) => {
    if (lead.kind === 'enquiry') {
      updateEnquiryPipeline(lead.id, patch as Partial<CustomerEnquiry>);
      setEnquiries((prev) =>
        prev.map((e) => (e.id === lead.id ? { ...e, ...(patch as Partial<CustomerEnquiry>) } : e))
      );
    } else {
      updateConsultationPipeline(lead.id, patch as Partial<ConsultationBooking>);
      setConsultations((prev) =>
        prev.map((c) =>
          c.id === lead.id ? { ...c, ...(patch as Partial<ConsultationBooking>) } : c
        )
      );
    }

    if (authToken) {
      await fetch(`/api/admin/leads/${lead.kind}/${encodeURIComponent(lead.id)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify(patch),
      }).catch(() => {});
    }
    showToast(`Updated ${lead.name}`);
  };

  const handleCopyText = (text: string, label: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(label);
    setTimeout(() => setCopiedId(''), 1800);
    showToast(`${label} copied.`);
  };

  const handleSaveServices = async (next: OutcomeServiceCard[]) => {
    setServices(next);
    saveStoredServices(next);
    onCmsUpdated?.();
    if (authToken) {
      await fetch('/api/admin/services', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${authToken}` },
        body: JSON.stringify({ services: next }),
      }).catch(() => {});
    }
    showToast('Services saved.');
  };

  const handleSaveCaseStudies = async (next: CaseStudyProofBlock[]) => {
    setCaseStudies(next);
    saveStoredCaseStudies(next);
    onCmsUpdated?.();
    if (authToken) {
      await fetch('/api/admin/case-studies', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${authToken}` },
        body: JSON.stringify({ caseStudies: next }),
      }).catch(() => {});
    }
    showToast('Case study proof blocks saved.');
  };

  const handleSaveKnowledge = async (next: ManagedKnowledgeItem[]) => {
    setKnowledgeItems(next);
    saveStoredKnowledgeItems(next);
    onCmsUpdated?.();
    if (authToken) {
      await fetch('/api/admin/knowledge', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${authToken}` },
        body: JSON.stringify({ knowledgeItems: next }),
      }).catch(() => {});
    }
    showToast('Knowledge & SEO records saved.');
  };

  const handleSaveSeoSettings = async (next: SeoSiteSettings) => {
    setSeoSettings(next);
    saveStoredSeoSettings(next);
    onCmsUpdated?.();
    if (authToken) {
      await fetch('/api/admin/seo-settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${authToken}` },
        body: JSON.stringify({ seoSettings: next }),
      }).catch(() => {});
    }
    showToast('SEO & pricing settings synced.');
  };

  const exportCsv = (rows: Record<string, unknown>[], filename: string) => {
    if (rows.length === 0) return;
    const headers = Object.keys(rows[0]);
    const csv = [
      headers.join(','),
      ...rows.map((r) =>
        headers.map((h) => `"${String(r[h] ?? '').replace(/"/g, '""')}"`).join(',')
      ),
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!isOpen) return null;

  const proposals = getStoredProposalRequests();
  const partners = getStoredInvestorEnquiries();
  const technicians = getStoredApplications();

  const navItems: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'pipeline', label: 'Leads & Pipeline', icon: Users },
    { id: 'tickets', label: 'Support Desk', icon: LifeBuoy },
    { id: 'enterprise', label: 'Enterprise & Quotes', icon: Building2 },
    { id: 'services', label: 'Services CMS', icon: Layers },
    { id: 'cases', label: 'Case Studies', icon: Briefcase },
    { id: 'knowledge', label: 'Knowledge & AI SEO', icon: BookOpen },
    { id: 'submissions', label: 'Submissions', icon: Inbox },
    { id: 'settings', label: 'SEO & Pricing', icon: Settings },
  ];

  // Unauthenticated Screen (Login or First-Run Setup Claim)
  if (!authToken) {
    return (
      <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-sm shadow-2xl overflow-hidden">
          <div className="px-6 py-5 bg-[#07182E] text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Lock className="w-4 h-4 text-[#34d399]" />
              <div>
                <h2 className="text-sm font-bold tracking-wide uppercase">
                  {setupRequired ? 'First-Run Admin Setup' : 'Admin Operations Console'}
                </h2>
                <p className="text-[11px] text-slate-300">
                  Demi Tech Solutions · No Hardcoded Credentials
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close admin portal"
              className="p-1.5 text-slate-300 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleAuthSubmit} className="p-6 space-y-4">
            {!authChecked ? (
              <div className="py-6 text-center text-xs text-slate-500">Checking auth status...</div>
            ) : (
              <>
                {setupRequired ? (
                  <div className="p-3 bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 rounded-sm flex gap-2">
                    <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-[#059669]" />
                    <span>
                      Create the initial administrator credentials (min. 10-char password). Stored as a salted <code className="font-mono">scrypt</code> hash and locked once claimed.
                    </span>
                  </div>
                ) : configRequired ? (
                  <div className="p-3 bg-amber-50 border border-amber-300 text-xs text-amber-950 rounded-sm space-y-1.5">
                    <div className="font-bold flex items-center gap-1.5">
                      <AlertCircle className="w-4 h-4 shrink-0 text-amber-700" />
                      Server Environment Setup Required
                    </div>
                    <p className="leading-relaxed">
                      This host requires <code className="font-mono font-semibold">ADMIN_PASSWORD_HASH</code> (a SHA-256 hex or PHP <code className="font-mono">password_hash</code> value) to be set in your server environment variables (or Apache <code className="font-mono">.htaccess</code> via <code className="font-mono">SetEnv</code>) along with an optional <code className="font-mono">ADMIN_USERNAME</code> (defaults to <code className="font-mono">admin_demitech</code>).
                    </p>
                  </div>
                ) : (
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    Sign in with your claimed administrator credentials
                    {envManaged ? ' (environment-managed).' : '.'}
                  </p>
                )}

                {authError && (
                  <div className="p-3 bg-rose-50 border border-rose-200 text-xs text-rose-800 rounded-sm flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{authError}</span>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">
                    Username
                  </label>
                  <input
                    type="text"
                    required
                    value={usernameInput}
                    onChange={(e) => setUsernameInput(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white rounded-sm focus:outline-none focus:border-[#059669]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">
                    Password
                  </label>
                  <input
                    type="password"
                    required
                    minLength={setupRequired ? 10 : 1}
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder={setupRequired ? 'Minimum 10 characters' : 'Enter password'}
                    className="w-full px-3 py-2.5 text-sm border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white rounded-sm focus:outline-none focus:border-[#059669]"
                  />
                </div>

                {setupRequired && (
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">
                      Confirm Password
                    </label>
                    <input
                      type="password"
                      required
                      value={confirmPassInput}
                      onChange={(e) => setConfirmPassInput(e.target.value)}
                      className="w-full px-3 py-2.5 text-sm border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white rounded-sm focus:outline-none focus:border-[#059669]"
                    />
                  </div>
                )}

                <button
                  type="submit"
                  disabled={authBusy}
                  className="w-full py-3 bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold uppercase tracking-wider rounded-sm cursor-pointer disabled:opacity-60"
                >
                  {authBusy
                    ? 'Verifying...'
                    : setupRequired
                    ? 'Claim Admin Account & Enter'
                    : 'Sign In to Console'}
                </button>
              </>
            )}
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex overflow-hidden">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-[60] px-4 py-2.5 bg-slate-900 dark:bg-[#059669] text-white text-xs font-semibold rounded-sm shadow-lg">
          {toast}
        </div>
      )}

      {/* Left Sidebar (Desktop fixed, Mobile slide-over) */}
      <aside
        className={`${
          mobileNavOpen ? 'fixed inset-y-0 left-0 z-50 flex' : 'hidden lg:flex'
        } w-60 flex-col bg-[#07182E] text-slate-200 border-r border-slate-800 shrink-0`}
      >
        <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">
          <div>
            <div className="text-xs font-bold tracking-wider uppercase text-white">
              Demi Tech Ops
            </div>
            <div className="text-[11px] font-mono text-[#34d399] truncate">{adminUser}</div>
          </div>
          <button
            type="button"
            onClick={() => setMobileNavOpen(false)}
            className="lg:hidden p-1 text-slate-300 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileNavOpen(false);
                }}
                className={`w-full px-3 py-2.5 rounded-sm text-xs font-semibold flex items-center gap-2.5 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#059669] text-white'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-white/10 space-y-1">
          <button
            type="button"
            onClick={toggleTheme}
            className="w-full px-3 py-2 text-xs font-semibold text-slate-300 hover:bg-white/10 rounded-sm flex items-center gap-2 cursor-pointer"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full px-3 py-2 text-xs font-semibold text-rose-300 hover:bg-rose-500/20 rounded-sm flex items-center gap-2 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Bar */}
        <header className="h-14 px-4 sm:px-6 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="lg:hidden p-1.5 text-slate-600 dark:text-slate-300 cursor-pointer"
              aria-label="Open admin menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="truncate">
              <span className="text-xs font-mono text-slate-400">Operations / </span>
              <span className="text-sm font-bold text-slate-900 dark:text-white">
                {navItems.find((n) => n.id === activeTab)?.label}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void loadAllData()}
              className="px-2.5 py-1.5 text-xs font-semibold border border-slate-300 dark:border-slate-700 rounded-sm inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingData ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1.5 text-xs font-semibold bg-slate-900 dark:bg-slate-800 text-white rounded-sm inline-flex items-center gap-1 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>Close</span>
            </button>
          </div>
        </header>

        {/* Scrollable Workspace */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {/* Persistent Top KPI Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
            {[
              { label: 'Paid Consults (Month)', value: kpis.paidConsultsThisMonth },
              { label: 'Open Rescue Leads', value: kpis.openRescue },
              { label: 'Open Deployment Leads', value: kpis.openDeploy },
              { label: 'Published Guides', value: kpis.publishedGuides },
              {
                label: 'M-Pesa Revenue (KES)',
                value: `KES ${kpis.totalRevenueKes.toLocaleString()}`,
              },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-sm p-4"
              >
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {kpi.label}
                </div>
                <div className="mt-1.5 text-xl sm:text-2xl font-mono font-bold text-slate-900 dark:text-white tabular-nums">
                  {loadingData ? '—' : kpi.value}
                </div>
              </div>
            ))}
          </div>

          {/* Loading Skeleton */}
          {loadingData && (
            <div className="grid sm:grid-cols-3 gap-4 animate-pulse">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-24 bg-slate-200 dark:bg-slate-800 rounded-sm" />
              ))}
            </div>
          )}

          {/* OVERVIEW TAB */}
          {!loadingData && activeTab === 'overview' && (
            <div className="grid lg:grid-cols-12 gap-5">
              <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-sm p-5">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200 dark:border-slate-800">
                  <h3 className="text-sm font-bold">Recent Pipeline Activity</h3>
                  <button
                    type="button"
                    onClick={() => setActiveTab('pipeline')}
                    className="text-xs font-semibold text-[#059669] hover:underline cursor-pointer"
                  >
                    Open Pipeline
                  </button>
                </div>
                {unifiedLeads.length === 0 ? (
                  <p className="text-xs text-slate-500 py-6 text-center">
                    No enquiries or consultation bookings recorded yet.
                  </p>
                ) : (
                  <div className="divide-y divide-slate-100 dark:divide-slate-800">
                    {unifiedLeads.slice(0, 6).map((lead) => (
                      <div
                        key={`${lead.kind}:${lead.id}`}
                        className="py-2.5 flex items-center justify-between gap-3 text-xs"
                      >
                        <div className="min-w-0">
                          <div className="font-bold truncate">{lead.name}</div>
                          <div className="text-slate-500 truncate">
                            {lead.track} · {lead.region} · {lead.serviceLabel}
                          </div>
                        </div>
                        <span className="font-mono text-[11px] font-semibold text-[#059669] shrink-0">
                          {lead.stage}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-sm p-5 space-y-4">
                <h3 className="text-sm font-bold pb-3 border-b border-slate-200 dark:border-slate-800">
                  Revenue &amp; Content Summary
                </h3>
                <div className="space-y-2.5 text-xs font-mono">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Diagnostics Revenue</span>
                    <span className="font-bold tabular-nums">
                      KES {kpis.consultRevenue.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Field Guide Orders</span>
                    <span className="font-bold tabular-nums">
                      KES {kpis.guideRevenue.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-slate-200 dark:border-slate-800">
                    <span className="text-slate-500">Active Outcome Packages</span>
                    <span className="font-bold tabular-nums">
                      {services.filter((s) => s.active).length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Visible Proof Blocks</span>
                    <span className="font-bold tabular-nums">
                      {caseStudies.filter((c) => c.visible).length}
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveTab('knowledge')}
                    className="py-2 text-xs font-semibold border border-slate-300 dark:border-slate-700 rounded-sm cursor-pointer"
                  >
                    AI SEO Checklist
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('services')}
                    className="py-2 text-xs font-semibold bg-[#059669] text-white rounded-sm cursor-pointer"
                  >
                    Manage Packages
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* PIPELINE TAB */}
          {!loadingData && activeTab === 'pipeline' && (
            <div className="space-y-4">
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-sm p-4 flex flex-wrap gap-2.5 items-center">
                <div className="relative flex-1 min-w-[200px]">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search client, phone, M-Pesa ref..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-8 pr-3 py-2 text-xs border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 rounded-sm"
                  />
                </div>
                <select
                  value={trackFilter}
                  onChange={(e) => setTrackFilter(e.target.value as 'All' | EngagementTrack)}
                  className="px-2.5 py-2 text-xs border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 rounded-sm"
                >
                  <option value="All">All Tracks</option>
                  <option value="Rescue Existing">Rescue Existing</option>
                  <option value="New Deploy">New Deploy</option>
                </select>
                <select
                  value={regionFilter}
                  onChange={(e) => setRegionFilter(e.target.value as 'All' | ClientRegion)}
                  className="px-2.5 py-2 text-xs border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 rounded-sm"
                >
                  <option value="All">All Regions</option>
                  <option value="Kenya On-Site">Kenya On-Site</option>
                  <option value="Global Remote">Global Remote</option>
                </select>
                <select
                  value={payFilter}
                  onChange={(e) => setPayFilter(e.target.value as 'All' | PaymentStatus)}
                  className="px-2.5 py-2 text-xs border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 rounded-sm"
                >
                  <option value="All">All Payments</option>
                  <option value="Unpaid">Unpaid</option>
                  <option value="Paid Consultation">Paid Consultation</option>
                  <option value="Redeemed">Redeemed</option>
                </select>
                <select
                  value={stageFilter}
                  onChange={(e) => setStageFilter(e.target.value as 'All' | PipelineStage)}
                  className="px-2.5 py-2 text-xs border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 rounded-sm"
                >
                  <option value="All">All Stages</option>
                  <option value="New">New</option>
                  <option value="Discovery Paid">Discovery Paid</option>
                  <option value="Quoted">Quoted</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
                <button
                  type="button"
                  onClick={() =>
                    exportCsv(
                      filteredLeads.map((l) => ({
                        id: l.id,
                        kind: l.kind,
                        name: l.name,
                        phone: l.phone,
                        track: l.track,
                        region: l.region,
                        paymentStatus: l.paymentStatus,
                        stage: l.stage,
                        mpesaRef: l.mpesaRef,
                      })),
                      'demitech-pipeline.csv'
                    )
                  }
                  className="px-3 py-2 text-xs font-semibold border border-slate-300 dark:border-slate-700 rounded-sm inline-flex items-center gap-1 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>CSV</span>
                </button>
              </div>

              <div className="grid lg:grid-cols-12 gap-5">
                <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-sm overflow-x-auto">
                  {filteredLeads.length === 0 ? (
                    <div className="p-10 text-center text-xs text-slate-500">
                      No leads match your active filters.
                    </div>
                  ) : (
                    <table className="w-full text-left text-xs border-collapse">
                      <thead className="bg-slate-50 dark:bg-slate-950 text-[10px] font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200 dark:border-slate-800">
                        <tr>
                          <th className="py-2.5 px-3">Client</th>
                          <th className="py-2.5 px-3">Track / Region</th>
                          <th className="py-2.5 px-3">Payment</th>
                          <th className="py-2.5 px-3">Stage</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {filteredLeads.map((lead) => {
                          const key = `${lead.kind}:${lead.id}`;
                          const isSelected = selectedLead && `${selectedLead.kind}:${selectedLead.id}` === key;
                          return (
                            <tr
                              key={key}
                              onClick={() => setSelectedLeadKey(key)}
                              className={`cursor-pointer ${
                                isSelected
                                  ? 'bg-emerald-50 dark:bg-emerald-950/30'
                                  : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                              }`}
                            >
                              <td className="py-3 px-3">
                                <div className="font-bold text-slate-900 dark:text-white">
                                  {lead.name}
                                </div>
                                <div className="text-[11px] font-mono text-slate-500">
                                  {lead.id}
                                </div>
                              </td>
                              <td className="py-3 px-3">
                                <div className="font-semibold">{lead.track}</div>
                                <div className="text-[11px] text-slate-500">{lead.region}</div>
                              </td>
                              <td className="py-3 px-3 font-mono text-[11px]">
                                {lead.paymentStatus}
                              </td>
                              <td className="py-3 px-3 font-semibold text-[#059669]">
                                {lead.stage}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  )}
                </div>

                <div className="lg:col-span-5">
                  {!selectedLead ? (
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-sm p-8 text-center text-xs text-slate-500">
                      Select a lead to manage stage, M-Pesa ref, notes &amp; follow-up summary.
                    </div>
                  ) : (
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-sm p-5 space-y-4">
                      <div className="pb-3 border-b border-slate-200 dark:border-slate-800">
                        <div className="text-[10px] font-mono uppercase text-slate-500">
                          {selectedLead.kind} · {selectedLead.id}
                        </div>
                        <h3 className="text-base font-bold mt-0.5">{selectedLead.name}</h3>
                        <p className="text-xs text-slate-500">
                          {selectedLead.phone} · {selectedLead.email || 'No email'} · {selectedLead.location}
                        </p>
                      </div>

                      <div className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs rounded-sm">
                        <span className="font-bold block mb-1">{selectedLead.serviceLabel}</span>
                        <span className="text-slate-600 dark:text-slate-300">
                          {selectedLead.summary || 'No description provided.'}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        <div>
                          <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">
                            Stage
                          </label>
                          <select
                            className="w-full px-2.5 py-2 text-xs border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 rounded-sm"
                            value={selectedLead.stage}
                            onChange={(e) =>
                              void handleUpdateLead(selectedLead, { stage: e.target.value })
                            }
                          >
                            <option value="New">New</option>
                            <option value="Discovery Paid">Discovery Paid</option>
                            <option value="Quoted">Quoted</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">
                            Payment Status
                          </label>
                          <select
                            className="w-full px-2.5 py-2 text-xs border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 rounded-sm"
                            value={selectedLead.paymentStatus}
                            onChange={(e) =>
                              void handleUpdateLead(selectedLead, { paymentStatus: e.target.value })
                            }
                          >
                            <option value="Unpaid">Unpaid</option>
                            <option value="Paid Consultation">Paid Consultation</option>
                            <option value="Redeemed">Redeemed</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">
                          M-Pesa / Invoice Reference
                        </label>
                        <input
                          className="w-full px-2.5 py-2 text-xs font-mono border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 rounded-sm"
                          defaultValue={selectedLead.mpesaRef}
                          onBlur={(e) => {
                            const field =
                              selectedLead.kind === 'consultation' ? 'mpesaCode' : 'mpesaRef';
                            void handleUpdateLead(selectedLead, { [field]: e.target.value });
                          }}
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">
                          Internal Engineering Notes
                        </label>
                        <textarea
                          rows={2}
                          className="w-full px-2.5 py-2 text-xs border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 rounded-sm"
                          defaultValue={selectedLead.internalNotes}
                          onBlur={(e) =>
                            void handleUpdateLead(selectedLead, { internalNotes: e.target.value })
                          }
                        />
                      </div>

                      <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-2">
                        <button
                          type="button"
                          onClick={() => {
                            const msg = buildClientFollowUpSummary(selectedLead);
                            void handleUpdateLead(selectedLead, { followUpSummary: msg });
                            handleCopyText(msg, 'Follow-up summary');
                          }}
                          className="w-full py-2.5 text-xs font-bold bg-[#059669] hover:bg-[#047857] text-white rounded-sm inline-flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          {copiedId === 'Follow-up summary' ? (
                            <Check className="w-3.5 h-3.5" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                          <span>Generate &amp; Copy Client Follow-Up</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* SUPPORT DESK TAB */}
          {!loadingData && activeTab === 'tickets' && authToken && (
            <AdminSupportDeskView adminToken={authToken} />
          )}

          {/* ENTERPRISE & QUOTES TAB */}
          {!loadingData && activeTab === 'enterprise' && authToken && (
            <AdminEnterpriseView adminToken={authToken} />
          )}

          {/* SERVICES CMS TAB */}
          {!loadingData && activeTab === 'services' && (
            <ServicesCmsView services={services} onSaveAll={handleSaveServices} />
          )}

          {/* CASE STUDIES TAB */}
          {!loadingData && activeTab === 'cases' && (
            <CaseStudiesCmsView blocks={caseStudies} onSaveAll={handleSaveCaseStudies} />
          )}

          {/* KNOWLEDGE & AI SEO TAB */}
          {!loadingData && activeTab === 'knowledge' && (
            <KnowledgeSeoView
              items={knowledgeItems}
              settings={seoSettings}
              onSaveAll={handleSaveKnowledge}
              onCopy={handleCopyText}
            />
          )}

          {/* LEGACY SUBMISSIONS TAB */}
          {!loadingData && activeTab === 'submissions' && (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    ['proposals', `Proposals (${proposals.length})`],
                    ['partners', `Partners (${partners.length})`],
                    ['technicians', `Technicians (${technicians.length})`],
                    ['guides', `Guide Orders (${guideOrders.length})`],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setSubmissionSubTab(id)}
                    className={`px-3 py-1.5 text-xs font-semibold border rounded-sm cursor-pointer ${
                      submissionSubTab === id
                        ? 'bg-slate-900 text-white border-slate-900 dark:bg-[#059669]'
                        : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-sm p-4 overflow-x-auto text-xs">
                {submissionSubTab === 'proposals' &&
                  (proposals.length === 0 ? (
                    <p className="text-slate-500 py-6 text-center">No proposal requests yet.</p>
                  ) : (
                    <div className="divide-y divide-slate-200 dark:divide-slate-800">
                      {proposals.map((p) => (
                        <div key={p.id} className="py-3">
                          <div className="font-bold">
                            {p.organisation} — {p.contactPerson} ({p.division})
                          </div>
                          <div className="text-slate-500">
                            {p.phone} · {p.email} · {p.location}
                          </div>
                        </div>
                      ))}
                    </div>
                  ))}
                {submissionSubTab === 'partners' &&
                  (partners.length === 0 ? (
                    <p className="text-slate-500 py-6 text-center">No partner enquiries yet.</p>
                  ) : (
                    <div className="divide-y divide-slate-200 dark:divide-slate-800">
                      {partners.map((p) => (
                        <div key={p.id} className="py-3">
                          <div className="font-bold">
                            {p.organisation} — {p.partnershipCategory}
                          </div>
                          <div className="text-slate-500">
                            {p.contactPerson} · {p.email} · {p.country}
                          </div>
                        </div>
                      ))}
                    </div>
                  ))}
                {submissionSubTab === 'technicians' &&
                  (technicians.length === 0 ? (
                    <p className="text-slate-500 py-6 text-center">No technician applications yet.</p>
                  ) : (
                    <div className="divide-y divide-slate-200 dark:divide-slate-800">
                      {technicians.map((t) => (
                        <div key={t.id} className="py-3">
                          <div className="font-bold">
                            {t.fullName} — {t.county} ({t.town})
                          </div>
                          <div className="text-slate-500">
                            {t.phoneNumber} · {t.specialisations.join(', ')}
                          </div>
                        </div>
                      ))}
                    </div>
                  ))}
                {submissionSubTab === 'guides' &&
                  (guideOrders.length === 0 ? (
                    <p className="text-slate-500 py-6 text-center">No field guide orders yet.</p>
                  ) : (
                    <div className="divide-y divide-slate-200 dark:divide-slate-800">
                      {guideOrders.map((g) => (
                        <div key={g.id} className="py-3 flex justify-between gap-4">
                          <div>
                            <div className="font-bold">
                              {g.guideTitle} ({g.guideCode})
                            </div>
                            <div className="text-slate-500">
                              {g.buyerName} · {g.deliveryContact} · Ref: {g.mpesaRef}
                            </div>
                          </div>
                          <div className="font-mono font-bold tabular-nums">
                            KES {g.priceKes.toLocaleString()}
                          </div>
                        </div>
                      ))}
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* SEO & PRICING SETTINGS TAB */}
          {!loadingData && activeTab === 'settings' && (
            <SeoSettingsView settings={seoSettings} onSave={handleSaveSeoSettings} />
          )}
        </main>
      </div>
    </div>
  );
};

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  X,
  Users,
  CalendarCheck,
  Settings,
  Download,
  CheckCircle,
  RefreshCw,
  MessageSquare,
  Phone,
  Lock,
  LogOut,
  FileText,
  Briefcase,
  ShieldCheck,
  AlertTriangle,
  Layers,
  Plus,
  Trash2,
} from 'lucide-react';
import {
  getStoredApplications,
  getStoredConsultations,
  getStoredProposalRequests,
  getStoredInvestorEnquiries,
  getStoredCustomerEnquiries,
  getStoredPortfolioItems,
  savePortfolioItems,
  updateApplicationStatus,
  updateConsultationStatus,
  getAdminSettings,
  saveAdminSettings,
  AdminSettings,
} from '../utils/storage.ts';
import {
  TechnicianApplication,
  ConsultationBooking,
  EngineeringProposalRequest,
  InvestorEnquiry,
  CustomerEnquiry,
  ProjectItem,
} from '../types.ts';
import { KENYA_COUNTIES, SHOWCASE_PROJECTS } from '../data/content.ts';

interface AdminPortalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminPortalModal: React.FC<AdminPortalModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<
    'applications' | 'consultations' | 'proposals' | 'investors' | 'enquiries' | 'portfolio' | 'settings'
  >('enquiries');
  const [applications, setApplications] = useState<TechnicianApplication[]>([]);
  const [consultations, setConsultations] = useState<ConsultationBooking[]>([]);
  const [proposals, setProposals] = useState<EngineeringProposalRequest[]>([]);
  const [investorEnquiries, setInvestorEnquiries] = useState<InvestorEnquiry[]>([]);
  const [customerEnquiries, setCustomerEnquiries] = useState<CustomerEnquiry[]>([]);
  const [portfolioItems, setPortfolioItems] = useState<ProjectItem[]>([]);
  const [settings, setSettings] = useState<AdminSettings>(getAdminSettings());
  const [filterCounty, setFilterCounty] = useState<string>('All');
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [selectedApp, setSelectedApp] = useState<TechnicianApplication | null>(null);
  const [settingsSavedNotice, setSettingsSavedNotice] = useState(false);

  // Portfolio Item Creation Form
  const [newProjTitle, setNewProjTitle] = useState('');
  const [newProjCategory, setNewProjCategory] = useState<ProjectItem['category']>('Solar & Energy Management');
  const [newProjRecordType, setNewProjRecordType] = useState<ProjectItem['recordType']>('Verified Completed Project');
  const [newProjLocation, setNewProjLocation] = useState('Kisumu, Kenya');
  const [newProjClientType, setNewProjClientType] = useState('');
  const [newProjChallenge, setNewProjChallenge] = useState('');
  const [newProjSolution, setNewProjSolution] = useState('');
  const [newProjOutcome, setNewProjOutcome] = useState('');
  const [newProjEquipment, setNewProjEquipment] = useState('');
  const [portfolioNotice, setPortfolioNotice] = useState('');

  // Server-backed Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return Boolean(sessionStorage.getItem('demitech_admin_token'));
  });
  const [adminUser, setAdminUser] = useState<string>(() => {
    return sessionStorage.getItem('demitech_admin_user') || 'admin_demitech';
  });
  const [authUsername, setAuthUsername] = useState<string>('admin_demitech');
  const [authPassword, setAuthPassword] = useState<string>('');
  const [authError, setAuthError] = useState<string>('');
  const [isAuthenticating, setIsAuthenticating] = useState<boolean>(false);

  const refreshData = () => {
    setApplications(getStoredApplications());
    setConsultations(getStoredConsultations());
    setProposals(getStoredProposalRequests());
    setInvestorEnquiries(getStoredInvestorEnquiries());
    setCustomerEnquiries(getStoredCustomerEnquiries());
    setPortfolioItems(getStoredPortfolioItems());
    setSettings(getAdminSettings());
  };

  useEffect(() => {
    if (isOpen) {
      const token = sessionStorage.getItem('demitech_admin_token');
      if (token) {
        fetch('/api/admin/verify-session', {
          headers: { Authorization: `Bearer ${token}` },
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.authenticated) {
              setIsAuthenticated(true);
              setAdminUser(data.username || 'admin_demitech');
            } else {
              sessionStorage.removeItem('demitech_admin_token');
              setIsAuthenticated(false);
            }
          })
          .catch(() => {
            sessionStorage.removeItem('demitech_admin_token');
            setIsAuthenticated(false);
          });
      }
      refreshData();
    }
  }, [isOpen]);

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setIsAuthenticating(true);

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ username: authUsername, password: authPassword }),
      });

      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        setAuthError('Authentication endpoint returned an invalid response. Check backend server configuration.');
        return;
      }

      const data = await res.json();
      if (res.ok && data.success && data.token) {
        sessionStorage.setItem('demitech_admin_token', data.token);
        sessionStorage.setItem('demitech_admin_user', data.username);
        setIsAuthenticated(true);
        setAdminUser(data.username);
        setAuthPassword('');
        refreshData();
      } else {
        setAuthError(data.error || 'Authentication failed. Verify your credentials.');
      }
    } catch {
      setAuthError('Unable to reach server authentication service. Administrative login requires an active backend server.');
    } finally {
      setIsAuthenticating(false);
    }
  };

  const handleAdminLogout = async () => {
    const token = sessionStorage.getItem('demitech_admin_token');
    if (token) {
      try {
        await fetch('/api/admin/logout', {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` },
        });
      } catch {
        // Ignored
      }
    }
    sessionStorage.removeItem('demitech_admin_token');
    sessionStorage.removeItem('demitech_admin_user');
    setIsAuthenticated(false);
    setAuthPassword('');
  };

  if (!isOpen) return null;

  const handleUpdateAppStatus = (id: string, status: TechnicianApplication['status']) => {
    updateApplicationStatus(id, status);
    refreshData();
    if (selectedApp && selectedApp.id === id) {
      setSelectedApp({ ...selectedApp, status });
    }
  };

  const handleUpdateConsStatus = (id: string, status: ConsultationBooking['status']) => {
    updateConsultationStatus(id, status);
    refreshData();
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    saveAdminSettings(settings);
    setSettingsSavedNotice(true);
    setTimeout(() => setSettingsSavedNotice(false), 2500);
  };

  const handleAddPortfolioItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjTitle.trim() || !newProjChallenge.trim() || !newProjSolution.trim()) return;

    const categoryImages: Record<ProjectItem['category'], string> = {
      'Solar & Energy Management': '/assets/images/division_solar_energy_1794513113608.jpg',
      'Smart Homes & Automation': '/assets/images/division_smart_home_1794513113218.jpg',
      'Security & Surveillance': '/assets/images/security_cctv_deployment_1793582463628.jpg',
      'Enterprise Networks': '/assets/images/network_datacenter_racks_1793582464826.jpg',
      'Business Systems & Automation': '/assets/images/pos_retail_automation_1793582465220.jpg',
      'Electrical & Property Tech': '/assets/images/division_electrical_tech_1794513114834.jpg',
    };

    const equipmentList = newProjEquipment
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const newItem: ProjectItem = {
      id: `proj-${Date.now().toString().slice(-6)}`,
      title: newProjTitle.trim(),
      category: newProjCategory,
      recordType: newProjRecordType,
      location: newProjLocation.trim() || 'Kisumu, Kenya',
      clientType: newProjClientType.trim() || 'Commercial Client',
      challenge: newProjChallenge.trim(),
      solution: newProjSolution.trim(),
      specifications: ['Engineered to approved site specification', 'Tested & commissioned'],
      equipmentUsed: equipmentList.length > 0 ? equipmentList : undefined,
      outcome: newProjOutcome.trim() || 'Commissioned cleanly per agreed project scope.',
      image: categoryImages[newProjCategory],
      year: String(new Date().getFullYear()),
    };

    const updated = [newItem, ...portfolioItems];
    savePortfolioItems(updated);
    setPortfolioItems(updated);
    setNewProjTitle('');
    setNewProjClientType('');
    setNewProjChallenge('');
    setNewProjSolution('');
    setNewProjOutcome('');
    setNewProjEquipment('');
    setPortfolioNotice('Portfolio entry published to live showcase.');
    setTimeout(() => setPortfolioNotice(''), 3000);
  };

  const handleDeletePortfolioItem = (id: string) => {
    const updated = portfolioItems.filter((item) => item.id !== id);
    savePortfolioItems(updated);
    setPortfolioItems(updated);
  };

  const handleResetPortfolio = () => {
    savePortfolioItems(SHOWCASE_PROJECTS);
    setPortfolioItems(SHOWCASE_PROJECTS);
    setPortfolioNotice('Restored default reference showcase blueprints.');
    setTimeout(() => setPortfolioNotice(''), 3000);
  };

  const filteredApplications = applications.filter((app) => {
    const matchesCounty = filterCounty === 'All' || app.county === filterCounty;
    const matchesStatus = filterStatus === 'All' || app.status === filterStatus;
    return matchesCounty && matchesStatus;
  });

  const exportApplicationsCSV = () => {
    const headers = ['ID', 'Date', 'Name', 'Phone', 'Email', 'County', 'Town', 'Experience', 'Specialisations', 'Status'];
    const rows = applications.map((a) => [
      a.id,
      a.submittedAt,
      `"${a.fullName}"`,
      a.phoneNumber,
      a.email,
      a.county,
      `"${a.town}"`,
      a.yearsExperience,
      `"${a.specialisations.join(';')}"`,
      a.status,
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `DemiTech_Technicians_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!isAuthenticated) {
    return (
      <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
        <div className="bg-white max-w-md w-full border border-neutral-300 shadow-2xl overflow-hidden">
          <div className="bg-[#0A0A0A] text-white px-6 py-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-[#2DD4BF]" />
              <div>
                <div className="text-[10px] font-mono tracking-widest uppercase text-neutral-400">Restricted Operations</div>
                <h3 className="text-base font-extrabold text-white">Demi Tech Systems Console</h3>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-neutral-400 hover:text-white transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleAdminLogin} className="p-6 sm:p-8 space-y-5 bg-white">
            <div className="text-xs text-neutral-600 leading-relaxed">
              Server-verified administrative credentials are required. All authentication attempts are rate-limited and logged.
            </div>

            {authError && (
              <div className="p-3 bg-neutral-100 border border-black text-black text-xs flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 text-black mt-0.5" />
                <span>{authError}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-neutral-800 mb-1">
                Admin Username
              </label>
              <input
                type="text"
                required
                value={authUsername}
                onChange={(e) => setAuthUsername(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs font-mono border border-neutral-300 bg-white focus:border-[#0F766E] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-800 mb-1">
                Admin Password
              </label>
              <input
                type="password"
                required
                placeholder="••••••••••••"
                value={authPassword}
                onChange={(e) => setAuthPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs font-mono border border-neutral-300 bg-white focus:border-[#0F766E] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={isAuthenticating}
              className="w-full py-3 bg-black hover:bg-[#0F766E] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-colors disabled:opacity-50"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>{isAuthenticating ? 'Authenticating...' : 'Sign In to Operations Console'}</span>
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-white max-w-5xl w-full my-6 border border-neutral-300 shadow-2xl flex flex-col max-h-[90vh] overflow-hidden">
        {/* Top Header */}
        <div className="bg-[#0A0A0A] text-white px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono bg-[#0F766E] px-2 py-0.5 text-white">ADMIN OPS</span>
            <h3 className="text-base sm:text-lg font-extrabold tracking-tight">
              Demi Tech Operations &amp; Portfolio Console
            </h3>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-neutral-400 mr-2">
              <span>USER:</span>
              <span className="text-white font-bold">{adminUser}</span>
            </div>
            <button
              onClick={handleAdminLogout}
              className="px-2.5 py-1 text-xs font-bold text-neutral-300 hover:text-white bg-neutral-900 border border-neutral-700 flex items-center gap-1.5 transition-colors cursor-pointer"
              title="End Secure Session"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
            <button
              onClick={refreshData}
              className="p-1.5 text-neutral-400 hover:text-white transition-colors cursor-pointer"
              title="Refresh Records"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-neutral-400 hover:text-white transition-colors cursor-pointer"
              aria-label="Close Admin Modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-neutral-100 border-b border-neutral-200 px-6 py-2 flex items-center justify-between shrink-0 overflow-x-auto">
          <div className="flex items-center gap-1.5 min-w-max">
            <button
              onClick={() => setActiveTab('enquiries')}
              className={`px-3 py-1.5 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
                activeTab === 'enquiries'
                  ? 'bg-white text-black border border-neutral-300 shadow-sm'
                  : 'text-neutral-600 hover:text-black'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Project Enquiries ({customerEnquiries.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('consultations')}
              className={`px-3 py-1.5 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
                activeTab === 'consultations'
                  ? 'bg-white text-black border border-neutral-300 shadow-sm'
                  : 'text-neutral-600 hover:text-black'
              }`}
            >
              <CalendarCheck className="w-3.5 h-3.5" />
              <span>Consultations ({consultations.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('proposals')}
              className={`px-3 py-1.5 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
                activeTab === 'proposals'
                  ? 'bg-white text-black border border-neutral-300 shadow-sm'
                  : 'text-neutral-600 hover:text-black'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Proposals ({proposals.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('applications')}
              className={`px-3 py-1.5 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
                activeTab === 'applications'
                  ? 'bg-white text-black border border-neutral-300 shadow-sm'
                  : 'text-neutral-600 hover:text-black'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Technicians ({applications.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('investors')}
              className={`px-3 py-1.5 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
                activeTab === 'investors'
                  ? 'bg-white text-black border border-neutral-300 shadow-sm'
                  : 'text-neutral-600 hover:text-black'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>Partners ({investorEnquiries.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('portfolio')}
              className={`px-3 py-1.5 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
                activeTab === 'portfolio'
                  ? 'bg-white text-black border border-neutral-300 shadow-sm'
                  : 'text-neutral-600 hover:text-black'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Portfolio Manager ({portfolioItems.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              className={`px-3 py-1.5 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
                activeTab === 'settings'
                  ? 'bg-white text-black border border-neutral-300 shadow-sm'
                  : 'text-neutral-600 hover:text-black'
              }`}
            >
              <Settings className="w-3.5 h-3.5" />
              <span>Fee Settings</span>
            </button>
          </div>

          {activeTab === 'applications' && (
            <button
              onClick={exportApplicationsCSV}
              className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-neutral-700 hover:text-black px-3 py-1 bg-white border border-neutral-300 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
          )}
        </div>

        {/* Tab Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {/* TAB 1: APPLICATIONS */}
          {activeTab === 'applications' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-4 p-3 bg-neutral-50 border border-neutral-200 text-xs">
                <div>
                  <span className="font-bold text-neutral-700 mr-2">County:</span>
                  <select
                    value={filterCounty}
                    onChange={(e) => setFilterCounty(e.target.value)}
                    className="px-2 py-1 bg-white border border-neutral-300 text-xs"
                  >
                    <option value="All">All Counties</option>
                    {KENYA_COUNTIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <span className="font-bold text-neutral-700 mr-2">Status:</span>
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="px-2 py-1 bg-white border border-neutral-300 text-xs"
                  >
                    <option value="All">All Statuses</option>
                    <option value="Received">Received</option>
                    <option value="Under Verification">Under Verification</option>
                    <option value="Shortlisted">Shortlisted</option>
                    <option value="Onboarded">Onboarded</option>
                  </select>
                </div>

                <div className="ml-auto text-neutral-500 font-mono text-[11px]">
                  Showing {filteredApplications.length} of {applications.length} applications
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 space-y-3">
                  {filteredApplications.length === 0 ? (
                    <div className="p-8 text-center text-xs text-neutral-500 bg-neutral-50 border border-neutral-200">
                      No technician applications recorded yet.
                    </div>
                  ) : (
                    filteredApplications.map((app) => {
                      const isSelected = selectedApp?.id === app.id;
                      return (
                        <div
                          key={app.id}
                          onClick={() => setSelectedApp(app)}
                          className={`p-4 border transition-all cursor-pointer ${
                            isSelected
                              ? 'border-black bg-neutral-50 ring-1 ring-black'
                              : 'border-neutral-200 bg-white hover:border-neutral-400'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="font-bold text-sm text-black">{app.fullName}</span>
                            <span className="text-[10px] font-mono px-2 py-0.5 bg-neutral-200 text-neutral-800">
                              {app.status}
                            </span>
                          </div>
                          <div className="text-xs text-neutral-600 mb-2 font-mono">
                            {app.town}, {app.county} · {app.yearsExperience} · {app.phoneNumber}
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                <div className="lg:col-span-5 bg-neutral-50 border border-neutral-300 p-5">
                  {selectedApp ? (
                    <div className="space-y-4 text-xs">
                      <div className="border-b border-neutral-200 pb-3">
                        <div className="text-[10px] font-mono text-neutral-400 uppercase">
                          Candidate Details ({selectedApp.id})
                        </div>
                        <h4 className="text-base font-bold text-black">{selectedApp.fullName}</h4>
                        <div className="text-neutral-600 font-mono mt-0.5">
                          {selectedApp.town}, {selectedApp.county}
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <a
                          href={`tel:${selectedApp.phoneNumber}`}
                          className="px-2.5 py-1.5 bg-white border border-neutral-300 text-black font-semibold flex items-center gap-1.5 hover:bg-neutral-100"
                        >
                          <Phone className="w-3 h-3" />
                          <span>{selectedApp.phoneNumber}</span>
                        </a>
                        <a
                          href={`https://wa.me/${selectedApp.phoneNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                            `Hello ${selectedApp.fullName}, Demi Tech Solutions is reviewing your technician application.`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2.5 py-1.5 bg-black text-white font-semibold flex items-center gap-1.5 hover:bg-neutral-800"
                        >
                          <MessageSquare className="w-3 h-3" />
                          <span>WhatsApp</span>
                        </a>
                      </div>

                      <div>
                        <span className="font-bold text-neutral-800 block mb-1">Specialisations:</span>
                        <div className="p-2 bg-white border border-neutral-200 text-neutral-700">
                          {selectedApp.specialisations.join(', ')}
                        </div>
                      </div>

                      <div>
                        <span className="font-bold text-neutral-800 block mb-1">Previous Experience:</span>
                        <p className="p-2 bg-white border border-neutral-200 text-neutral-700 leading-relaxed">
                          {selectedApp.previousExperience}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-neutral-200">
                        <span className="font-bold text-neutral-800 block mb-2">Update Status:</span>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            onClick={() => handleUpdateAppStatus(selectedApp.id, 'Under Verification')}
                            className="px-2 py-1.5 text-[11px] font-bold bg-white border border-neutral-300 hover:bg-neutral-100 cursor-pointer"
                          >
                            Mark Verifying
                          </button>
                          <button
                            onClick={() => handleUpdateAppStatus(selectedApp.id, 'Shortlisted')}
                            className="px-2 py-1.5 text-[11px] font-bold bg-white border border-neutral-300 hover:bg-neutral-100 cursor-pointer"
                          >
                            Mark Shortlisted
                          </button>
                          <button
                            onClick={() => handleUpdateAppStatus(selectedApp.id, 'Onboarded')}
                            className="px-2 py-1.5 text-[11px] font-bold bg-[#0F766E] text-white hover:bg-[#115E59] col-span-2 cursor-pointer"
                          >
                            Approve &amp; Onboard into Network
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="py-16 text-center text-xs text-neutral-500">
                      Select a technician profile on the left to review details.
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: CONSULTATIONS */}
          {activeTab === 'consultations' && (
            <div className="space-y-4">
              <div className="divide-y divide-neutral-200 border border-neutral-200">
                {consultations.length === 0 ? (
                  <div className="p-8 text-center text-xs text-neutral-500">
                    No consultation bookings recorded yet.
                  </div>
                ) : (
                  consultations.map((item) => (
                    <div key={item.id} className="p-5 bg-white space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <div className="text-[11px] font-mono text-neutral-400">
                            {item.id} · {item.createdAt}
                          </div>
                          <h4 className="text-base font-bold text-black">
                            {item.fullName} · {item.organization}
                          </h4>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-bold bg-neutral-100 px-2.5 py-1 border border-neutral-300 text-black">
                            KES {item.consultationFee.toLocaleString()}
                          </span>
                          <span className={`text-[11px] font-bold px-2 py-0.5 ${
                            item.status === 'Confirmed' ? 'bg-[#0F766E] text-white' : 'bg-neutral-200 text-neutral-800'
                          }`}>
                            {item.status}
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono text-neutral-600">
                        <div><strong>Phone:</strong> {item.phoneNumber}</div>
                        <div><strong>Location:</strong> {item.location}</div>
                        <div><strong>M-Pesa Code:</strong> {item.mpesaCode}</div>
                      </div>

                      <div className="p-3 bg-neutral-50 border border-neutral-200 text-xs text-neutral-700">
                        <strong>Division ({item.solutionType}):</strong> {item.projectDescription}
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <div className="text-xs text-neutral-500">
                          Method: <strong>{item.consultationMethod}</strong>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleUpdateConsStatus(item.id, 'Confirmed')}
                            className="px-3 py-1 text-xs font-semibold bg-black text-white hover:bg-neutral-800 cursor-pointer"
                          >
                            Mark Confirmed
                          </button>
                          <button
                            onClick={() => handleUpdateConsStatus(item.id, 'Completed')}
                            className="px-3 py-1 text-xs font-semibold bg-neutral-200 text-black hover:bg-neutral-300 cursor-pointer"
                          >
                            Mark Completed
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 3: PROPOSALS */}
          {activeTab === 'proposals' && (
            <div className="divide-y divide-neutral-200 border border-neutral-200">
              {proposals.length === 0 ? (
                <div className="p-8 text-center text-xs text-neutral-500">
                  No engineering proposal requests submitted yet.
                </div>
              ) : (
                proposals.map((item) => (
                  <div key={item.id} className="p-4 sm:p-5 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="text-[11px] font-mono text-neutral-500">
                          {item.id} · {new Date(item.submittedAt).toLocaleDateString()}
                        </div>
                        <h4 className="text-base font-bold text-black">{item.organisation}</h4>
                        <div className="text-xs text-neutral-600">
                          {item.contactPerson} · {item.location}
                        </div>
                      </div>
                      <span className="text-[11px] font-bold px-2 py-0.5 bg-black text-white">
                        {item.status}
                      </span>
                    </div>
                    <div className="text-xs text-neutral-700 bg-neutral-50 p-3 border border-neutral-200">
                      <div><strong>Division:</strong> {item.division}</div>
                      <div><strong>Scope:</strong> {item.estimatedScope} · <strong>Timeline:</strong> {item.expectedTimeline}</div>
                      <div className="mt-1">{item.projectDescription}</div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* TAB 4: PARTNERS / INVESTORS */}
          {activeTab === 'investors' && (
            <div className="divide-y divide-neutral-200 border border-neutral-200">
              {investorEnquiries.length === 0 ? (
                <div className="p-8 text-center text-xs text-neutral-500">
                  No strategic partner enquiries logged yet.
                </div>
              ) : (
                investorEnquiries.map((item) => (
                  <div key={item.id} className="p-4 sm:p-5 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="text-[11px] font-mono text-neutral-500">
                          {item.id} · {item.partnershipCategory}
                        </div>
                        <h4 className="text-base font-bold text-black">
                          {item.organisation} ({item.country})
                        </h4>
                        <div className="text-xs text-neutral-600">
                          {item.contactPerson} · {item.email}
                        </div>
                      </div>
                    </div>
                    <div className="p-3 bg-neutral-50 border border-neutral-200 text-xs text-neutral-700">
                      {item.message}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* TAB 5: PROJECT ENQUIRIES */}
          {activeTab === 'enquiries' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="text-xs text-neutral-600">
                  Structured enquiries captured across homepage, division pages, and contact desk.
                </div>
                <div className="text-xs font-mono text-neutral-500 font-bold">
                  Total Enquiries: {customerEnquiries.length}
                </div>
              </div>

              <div className="divide-y divide-neutral-200 border border-neutral-200">
                {customerEnquiries.length === 0 ? (
                  <div className="p-8 text-center text-xs text-neutral-500">
                    No project enquiries captured yet in this browser session.
                  </div>
                ) : (
                  customerEnquiries.map((item) => (
                    <div key={item.id} className="p-4 sm:p-5 hover:bg-neutral-50 transition-colors space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <div className="text-[11px] font-mono text-neutral-500">
                            REF: {item.id} · {item.submittedAt} {item.sourcePage ? `· Source: ${item.sourcePage}` : ''}
                          </div>
                          <h4 className="text-base font-bold text-black">
                            {item.name} {item.company ? `— ${item.company}` : ''}
                          </h4>
                          <div className="text-xs text-neutral-600">
                            {item.projectLocation || item.county} · Phone:{' '}
                            <a href={`tel:${item.phone}`} className="font-bold underline text-black">
                              {item.phone}
                            </a>
                            {item.email && ` · ${item.email}`}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {item.projectType && (
                            <span className="text-[11px] font-mono px-2 py-0.5 bg-neutral-100 border border-neutral-300 text-black">
                              {item.projectType}
                            </span>
                          )}
                          <span className="text-[11px] font-bold px-2 py-0.5 bg-[#0F766E] text-white">
                            {item.status}
                          </span>
                        </div>
                      </div>

                      {item.enquiryTypes && item.enquiryTypes.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {item.enquiryTypes.map((etype, idx) => (
                            <span key={idx} className="text-[10px] font-mono px-2 py-0.5 bg-[#F0FDFA] border border-[#0F766E] text-[#0F766E]">
                              {etype}
                            </span>
                          ))}
                        </div>
                      )}

                      {item.procurementMeta && (
                        <div className="p-3 bg-white border border-neutral-300 text-xs font-mono text-neutral-700 space-y-1">
                          <div><strong>Sourcing Category:</strong> {item.procurementMeta.category}</div>
                          {item.procurementMeta.quantity && <div><strong>Quantity / Scale:</strong> {item.procurementMeta.quantity}</div>}
                          {item.procurementMeta.intendedApplication && <div><strong>Application:</strong> {item.procurementMeta.intendedApplication}</div>}
                          {item.procurementMeta.unsureGuidance && <div><strong>Guidance Flag:</strong> Client requested advisor hardware selection</div>}
                          {item.procurementMeta.attachmentNote && <div><strong>Reference Spec / Attachment Note:</strong> {item.procurementMeta.attachmentNote}</div>}
                        </div>
                      )}

                      {item.servicesRequired && item.servicesRequired.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {item.servicesRequired.map((srv, idx) => (
                            <span key={idx} className="text-[10px] font-mono px-2 py-0.5 bg-neutral-200 text-black">
                              {srv}
                            </span>
                          ))}
                        </div>
                      )}

                      {(item.estimatedBudget || item.projectTimeline) && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-neutral-600">
                          {item.estimatedBudget && <div><strong>Budget:</strong> {item.estimatedBudget}</div>}
                          {item.projectTimeline && <div><strong>Timeline:</strong> {item.projectTimeline}</div>}
                        </div>
                      )}

                      <div className="p-3 bg-neutral-50 border border-neutral-200 text-xs text-neutral-700">
                        <strong>Project Details:</strong>
                        <p className="mt-1 leading-relaxed">{item.message}</p>
                      </div>

                      <div className="flex items-center gap-3 pt-1">
                        <a
                          href={`https://wa.me/${item.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                            `Hello ${item.name}, thank you for contacting Demi Tech Solutions regarding your enquiry (${item.id}).`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-bold text-[#0F766E] underline flex items-center gap-1"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>Respond on WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 6: PORTFOLIO SHOWCASE MANAGER */}
          {activeTab === 'portfolio' && (
            <div className="space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-200 pb-4">
                <div>
                  <h4 className="text-sm font-bold text-black">
                    Manage Project Showcase &amp; Verified Case Studies
                  </h4>
                  <p className="text-xs text-neutral-600 mt-0.5">
                    Publish real verified installations alongside Demonstration Architecture blueprints without unverified statistics.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleResetPortfolio}
                  className="px-3 py-1.5 text-xs font-semibold border border-neutral-300 bg-white hover:bg-neutral-100 text-black cursor-pointer self-start"
                >
                  Reset to Default Blueprints
                </button>
              </div>

              {portfolioNotice && (
                <div className="p-3 bg-neutral-900 text-white text-xs font-mono flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#2DD4BF]" />
                  <span>{portfolioNotice}</span>
                </div>
              )}

              {/* Add Portfolio Entry Form */}
              <form onSubmit={handleAddPortfolioItem} className="p-5 bg-neutral-50 border border-neutral-200 space-y-4">
                <div className="text-xs font-mono uppercase tracking-wider text-[#0F766E] font-bold flex items-center gap-1.5">
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Verified Project or Reference Architecture</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-black mb-1">Project Title *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 15kW Hybrid Solar & LiFePO4 Bank — Milimani"
                      value={newProjTitle}
                      onChange={(e) => setNewProjTitle(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-neutral-300 bg-white focus:border-[#0F766E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-black mb-1">Record Type *</label>
                    <select
                      value={newProjRecordType}
                      onChange={(e) => setNewProjRecordType(e.target.value as ProjectItem['recordType'])}
                      className="w-full px-3 py-2 text-xs border border-neutral-300 bg-white focus:border-[#0F766E] focus:outline-none"
                    >
                      <option value="Verified Completed Project">Verified Completed Project</option>
                      <option value="Demonstration Architecture">Demonstration Architecture</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-black mb-1">Engineering Division *</label>
                    <select
                      value={newProjCategory}
                      onChange={(e) => setNewProjCategory(e.target.value as ProjectItem['category'])}
                      className="w-full px-3 py-2 text-xs border border-neutral-300 bg-white focus:border-[#0F766E] focus:outline-none"
                    >
                      <option value="Solar & Energy Management">Solar &amp; Energy Management</option>
                      <option value="Smart Homes & Automation">Smart Homes &amp; Automation</option>
                      <option value="Security & Surveillance">Security &amp; Surveillance</option>
                      <option value="Enterprise Networks">Enterprise Networks</option>
                      <option value="Business Systems & Automation">Business Systems &amp; Automation</option>
                      <option value="Electrical & Property Tech">Electrical &amp; Property Tech</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-black mb-1">Location</label>
                    <input
                      type="text"
                      placeholder="e.g. Kisumu, Kenya"
                      value={newProjLocation}
                      onChange={(e) => setNewProjLocation(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-neutral-300 bg-white focus:border-[#0F766E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-black mb-1">Client / Sector</label>
                    <input
                      type="text"
                      placeholder="e.g. Private Residence / Medical Clinic"
                      value={newProjClientType}
                      onChange={(e) => setNewProjClientType(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-neutral-300 bg-white focus:border-[#0F766E] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-black mb-1">Site Challenge *</label>
                    <textarea
                      required
                      rows={2}
                      value={newProjChallenge}
                      onChange={(e) => setNewProjChallenge(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-neutral-300 bg-white focus:border-[#0F766E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-black mb-1">Delivered Architecture / Solution *</label>
                    <textarea
                      required
                      rows={2}
                      value={newProjSolution}
                      onChange={(e) => setNewProjSolution(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-neutral-300 bg-white focus:border-[#0F766E] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-black mb-1">Verified Outcome Summary</label>
                  <input
                    type="text"
                    placeholder="e.g. Commissioned with isolated backup circuits and remote monitoring handover."
                    value={newProjOutcome}
                    onChange={(e) => setNewProjOutcome(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-neutral-300 bg-white focus:border-[#0F766E] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-black mb-1">Verified Equipment Used (Optional, comma-separated)</label>
                  <input
                    type="text"
                    placeholder="e.g. Hybrid Inverter, LiFePO4 Battery Bank, Surge Protection Device"
                    value={newProjEquipment}
                    onChange={(e) => setNewProjEquipment(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-neutral-300 bg-white focus:border-[#0F766E] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider bg-black hover:bg-[#0F766E] text-white cursor-pointer"
                >
                  Publish to Portfolio Showcase
                </button>
              </form>

              {/* Current Showcase List */}
              <div className="space-y-3">
                {portfolioItems.map((proj) => (
                  <div
                    key={proj.id}
                    className="p-4 bg-white border border-neutral-200 flex items-start justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-[10px] font-mono mb-1">
                        <span className={proj.recordType === 'Verified Completed Project' ? 'text-[#0F766E] font-bold' : 'text-neutral-500'}>
                          {proj.recordType}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="text-neutral-500">{proj.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-neutral-400">{proj.location}</span>
                      </div>
                      <div className="text-sm font-bold text-black">{proj.title}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeletePortfolioItem(proj.id)}
                      className="p-1.5 text-neutral-400 hover:text-black cursor-pointer shrink-0"
                      title="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 7: FEE SETTINGS */}
          {activeTab === 'settings' && (
            <form onSubmit={handleSaveSettings} className="max-w-xl space-y-6">
              <div>
                <h4 className="text-sm font-bold text-black mb-1">
                  Configurable Indicative Consultation Fees (KES)
                </h4>
                <p className="text-xs text-neutral-500 mb-4">
                  Adjust displayed remote and scheduled assessment rates. M-Pesa Daraja API keys are configured securely in server environment variables (.env / cPanel).
                </p>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-neutral-700 mb-1">
                      Remote Technical Consultation Fee (KES):
                    </label>
                    <input
                      type="number"
                      value={settings.consultationFeeRemote}
                      onChange={(e) => setSettings({ ...settings, consultationFeeRemote: Number(e.target.value) })}
                      className="w-full px-3 py-2 text-xs font-mono border border-neutral-300 focus:border-[#0F766E] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-neutral-700 mb-1">
                      On-Site Assessment Fee – Kisumu &amp; Environs (KES):
                    </label>
                    <input
                      type="number"
                      value={settings.consultationFeeLocal}
                      onChange={(e) => setSettings({ ...settings, consultationFeeLocal: Number(e.target.value) })}
                      className="w-full px-3 py-2 text-xs font-mono border border-neutral-300 focus:border-[#0F766E] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-neutral-700 mb-1">
                      Regional On-Site Assessment Fee – Western Kenya / Regional (KES):
                    </label>
                    <input
                      type="number"
                      value={settings.consultationFeeRegional}
                      onChange={(e) => setSettings({ ...settings, consultationFeeRegional: Number(e.target.value) })}
                      className="w-full px-3 py-2 text-xs font-mono border border-neutral-300 focus:border-[#0F766E] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-neutral-700 mb-1">
                      M-Pesa Buy Goods Till Number:
                    </label>
                    <input
                      type="text"
                      value={settings.mpesaTill}
                      onChange={(e) => setSettings({ ...settings, mpesaTill: e.target.value })}
                      className="w-full px-3 py-2 text-xs font-mono border border-neutral-300 focus:border-[#0F766E] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {settingsSavedNotice && (
                <div className="p-3 bg-neutral-900 text-white text-xs font-mono flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#2DD4BF]" />
                  <span>Consultation settings updated successfully.</span>
                </div>
              )}

              <button
                type="submit"
                className="px-6 py-3 text-xs font-bold tracking-wider text-white bg-black hover:bg-[#0F766E] transition-colors cursor-pointer"
              >
                SAVE CONFIGURATION
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

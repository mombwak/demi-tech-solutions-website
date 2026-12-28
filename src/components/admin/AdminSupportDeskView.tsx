/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import {
  LifeBuoy,
  RefreshCw,
  CheckCircle2,
  Building2,
  Handshake,
  Calculator,
  Clock,
  ShieldCheck,
  AlertCircle,
  Plus,
} from 'lucide-react';
import {
  ContractorRegistration,
  PartnershipEnquiry,
  QuotationRequest,
  SupportTicket,
  SupportTicketStatus,
} from '../../types.ts';
import { AUTOMATION_WORKFLOWS } from '../../data/enterpriseContent.ts';

interface AdminSupportDeskViewProps {
  adminToken: string;
}

const TICKET_STATUSES: SupportTicketStatus[] = [
  'New',
  'Triaged',
  'Awaiting Customer Approval',
  'In Progress',
  'Escalated to On-Site',
  'Resolved',
  'Closed',
];

export const AdminSupportDeskView: React.FC<AdminSupportDeskViewProps> = ({ adminToken }) => {
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [feedbackMsg, setFeedbackMsg] = useState('');

  // Edit form fields
  const [status, setStatus] = useState<SupportTicketStatus>('New');
  const [assignedTechnician, setAssignedTechnician] = useState('');
  const [diagnosis, setDiagnosis] = useState('');
  const [workPerformed, setWorkPerformed] = useState('');
  const [materialsUsed, setMaterialsUsed] = useState('');
  const [invoiceAmountKes, setInvoiceAmountKes] = useState('');
  const [invoiceStatus, setInvoiceStatus] = useState<'Not Prepared' | 'Draft' | 'Issued' | 'Paid'>('Not Prepared');
  const [escalateOnsite, setEscalateOnsite] = useState(false);

  // Session log entry fields
  const [logTechId, setLogTechId] = useState('');
  const [logTechName, setLogTechName] = useState('');
  const [logScope, setLogScope] = useState('');
  const [logSummary, setLogSummary] = useState('');
  const [logApproved, setLogApproved] = useState(true);

  const selectedTicket = tickets.find((t) => t.id === selectedId) || null;

  const fetchTickets = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/admin/support-tickets', {
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (!res.ok) throw new Error('Unable to load support tickets.');
      const data = await res.json();
      const list = Array.isArray(data.tickets) ? data.tickets : [];
      setTickets(list);
      if (!selectedId && list.length > 0) {
        selectTicket(list[0]);
      } else if (selectedId) {
        const refreshed = list.find((item: SupportTicket) => item.id === selectedId);
        if (refreshed) selectTicket(refreshed);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch tickets.');
    } finally {
      setLoading(false);
    }
  };

  const selectTicket = (t: SupportTicket) => {
    setSelectedId(t.id);
    setStatus(t.status);
    setAssignedTechnician(t.assignedTechnician || '');
    setDiagnosis(t.diagnosis || '');
    setWorkPerformed(t.workPerformed || '');
    setMaterialsUsed(t.materialsUsed || '');
    setInvoiceAmountKes(t.invoiceAmountKes ? String(t.invoiceAmountKes) : '');
    setInvoiceStatus(t.invoiceStatus || 'Not Prepared');
    setEscalateOnsite(Boolean(t.escalateOnsite));
    setFeedbackMsg('');
  };

  useEffect(() => {
    fetchTickets();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [adminToken]);

  const handleSaveTicket = async (includeSessionLog = false) => {
    if (!selectedTicket) return;
    setSaving(true);
    setError('');
    setFeedbackMsg('');
    try {
      const payload: Record<string, unknown> = {
        status,
        assignedTechnician,
        diagnosis,
        workPerformed,
        materialsUsed,
        invoiceAmountKes: invoiceAmountKes ? Number(invoiceAmountKes) : undefined,
        invoiceStatus,
        escalateOnsite,
      };
      if (includeSessionLog) {
        if (!logTechName.trim() || !logScope.trim() || !logSummary.trim()) {
          setError('Enter technician name, scope, and session work summary to add a session log.');
          setSaving(false);
          return;
        }
        payload.newSessionLog = {
          technicianId: logTechId.trim() || 'DTS-ENG',
          technicianName: logTechName.trim(),
          scope: logScope.trim(),
          workSummary: logSummary.trim(),
          customerApproved: logApproved,
        };
      }

      const res = await fetch(`/api/admin/support-tickets/${encodeURIComponent(selectedTicket.id)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Failed to update support ticket.');
      const data = await res.json();
      const updated = data.ticket as SupportTicket;
      setTickets((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
      if (includeSessionLog) {
        setLogScope('');
        setLogSummary('');
      }
      setFeedbackMsg(`Ticket ${updated.id} updated.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Update failed.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 pb-4">
        <div>
          <h3 className="text-lg font-semibold text-zinc-950 flex items-center gap-2">
            <LifeBuoy className="w-5 h-5 text-teal-700" />
            Technical Support Desk ({tickets.length})
          </h3>
          <p className="text-xs text-zinc-500 mt-0.5">
            Assign technicians, record diagnosis, log authorised remote sessions, prepare billing, and close tickets.
          </p>
        </div>
        <button
          type="button"
          onClick={fetchTickets}
          disabled={loading}
          className="inline-flex items-center gap-1.5 px-3 py-2 border border-zinc-300 text-xs font-semibold hover:border-zinc-950 transition-colors"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 p-3 text-xs text-red-800 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          {error}
        </div>
      )}

      {feedbackMsg && (
        <div className="bg-teal-50 border border-teal-200 p-3 text-xs text-teal-900 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          {feedbackMsg}
        </div>
      )}

      {tickets.length === 0 ? (
        <div className="border border-dashed border-zinc-300 p-10 text-center text-sm text-zinc-500">
          No support tickets submitted yet. New tickets from <span className="font-mono">/support/</span> will appear here.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 space-y-2 max-h-[640px] overflow-y-auto pr-1">
            {tickets.map((t) => {
              const active = t.id === selectedId;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => selectTicket(t)}
                  className={`w-full text-left border p-3.5 transition-colors ${
                    active ? 'border-zinc-950 bg-zinc-950 text-white' : 'border-zinc-200 bg-white hover:border-zinc-500'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className={`font-mono text-[11px] font-semibold ${active ? 'text-teal-300' : 'text-teal-800'}`}>
                      {t.id}
                    </span>
                    <span className={`text-[10px] font-semibold uppercase tracking-wider ${active ? 'text-zinc-300' : 'text-zinc-500'}`}>
                      {t.status}
                    </span>
                  </div>
                  <div className="text-sm font-semibold truncate">{t.customerName}</div>
                  <div className={`text-xs truncate mt-0.5 ${active ? 'text-zinc-300' : 'text-zinc-600'}`}>
                    {t.category} · {t.urgency}
                  </div>
                </button>
              );
            })}
          </div>

          {selectedTicket && (
            <div className="lg:col-span-8 border border-zinc-200 bg-white p-5 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-zinc-100 pb-4">
                <div>
                  <div className="font-mono text-xs text-teal-800 font-semibold">{selectedTicket.id}</div>
                  <h4 className="text-xl font-semibold text-zinc-950 mt-0.5">{selectedTicket.customerName}</h4>
                  <p className="text-xs text-zinc-600 mt-1">
                    {selectedTicket.company ? `${selectedTicket.company} · ` : ''}
                    {selectedTicket.phone} · {selectedTicket.email} · Prefers {selectedTicket.preferredContact}
                  </p>
                </div>
                <div className="text-right text-xs text-zinc-500">
                  <div>{selectedTicket.category}</div>
                  <div className="font-semibold text-zinc-900 mt-0.5">{selectedTicket.urgency} Priority</div>
                  <div className="mt-0.5">
                    Remote Consent: <span className="font-semibold">{selectedTicket.remoteConsent ? 'Yes' : 'No'}</span>
                  </div>
                </div>
              </div>

              <div className="bg-zinc-50 border border-zinc-200 p-4 text-xs text-zinc-700 space-y-1.5">
                <div><span className="font-semibold text-zinc-900">Device:</span> {selectedTicket.deviceInfo}</div>
                <div><span className="font-semibold text-zinc-900">Description:</span> {selectedTicket.problemDescription}</div>
                <div><span className="font-semibold text-zinc-900">Unattended Access:</span> Disabled by default</div>
                {selectedTicket.screenshotDataUrl && (
                  <div className="pt-2">
                    <div className="font-semibold text-zinc-900 mb-1">Attached Screenshot ({selectedTicket.screenshotName || 'image'})</div>
                    <img
                      src={selectedTicket.screenshotDataUrl}
                      alt="Customer submitted error screenshot"
                      className="max-h-48 border border-zinc-300 bg-white"
                    />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block text-xs">
                  <span className="font-semibold text-zinc-700 block mb-1">Ticket Status</span>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as SupportTicketStatus)}
                    className="w-full border border-zinc-300 px-3 py-2 text-sm bg-white"
                  >
                    {TICKET_STATUSES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </label>

                <label className="block text-xs">
                  <span className="font-semibold text-zinc-700 block mb-1">Assigned Technician</span>
                  <input
                    type="text"
                    value={assignedTechnician}
                    onChange={(e) => setAssignedTechnician(e.target.value)}
                    placeholder="e.g. Engineer Name (ID)"
                    className="w-full border border-zinc-300 px-3 py-2 text-sm"
                  />
                </label>

                <label className="block text-xs sm:col-span-2">
                  <span className="font-semibold text-zinc-700 block mb-1">Technical Diagnosis</span>
                  <textarea
                    rows={2}
                    value={diagnosis}
                    onChange={(e) => setDiagnosis(e.target.value)}
                    className="w-full border border-zinc-300 px-3 py-2 text-sm"
                  />
                </label>

                <label className="block text-xs sm:col-span-2">
                  <span className="font-semibold text-zinc-700 block mb-1">Work Performed</span>
                  <textarea
                    rows={2}
                    value={workPerformed}
                    onChange={(e) => setWorkPerformed(e.target.value)}
                    className="w-full border border-zinc-300 px-3 py-2 text-sm"
                  />
                </label>

                <label className="block text-xs">
                  <span className="font-semibold text-zinc-700 block mb-1">Materials / Parts Used</span>
                  <input
                    type="text"
                    value={materialsUsed}
                    onChange={(e) => setMaterialsUsed(e.target.value)}
                    className="w-full border border-zinc-300 px-3 py-2 text-sm"
                  />
                </label>

                <div className="grid grid-cols-2 gap-2">
                  <label className="block text-xs">
                    <span className="font-semibold text-zinc-700 block mb-1">Invoice (KES)</span>
                    <input
                      type="number"
                      min="0"
                      value={invoiceAmountKes}
                      onChange={(e) => setInvoiceAmountKes(e.target.value)}
                      className="w-full border border-zinc-300 px-3 py-2 text-sm font-mono"
                    />
                  </label>
                  <label className="block text-xs">
                    <span className="font-semibold text-zinc-700 block mb-1">Invoice Status</span>
                    <select
                      value={invoiceStatus}
                      onChange={(e) => setInvoiceStatus(e.target.value as 'Not Prepared' | 'Draft' | 'Issued' | 'Paid')}
                      className="w-full border border-zinc-300 px-2 py-2 text-sm bg-white"
                    >
                      <option value="Not Prepared">Not Prepared</option>
                      <option value="Draft">Draft</option>
                      <option value="Issued">Issued</option>
                      <option value="Paid">Paid</option>
                    </select>
                  </label>
                </div>
              </div>

              <label className="inline-flex items-center gap-2 text-xs text-zinc-700">
                <input
                  type="checkbox"
                  checked={escalateOnsite}
                  onChange={(e) => setEscalateOnsite(e.target.checked)}
                  className="accent-teal-700"
                />
                Flag for On-Site Hardware Escalation
              </label>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleSaveTicket(false)}
                  className="bg-zinc-950 text-white px-5 py-2.5 text-xs font-semibold uppercase tracking-wider hover:bg-teal-800 transition-colors disabled:opacity-60"
                >
                  {saving ? 'Saving...' : 'Save Ticket Update'}
                </button>
              </div>

              {/* Remote Session Log Entry */}
              <div className="border-t border-zinc-200 pt-5 space-y-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-zinc-700 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-teal-700" />
                  Authorised Remote Session Logs ({selectedTicket.sessionLogs?.length || 0})
                </div>

                {(selectedTicket.sessionLogs || []).map((log) => (
                  <div key={log.id} className="bg-zinc-50 border border-zinc-200 p-3 text-xs space-y-1">
                    <div className="flex justify-between gap-2 font-mono text-[11px] text-zinc-600">
                      <span>{log.technicianName} ({log.technicianId})</span>
                      <span>{new Date(log.startedAt).toLocaleString()}</span>
                    </div>
                    <div className="text-zinc-900"><span className="font-semibold">Scope:</span> {log.scope}</div>
                    <div className="text-zinc-700">{log.workSummary}</div>
                  </div>
                ))}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 bg-zinc-50 border border-zinc-200 p-3">
                  <input
                    type="text"
                    placeholder="Technician ID (e.g. DTS-01)"
                    value={logTechId}
                    onChange={(e) => setLogTechId(e.target.value)}
                    className="border border-zinc-300 bg-white px-2.5 py-2 text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Technician Name"
                    value={logTechName}
                    onChange={(e) => setLogTechName(e.target.value)}
                    className="border border-zinc-300 bg-white px-2.5 py-2 text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Approved Scope (e.g. Fix Outlook profile)"
                    value={logScope}
                    onChange={(e) => setLogScope(e.target.value)}
                    className="border border-zinc-300 bg-white px-2.5 py-2 text-xs sm:col-span-2"
                  />
                  <input
                    type="text"
                    placeholder="Work Summary (no passwords)"
                    value={logSummary}
                    onChange={(e) => setLogSummary(e.target.value)}
                    className="border border-zinc-300 bg-white px-2.5 py-2 text-xs sm:col-span-2"
                  />
                  <label className="inline-flex items-center gap-2 text-xs text-zinc-700">
                    <input
                      type="checkbox"
                      checked={logApproved}
                      onChange={(e) => setLogApproved(e.target.checked)}
                      className="accent-teal-700"
                    />
                    Customer approved session live
                  </label>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => handleSaveTicket(true)}
                    className="inline-flex items-center justify-center gap-1.5 bg-teal-800 text-white px-3 py-2 text-xs font-semibold hover:bg-teal-700 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Log Session
                  </button>
                </div>
              </div>

              {selectedTicket.feedbackRating && (
                <div className="border-t border-zinc-200 pt-4 text-xs text-zinc-700">
                  <span className="font-semibold text-zinc-950">Customer Rating:</span>{' '}
                  <span className="font-mono font-semibold text-teal-800">{selectedTicket.feedbackRating}/5</span>
                  {selectedTicket.feedbackComment ? ` — “${selectedTicket.feedbackComment}”` : ''}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

interface AdminEnterpriseViewProps {
  adminToken: string;
}

export const AdminEnterpriseView: React.FC<AdminEnterpriseViewProps> = ({ adminToken }) => {
  const [contractors, setContractors] = useState<ContractorRegistration[]>([]);
  const [partnerships, setPartnerships] = useState<PartnershipEnquiry[]>([]);
  const [quotations, setQuotations] = useState<QuotationRequest[]>([]);
  const [integrations, setIntegrations] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchRecords = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/admin/enterprise-records', {
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (!res.ok) throw new Error('Unable to load enterprise records.');
      const data = await res.json();
      setContractors(Array.isArray(data.contractors) ? data.contractors : []);
      setPartnerships(Array.isArray(data.partnerships) ? data.partnerships : []);
      setQuotations(Array.isArray(data.quotations) ? data.quotations : []);
      setIntegrations(data.integrations && typeof data.integrations === 'object' ? data.integrations : {});
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Load failed.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecords();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [adminToken]);

  const updateQuoteStatus = async (id: string, status: QuotationRequest['status']) => {
    try {
      const res = await fetch(`/api/admin/quotations/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error('Failed to update quote.');
      const data = await res.json();
      setQuotations((prev) => prev.map((q) => (q.id === id ? data.quotation : q)));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Quote update failed.');
    }
  };

  const integrationList = [
    { key: 'erpnext', label: 'ERPNext API' },
    { key: 'n8nWebhook', label: 'n8n / Automation Webhook' },
    { key: 'crmWebhook', label: 'CRM Webhook' },
    { key: 'whatsappApi', label: 'WhatsApp Cloud API' },
    { key: 'smtpEmail', label: 'SMTP Transactional Email' },
    { key: 'mpesaDaraja', label: 'M-Pesa Daraja STK' },
    { key: 'metabase', label: 'Metabase BI Link' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 pb-4">
        <div>
          <h3 className="text-lg font-semibold text-zinc-950">Enterprise Pipeline, Quotes & Integrations</h3>
          <p className="text-xs text-zinc-500 mt-0.5">
            Review calculator quotation requests, contractor registrations, investor enquiries, and environment-configured integrations.
          </p>
        </div>
        <button
          type="button"
          onClick={fetchRecords}
          disabled={loading}
          className="inline-flex items-center gap-1.5 px-3 py-2 border border-zinc-300 text-xs font-semibold hover:border-zinc-950 transition-colors"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 p-3 text-xs text-red-800">{error}</div>
      )}

      {/* Quotations */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold text-zinc-950 flex items-center gap-2">
          <Calculator className="w-4 h-4 text-teal-700" />
          Quotation Requests ({quotations.length})
        </h4>
        {quotations.length === 0 ? (
          <div className="text-xs text-zinc-500 border border-dashed border-zinc-300 p-5">
            No quotation requests submitted from the calculators yet.
          </div>
        ) : (
          <div className="overflow-x-auto border border-zinc-200">
            <table className="w-full text-left text-xs">
              <thead className="bg-zinc-50 border-b border-zinc-200 text-zinc-600 uppercase tracking-wider">
                <tr>
                  <th className="p-3">Ref</th>
                  <th className="p-3">Client</th>
                  <th className="p-3">System</th>
                  <th className="p-3">Indicative KES</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {quotations.map((q) => (
                  <tr key={q.id}>
                    <td className="p-3 font-mono text-teal-800 font-semibold">{q.id}</td>
                    <td className="p-3">
                      <div className="font-semibold text-zinc-900">{q.customerName}</div>
                      <div className="text-zinc-500">{q.phone} · {q.location}</div>
                    </td>
                    <td className="p-3">
                      <div className="uppercase text-[10px] font-semibold text-zinc-500">{q.calculatorType}</div>
                      <div className="text-zinc-700 max-w-xs truncate">{q.summary}</div>
                    </td>
                    <td className="p-3 font-mono">
                      {q.indicativeEstimateKes ? q.indicativeEstimateKes.toLocaleString() : '—'}
                    </td>
                    <td className="p-3">
                      <select
                        value={q.status}
                        onChange={(e) => updateQuoteStatus(q.id, e.target.value as QuotationRequest['status'])}
                        className="border border-zinc-300 bg-white px-2 py-1 text-xs"
                      >
                        <option value="Pending Human Approval">Pending Human Approval</option>
                        <option value="Under Review">Under Review</option>
                        <option value="Final Quote Issued">Final Quote Issued</option>
                        <option value="Closed">Closed</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Contractors */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold text-zinc-950 flex items-center gap-2">
          <Building2 className="w-4 h-4 text-teal-700" />
          Contractor & Developer Registrations ({contractors.length})
        </h4>
        {contractors.length === 0 ? (
          <div className="text-xs text-zinc-500 border border-dashed border-zinc-300 p-5">
            No contractor registrations recorded yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {contractors.map((c) => (
              <div key={c.id} className="border border-zinc-200 p-4 text-xs space-y-1">
                <div className="flex justify-between gap-2">
                  <span className="font-mono font-semibold text-teal-800">{c.id}</span>
                  <span className="text-zinc-500">{c.role}</span>
                </div>
                <div className="text-sm font-semibold text-zinc-950">{c.companyName}</div>
                <div className="text-zinc-600">{c.contactPerson} · {c.phone} · {c.county}</div>
                <div className="text-zinc-700 pt-1">{c.projectScope}</div>
                {c.requestTypes.length > 0 && (
                  <div className="text-[11px] text-zinc-500 pt-1">Requested: {c.requestTypes.join(', ')}</div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Partnerships */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold text-zinc-950 flex items-center gap-2">
          <Handshake className="w-4 h-4 text-teal-700" />
          Investor & Strategic Partner Enquiries ({partnerships.length})
        </h4>
        {partnerships.length === 0 ? (
          <div className="text-xs text-zinc-500 border border-dashed border-zinc-300 p-5">
            No partnership enquiries submitted yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {partnerships.map((p) => (
              <div key={p.id} className="border border-zinc-200 p-4 text-xs space-y-1">
                <div className="flex justify-between gap-2">
                  <span className="font-mono font-semibold text-teal-800">{p.id}</span>
                  <span className="text-zinc-500">{p.country}</span>
                </div>
                <div className="text-sm font-semibold text-zinc-950">{p.organisation}</div>
                <div className="text-zinc-600">{p.contactPerson} · {p.email}</div>
                <div className="text-zinc-700 pt-1">{p.message}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Integration Readiness Matrix */}
      <div className="border-t border-zinc-200 pt-6 space-y-4">
        <h4 className="text-sm font-semibold text-zinc-950 flex items-center gap-2">
          <Clock className="w-4 h-4 text-teal-700" />
          Integration Readiness (Server Environment)
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {integrationList.map((item) => {
            const configured = Boolean(integrations[item.key]);
            return (
              <div key={item.key} className="border border-zinc-200 p-3 flex items-center justify-between gap-2 text-xs">
                <span className="font-medium text-zinc-800">{item.label}</span>
                <span
                  className={`font-mono text-[10px] font-semibold uppercase tracking-wider ${
                    configured ? 'text-teal-700' : 'text-zinc-400'
                  }`}
                >
                  {configured ? 'Configured' : 'Not Set'}
                </span>
              </div>
            );
          })}
        </div>

        <div className="bg-zinc-50 border border-zinc-200 p-4">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-600 mb-3">
            Automated Transactional Communication Workflows
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
            {AUTOMATION_WORKFLOWS.map((wf) => (
              <div key={wf.trigger} className="flex items-start gap-2">
                <span className="font-semibold text-zinc-900 shrink-0">{wf.trigger}:</span>
                <span className="text-zinc-600">{wf.action}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

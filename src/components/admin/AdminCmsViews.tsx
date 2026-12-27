/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useState } from 'react';
import {
  Plus,
  Trash2,
  Save,
  Copy,
  Check,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertTriangle,
  Code2,
} from 'lucide-react';
import {
  CaseStudyProofBlock,
  ClientRegion,
  DeliveryScope,
  EngagementTrack,
  ManagedKnowledgeItem,
  OutcomeServiceCard,
  PageView,
  SeoSiteSettings,
} from '../../types.ts';
import { SEO_LANDING_PAGES_LIST } from '../../data/seoPages.ts';
import { ROUTES } from '../../utils/navigation.ts';
import {
  buildSeoLandingPageSchemaGraph,
  buildTechArticleSchema,
  computeSeoGeoAudit,
} from '../../utils/seoSchema.ts';

const INPUT_CLS =
  'w-full px-3 py-2 text-xs rounded-sm border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[#059669]';
const LABEL_CLS =
  'block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1';
const CARD_CLS =
  'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-sm p-5';

// ---------------------------------------------------------------------------
// 1. Services, Packages & Pricing CMS
// ---------------------------------------------------------------------------
interface ServicesCmsViewProps {
  services: OutcomeServiceCard[];
  onSaveAll: (next: OutcomeServiceCard[]) => Promise<void>;
}

export const ServicesCmsView: React.FC<ServicesCmsViewProps> = ({ services, onSaveAll }) => {
  const [selectedId, setSelectedId] = useState<string>(services[0]?.id || '');
  const [saving, setSaving] = useState(false);

  const selected = services.find((s) => s.id === selectedId) || null;

  const updateSelected = (patch: Partial<OutcomeServiceCard>) => {
    if (!selected) return;
    const next = services.map((s) => (s.id === selected.id ? { ...s, ...patch } : s));
    void onSaveAll(next);
  };

  const handleAdd = () => {
    const newCard: OutcomeServiceCard = {
      id: `out-custom-${Date.now().toString().slice(-4)}`,
      title: 'New Engineering Package',
      track: 'New Deploy',
      deliveryScope: 'On-Site (Kenya)',
      outcomeGroup: 'New Build Turnkey Deployment',
      startingPrice: 'From KES 50,000',
      idealFor: 'SMEs, retail branches, clinics & hospitality',
      summary: 'Describe the operational problem solved and core technical outcome.',
      deliverables: ['Site / remote diagnostic memo', 'Itemised BOM and rollout checklist'],
      targetPage: 'solution-new-deploy',
      ctaLabel: 'Explore Package',
      linkedFaqs: [],
      active: true,
      sortOrder: services.length + 1,
    };
    void onSaveAll([...services, newCard]);
    setSelectedId(newCard.id);
  };

  const handleDelete = (id: string) => {
    const next = services.filter((s) => s.id !== id);
    void onSaveAll(next);
    setSelectedId(next[0]?.id || '');
  };

  const handleSaveButton = async () => {
    setSaving(true);
    await onSaveAll(services);
    setSaving(false);
  };

  return (
    <div className="grid lg:grid-cols-12 gap-5">
      <div className="lg:col-span-4 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            Packages ({services.length})
          </h3>
          <button
            type="button"
            onClick={handleAdd}
            className="px-2.5 py-1.5 text-xs font-semibold bg-[#059669] hover:bg-[#047857] text-white rounded-sm inline-flex items-center gap-1 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        </div>

        <div className="space-y-2 max-h-[60vh] overflow-y-auto pr-1">
          {services.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => setSelectedId(card.id)}
              className={`w-full text-left p-3.5 border rounded-sm transition-colors cursor-pointer ${
                card.id === selectedId
                  ? 'bg-slate-900 text-white border-slate-900 dark:bg-slate-800 dark:border-[#059669]'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-slate-400'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase opacity-80">
                <span>{card.deliveryScope}</span>
                <span>{card.active ? 'Active' : 'Hidden'}</span>
              </div>
              <div className="text-xs font-bold mt-1 leading-snug">{card.title}</div>
              <div className="text-[11px] font-mono mt-1 opacity-80 tabular-nums">
                {card.startingPrice}
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="lg:col-span-8">
        {!selected ? (
          <div className={`${CARD_CLS} text-center text-xs text-slate-500`}>
            Select a service package or click Add to create one.
          </div>
        ) : (
          <div className={`${CARD_CLS} space-y-4`}>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Edit Package: {selected.title}
              </h3>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => updateSelected({ active: !selected.active })}
                  className="px-2.5 py-1.5 text-xs font-semibold border border-slate-300 dark:border-slate-700 rounded-sm inline-flex items-center gap-1 text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  {selected.active ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  <span>{selected.active ? 'Visible' : 'Hidden'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(selected.id)}
                  className="px-2.5 py-1.5 text-xs font-semibold border border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-400 rounded-sm inline-flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
                <button
                  type="button"
                  onClick={handleSaveButton}
                  disabled={saving}
                  className="px-3 py-1.5 text-xs font-bold bg-[#059669] hover:bg-[#047857] text-white rounded-sm inline-flex items-center gap-1 cursor-pointer disabled:opacity-60"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{saving ? 'Saving...' : 'Sync'}</span>
                </button>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className={LABEL_CLS}>Package Title</label>
                <input
                  className={INPUT_CLS}
                  value={selected.title}
                  onChange={(e) => updateSelected({ title: e.target.value })}
                />
              </div>
              <div>
                <label className={LABEL_CLS}>Starting Price Label</label>
                <input
                  className={INPUT_CLS}
                  value={selected.startingPrice}
                  onChange={(e) => updateSelected({ startingPrice: e.target.value })}
                />
              </div>
              <div>
                <label className={LABEL_CLS}>Delivery Scope</label>
                <select
                  className={INPUT_CLS}
                  value={selected.deliveryScope}
                  onChange={(e) =>
                    updateSelected({ deliveryScope: e.target.value as DeliveryScope })
                  }
                >
                  <option value="On-Site (Kenya)">On-Site (Kenya)</option>
                  <option value="Remote (Global)">Remote (Global)</option>
                  <option value="Hybrid (Kenya & Remote)">Hybrid (Kenya &amp; Remote)</option>
                </select>
              </div>
              <div>
                <label className={LABEL_CLS}>Engagement Track</label>
                <select
                  className={INPUT_CLS}
                  value={selected.track}
                  onChange={(e) =>
                    updateSelected({ track: e.target.value as EngagementTrack | 'Both' })
                  }
                >
                  <option value="Rescue Existing">Rescue Existing</option>
                  <option value="New Deploy">New Deploy</option>
                  <option value="Both">Both</option>
                </select>
              </div>
              <div>
                <label className={LABEL_CLS}>Target Landing Route</label>
                <select
                  className={INPUT_CLS}
                  value={selected.targetPage}
                  onChange={(e) => updateSelected({ targetPage: e.target.value as PageView })}
                >
                  {Object.keys(ROUTES)
                    .filter((k) => k !== 'admin')
                    .map((key) => (
                      <option key={key} value={key}>
                        {key}
                      </option>
                    ))}
                </select>
              </div>
              <div>
                <label className={LABEL_CLS}>CTA Label</label>
                <input
                  className={INPUT_CLS}
                  value={selected.ctaLabel}
                  onChange={(e) => updateSelected({ ctaLabel: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className={LABEL_CLS}>Ideal For</label>
              <input
                className={INPUT_CLS}
                value={selected.idealFor}
                onChange={(e) => updateSelected({ idealFor: e.target.value })}
              />
            </div>

            <div>
              <label className={LABEL_CLS}>Summary</label>
              <textarea
                rows={2}
                className={INPUT_CLS}
                value={selected.summary}
                onChange={(e) => updateSelected({ summary: e.target.value })}
              />
            </div>

            <div>
              <label className={LABEL_CLS}>Deliverables (one per line)</label>
              <textarea
                rows={4}
                className={`${INPUT_CLS} font-mono`}
                value={selected.deliverables.join('\n')}
                onChange={(e) =>
                  updateSelected({
                    deliverables: e.target.value
                      .split('\n')
                      .map((l) => l.trim())
                      .filter(Boolean),
                  })
                }
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// 2. Case Studies (Proof Blocks) Manager
// ---------------------------------------------------------------------------
interface CaseStudiesCmsViewProps {
  blocks: CaseStudyProofBlock[];
  onSaveAll: (next: CaseStudyProofBlock[]) => Promise<void>;
}

export const CaseStudiesCmsView: React.FC<CaseStudiesCmsViewProps> = ({ blocks, onSaveAll }) => {
  const [selectedId, setSelectedId] = useState<string>(blocks[0]?.id || '');
  const selected = blocks.find((b) => b.id === selectedId) || null;

  const updateSelected = (patch: Partial<CaseStudyProofBlock>) => {
    if (!selected) return;
    void onSaveAll(
      blocks.map((b) =>
        b.id === selected.id
          ? { ...b, ...patch, updatedAt: new Date().toISOString().slice(0, 10) }
          : b
      )
    );
  };

  const handleAdd = () => {
    const item: CaseStudyProofBlock = {
      id: `proof-${Date.now().toString().slice(-5)}`,
      title: 'New Proof Block Scenario',
      sector: 'Hospitality',
      region: 'Kenya On-Site',
      track: 'Rescue Existing',
      isPlaceholder: true,
      visible: true,
      before: 'Describe the client starting environment.',
      bottleneck: 'Describe the exact failure or revenue leak.',
      fix: 'Describe the engineering intervention executed.',
      outcome: 'Describe the verified operational outcome.',
      stackTags: ['Hikvision', 'ERPNext'],
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    void onSaveAll([item, ...blocks]);
    setSelectedId(item.id);
  };

  const handleDelete = (id: string) => {
    const next = blocks.filter((b) => b.id !== id);
    void onSaveAll(next);
    setSelectedId(next[0]?.id || '');
  };

  return (
    <div className="grid lg:grid-cols-12 gap-5">
      <div className="lg:col-span-4 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            Proof Blocks ({blocks.length})
          </h3>
          <button
            type="button"
            onClick={handleAdd}
            className="px-2.5 py-1.5 text-xs font-semibold bg-[#059669] hover:bg-[#047857] text-white rounded-sm inline-flex items-center gap-1 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        </div>
        <div className="space-y-2 max-h-[60vh] overflow-y-auto pr-1">
          {blocks.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setSelectedId(b.id)}
              className={`w-full text-left p-3.5 border rounded-sm cursor-pointer transition-colors ${
                b.id === selectedId
                  ? 'bg-slate-900 text-white border-slate-900 dark:bg-slate-800 dark:border-[#059669]'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-slate-400'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase opacity-75">
                <span>{b.track}</span>
                <span>{b.visible ? 'Visible' : 'Hidden'}</span>
              </div>
              <div className="text-xs font-bold mt-1">{b.title}</div>
              <div className="text-[11px] font-mono opacity-75 mt-1">
                {b.stackTags.join(' · ')}
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="lg:col-span-8">
        {!selected ? (
          <div className={`${CARD_CLS} text-center text-xs text-slate-500`}>
            Select a proof block to edit or add a new scenario.
          </div>
        ) : (
          <div className={`${CARD_CLS} space-y-4`}>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Before → Bottleneck → Fix → Outcome
              </h3>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => updateSelected({ visible: !selected.visible })}
                  className="px-2.5 py-1.5 text-xs font-semibold border border-slate-300 dark:border-slate-700 rounded-sm inline-flex items-center gap-1 text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  {selected.visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  <span>{selected.visible ? 'Visible' : 'Hidden'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(selected.id)}
                  className="px-2.5 py-1.5 text-xs font-semibold border border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-400 rounded-sm inline-flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className={LABEL_CLS}>Title</label>
                <input
                  className={INPUT_CLS}
                  value={selected.title}
                  onChange={(e) => updateSelected({ title: e.target.value })}
                />
              </div>
              <div>
                <label className={LABEL_CLS}>Sector</label>
                <input
                  className={INPUT_CLS}
                  value={selected.sector}
                  onChange={(e) => updateSelected({ sector: e.target.value })}
                />
              </div>
              <div>
                <label className={LABEL_CLS}>Track</label>
                <select
                  className={INPUT_CLS}
                  value={selected.track}
                  onChange={(e) => updateSelected({ track: e.target.value as EngagementTrack })}
                >
                  <option value="Rescue Existing">Rescue Existing</option>
                  <option value="New Deploy">New Deploy</option>
                </select>
              </div>
              <div>
                <label className={LABEL_CLS}>Region</label>
                <select
                  className={INPUT_CLS}
                  value={selected.region}
                  onChange={(e) => updateSelected({ region: e.target.value as ClientRegion })}
                >
                  <option value="Kenya On-Site">Kenya On-Site</option>
                  <option value="Global Remote">Global Remote</option>
                </select>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className={LABEL_CLS}>Before</label>
                <textarea
                  rows={2}
                  className={INPUT_CLS}
                  value={selected.before}
                  onChange={(e) => updateSelected({ before: e.target.value })}
                />
              </div>
              <div>
                <label className={LABEL_CLS}>Bottleneck</label>
                <textarea
                  rows={2}
                  className={INPUT_CLS}
                  value={selected.bottleneck}
                  onChange={(e) => updateSelected({ bottleneck: e.target.value })}
                />
              </div>
              <div>
                <label className={LABEL_CLS}>Fix</label>
                <textarea
                  rows={2}
                  className={INPUT_CLS}
                  value={selected.fix}
                  onChange={(e) => updateSelected({ fix: e.target.value })}
                />
              </div>
              <div>
                <label className={LABEL_CLS}>Outcome</label>
                <textarea
                  rows={2}
                  className={INPUT_CLS}
                  value={selected.outcome}
                  onChange={(e) => updateSelected({ outcome: e.target.value })}
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 items-end">
              <div>
                <label className={LABEL_CLS}>Stack Tags (comma-separated)</label>
                <input
                  className={`${INPUT_CLS} font-mono`}
                  value={selected.stackTags.join(', ')}
                  onChange={(e) =>
                    updateSelected({
                      stackTags: e.target.value
                        .split(',')
                        .map((t) => t.trim())
                        .filter(Boolean),
                    })
                  }
                />
              </div>
              <label className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 pb-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selected.isPlaceholder}
                  onChange={(e) => updateSelected({ isPlaceholder: e.target.checked })}
                />
                <span>Mark as editable Reference Template (not client-named case study)</span>
              </label>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// 3. Knowledge Centre & AI SEO / GEO Manager
// ---------------------------------------------------------------------------
interface KnowledgeSeoViewProps {
  items: ManagedKnowledgeItem[];
  settings: SeoSiteSettings;
  onSaveAll: (next: ManagedKnowledgeItem[]) => Promise<void>;
  onCopy: (text: string, label: string) => void;
}

export const KnowledgeSeoView: React.FC<KnowledgeSeoViewProps> = ({
  items,
  settings,
  onSaveAll,
  onCopy,
}) => {
  const [mode, setMode] = useState<'articles' | 'seo-pages'>('articles');
  const [selectedId, setSelectedId] = useState<string>(items[0]?.id || '');
  const [selectedSeoPageSlug, setSelectedSeoPageSlug] = useState<string>(
    SEO_LANDING_PAGES_LIST[0]?.slug || ''
  );
  const [copiedSchema, setCopiedSchema] = useState(false);

  const selectedItem = items.find((i) => i.id === selectedId) || null;
  const selectedSeoPage =
    SEO_LANDING_PAGES_LIST.find((p) => p.slug === selectedSeoPageSlug) ||
    SEO_LANDING_PAGES_LIST[0];

  const updateItem = (patch: Partial<ManagedKnowledgeItem>) => {
    if (!selectedItem) return;
    void onSaveAll(
      items.map((i) =>
        i.id === selectedItem.id
          ? { ...i, ...patch, dateModified: new Date().toISOString().slice(0, 10) }
          : i
      )
    );
  };

  const handleAddItem = () => {
    const today = new Date().toISOString().slice(0, 10);
    const created: ManagedKnowledgeItem = {
      id: `know-${Date.now().toString().slice(-5)}`,
      slug: `new-guide-${Date.now().toString().slice(-4)}`,
      itemType: 'Article',
      title: 'New Engineering Guide / Checklist',
      category: 'Business Automation',
      metaTitle: 'New Engineering Guide | Demi Tech Solutions',
      metaDescription:
        'Practical engineering guide covering root-cause diagnosis, hardware sizing, and reliable deployment standards for Kenya and global remote teams.',
      summary: 'Short overview of what operators will solve with this guide.',
      directAnswer:
        'Write a crisp forty to sixty word direct answer directly under the main heading so search engines and AI answer tools can extract your solution accurately without extra marketing fluff while directing readers toward verified implementation steps and diagnostic criteria.',
      author: 'Demi Tech Engineering Desk',
      content: ['Add main technical guidance paragraphs here.'],
      faqs: [
        {
          question: 'When should a team escalate to a paid engineering audit?',
          answer:
            'Escalate when outages repeat after basic power and network checks, when financial reconciliation gaps appear, or before approving major capital hardware purchases.',
        },
        {
          question: 'Is this diagnostic fee credited toward implementation?',
          answer:
            'Yes, 100% of the paid discovery consultation fee is credited toward the contracted implementation scope.',
        },
      ],
      published: true,
      datePublished: today,
      dateModified: today,
    };
    void onSaveAll([created, ...items]);
    setSelectedId(created.id);
    setMode('articles');
  };

  const previewSchema = useMemo(() => {
    if (mode === 'seo-pages' && selectedSeoPage) {
      const routePath = ROUTES[selectedSeoPage.page]?.path || `/${selectedSeoPage.slug}/`;
      return buildSeoLandingPageSchemaGraph(selectedSeoPage, settings, routePath);
    }
    if (selectedItem) {
      return {
        '@context': 'https://schema.org',
        ...buildTechArticleSchema(selectedItem, settings),
      };
    }
    return undefined;
  }, [mode, selectedSeoPage, selectedItem, settings]);

  const audit = useMemo(() => {
    if (mode === 'seo-pages' && selectedSeoPage) {
      return computeSeoGeoAudit({
        metaTitle: selectedSeoPage.metaTitle,
        metaDescription: selectedSeoPage.metaDescription,
        directAnswer: selectedSeoPage.sections[0]?.directAnswer || '',
        faqs: selectedSeoPage.faqs,
        dateModified: selectedSeoPage.dateModified,
        schemaObject: previewSchema,
      });
    }
    if (selectedItem) {
      return computeSeoGeoAudit({
        metaTitle: selectedItem.metaTitle,
        metaDescription: selectedItem.metaDescription,
        directAnswer: selectedItem.directAnswer,
        faqs: selectedItem.faqs,
        dateModified: selectedItem.dateModified,
        schemaObject: previewSchema,
      });
    }
    return null;
  }, [mode, selectedSeoPage, selectedItem, previewSchema]);

  const handleCopyJsonLd = () => {
    if (!previewSchema) return;
    onCopy(JSON.stringify(previewSchema, null, 2), 'JSON-LD schema copied');
    setCopiedSchema(true);
    setTimeout(() => setCopiedSchema(false), 1800);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex border border-slate-300 dark:border-slate-700 rounded-sm overflow-hidden">
          <button
            type="button"
            onClick={() => setMode('articles')}
            className={`px-3 py-1.5 text-xs font-semibold cursor-pointer ${
              mode === 'articles'
                ? 'bg-slate-900 text-white dark:bg-[#059669]'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300'
            }`}
          >
            Articles, Checklists &amp; Guides ({items.length})
          </button>
          <button
            type="button"
            onClick={() => setMode('seo-pages')}
            className={`px-3 py-1.5 text-xs font-semibold cursor-pointer ${
              mode === 'seo-pages'
                ? 'bg-slate-900 text-white dark:bg-[#059669]'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300'
            }`}
          >
            7 Dedicated SEO / GEO Pages
          </button>
        </div>
        {mode === 'articles' && (
          <button
            type="button"
            onClick={handleAddItem}
            className="px-3 py-1.5 text-xs font-semibold bg-[#059669] hover:bg-[#047857] text-white rounded-sm inline-flex items-center gap-1 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Guide</span>
          </button>
        )}
      </div>

      <div className="grid lg:grid-cols-12 gap-5">
        {/* Left List */}
        <div className="lg:col-span-4 space-y-2 max-h-[62vh] overflow-y-auto pr-1">
          {mode === 'articles'
            ? items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full text-left p-3 border rounded-sm cursor-pointer ${
                    item.id === selectedId
                      ? 'bg-slate-900 text-white border-slate-900 dark:bg-slate-800 dark:border-[#059669]'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200'
                  }`}
                >
                  <div className="flex justify-between text-[10px] font-mono uppercase opacity-75">
                    <span>{item.itemType}</span>
                    <span>{item.published ? 'Published' : 'Draft'}</span>
                  </div>
                  <div className="text-xs font-bold mt-1 line-clamp-2">{item.title}</div>
                  <div className="text-[10px] font-mono opacity-70 mt-1">
                    Modified {item.dateModified}
                  </div>
                </button>
              ))
            : SEO_LANDING_PAGES_LIST.map((pg) => (
                <button
                  key={pg.slug}
                  type="button"
                  onClick={() => setSelectedSeoPageSlug(pg.slug)}
                  className={`w-full text-left p-3 border rounded-sm cursor-pointer ${
                    pg.slug === selectedSeoPageSlug
                      ? 'bg-slate-900 text-white border-slate-900 dark:bg-slate-800 dark:border-[#059669]'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200'
                  }`}
                >
                  <div className="text-[10px] font-mono uppercase opacity-75">
                    {pg.deliveryScope}
                  </div>
                  <div className="text-xs font-bold mt-1">{pg.h1}</div>
                  <div className="text-[10px] font-mono opacity-70 mt-1">
                    {ROUTES[pg.page]?.path}
                  </div>
                </button>
              ))}
        </div>

        {/* Right Editor + SEO/GEO Checklist + JSON-LD Preview */}
        <div className="lg:col-span-8 space-y-4">
          {audit && (
            <div className={CARD_CLS}>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-200 dark:border-slate-800">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                  Built-In SEO / GEO Readiness Checklist
                </h4>
                <span className="font-mono text-xs font-bold text-[#059669] tabular-nums">
                  Score: {audit.score}%
                </span>
              </div>
              <div className="grid sm:grid-cols-3 gap-2.5 text-xs">
                {[
                  {
                    label: 'Meta Title Length',
                    val: `${audit.metaTitleLength} chars`,
                    ok: audit.metaTitleOk,
                  },
                  {
                    label: 'Meta Description',
                    val: `${audit.metaDescriptionLength} chars`,
                    ok: audit.metaDescriptionOk,
                  },
                  {
                    label: 'Direct Answer (40–60w)',
                    val: audit.hasDirectAnswer ? `Yes (${audit.directAnswerWordCount}w)` : 'Missing',
                    ok: audit.directAnswerOk,
                  },
                  {
                    label: 'FAQ Pairs',
                    val: `${audit.faqCount} items`,
                    ok: audit.faqOk,
                  },
                  {
                    label: 'dateModified',
                    val: audit.dateModified,
                    ok: audit.hasDateModified,
                  },
                  {
                    label: 'JSON-LD Valid',
                    val: audit.jsonLdValid ? 'Valid Schema' : 'Check Fields',
                    ok: audit.jsonLdValid,
                  },
                ].map((check) => (
                  <div
                    key={check.label}
                    className="p-2.5 border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 rounded-sm flex items-start gap-2"
                  >
                    {check.ok ? (
                      <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <div className="text-[10px] font-bold uppercase text-slate-500">
                        {check.label}
                      </div>
                      <div className="font-mono text-[11px] font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                        {check.val}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {mode === 'articles' && selectedItem && (
            <div className={`${CARD_CLS} space-y-3`}>
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                  Edit Content Record
                </h4>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => updateItem({ published: !selectedItem.published })}
                    className="px-2.5 py-1 text-xs font-semibold border border-slate-300 dark:border-slate-700 rounded-sm text-slate-700 dark:text-slate-200 cursor-pointer"
                  >
                    {selectedItem.published ? 'Published' : 'Draft'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const next = items.filter((i) => i.id !== selectedItem.id);
                      void onSaveAll(next);
                      setSelectedId(next[0]?.id || '');
                    }}
                    className="px-2.5 py-1 text-xs font-semibold border border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-400 rounded-sm cursor-pointer"
                  >
                    Delete
                  </button>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className={LABEL_CLS}>Title</label>
                  <input
                    className={INPUT_CLS}
                    value={selectedItem.title}
                    onChange={(e) => updateItem({ title: e.target.value })}
                  />
                </div>
                <div>
                  <label className={LABEL_CLS}>Type</label>
                  <select
                    className={INPUT_CLS}
                    value={selectedItem.itemType}
                    onChange={(e) =>
                      updateItem({
                        itemType: e.target.value as ManagedKnowledgeItem['itemType'],
                      })
                    }
                  >
                    <option value="Article">Article</option>
                    <option value="Free Checklist">Free Checklist</option>
                    <option value="Paid Field Guide">Paid Field Guide</option>
                  </select>
                </div>
                <div>
                  <label className={LABEL_CLS}>Meta Title (30–60 chars ideal)</label>
                  <input
                    className={INPUT_CLS}
                    value={selectedItem.metaTitle}
                    onChange={(e) => updateItem({ metaTitle: e.target.value })}
                  />
                </div>
                <div>
                  <label className={LABEL_CLS}>Last Modified (YYYY-MM-DD)</label>
                  <input
                    className={`${INPUT_CLS} font-mono`}
                    value={selectedItem.dateModified}
                    onChange={(e) => updateItem({ dateModified: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className={LABEL_CLS}>Meta Description (120–160 chars ideal)</label>
                <textarea
                  rows={2}
                  className={INPUT_CLS}
                  value={selectedItem.metaDescription}
                  onChange={(e) => updateItem({ metaDescription: e.target.value })}
                />
              </div>

              <div>
                <label className={LABEL_CLS}>Direct Answer Summary (40–60 words ideal)</label>
                <textarea
                  rows={3}
                  className={INPUT_CLS}
                  value={selectedItem.directAnswer}
                  onChange={(e) => updateItem({ directAnswer: e.target.value })}
                />
              </div>
            </div>
          )}

          {/* JSON-LD Live Preview */}
          {previewSchema && (
            <div className={CARD_CLS}>
              <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                  <Code2 className="w-4 h-4 text-[#059669]" />
                  <span>JSON-LD Structured Data Preview</span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyJsonLd}
                  className="px-2.5 py-1 text-xs font-semibold border border-slate-300 dark:border-slate-700 rounded-sm inline-flex items-center gap-1 text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  {copiedSchema ? <Check className="w-3.5 h-3.5 text-[#059669]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedSchema ? 'Copied' : 'Copy JSON-LD'}</span>
                </button>
              </div>
              <pre className="p-3 bg-slate-950 text-emerald-300 text-[11px] font-mono rounded-sm overflow-x-auto max-h-60 leading-relaxed">
                {JSON.stringify(previewSchema, null, 2)}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// 4. SEO, Entity & Pricing Settings View
// ---------------------------------------------------------------------------
interface SeoSettingsViewProps {
  settings: SeoSiteSettings;
  onSave: (next: SeoSiteSettings) => Promise<void>;
}

export const SeoSettingsView: React.FC<SeoSettingsViewProps> = ({ settings, onSave }) => {
  const [draft, setDraft] = useState<SeoSiteSettings>(settings);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await onSave({ ...draft, updatedAt: new Date().toISOString().slice(0, 10) });
    setSaving(false);
  };

  return (
    <form onSubmit={handleSubmit} className={`${CARD_CLS} space-y-5 max-w-4xl`}>
      <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            Canonical Entity, Schema &amp; Fee Settings
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Changes sync immediately to dynamic JSON-LD schemas and Paid Discovery fees.
          </p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="px-4 py-2 text-xs font-bold bg-[#059669] hover:bg-[#047857] text-white rounded-sm inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
        >
          <Save className="w-3.5 h-3.5" />
          <span>{saving ? 'Saving...' : 'Save Settings'}</span>
        </button>
      </div>

      <div>
        <label className={LABEL_CLS}>Canonical 2-Sentence Entity Statement</label>
        <textarea
          rows={3}
          className={INPUT_CLS}
          value={draft.canonicalEntityStatement}
          onChange={(e) => setDraft({ ...draft, canonicalEntityStatement: e.target.value })}
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className={LABEL_CLS}>Organization Name</label>
          <input
            className={INPUT_CLS}
            value={draft.organizationName}
            onChange={(e) => setDraft({ ...draft, organizationName: e.target.value })}
          />
        </div>
        <div>
          <label className={LABEL_CLS}>Canonical Domain</label>
          <input
            className={`${INPUT_CLS} font-mono`}
            value={draft.canonicalDomain}
            onChange={(e) => setDraft({ ...draft, canonicalDomain: e.target.value })}
          />
        </div>
        <div>
          <label className={LABEL_CLS}>areaServed (Kenya, comma-separated)</label>
          <input
            className={INPUT_CLS}
            value={draft.areaServedKenya.join(', ')}
            onChange={(e) =>
              setDraft({
                ...draft,
                areaServedKenya: e.target.value
                  .split(',')
                  .map((s) => s.trim())
                  .filter(Boolean),
              })
            }
          />
        </div>
        <div>
          <label className={LABEL_CLS}>Global Remote Delivery Label</label>
          <input
            className={INPUT_CLS}
            value={draft.areaServedGlobal}
            onChange={(e) => setDraft({ ...draft, areaServedGlobal: e.target.value })}
          />
        </div>
      </div>

      <div>
        <label className={LABEL_CLS}>sameAs Profile URLs (one per line)</label>
        <textarea
          rows={3}
          className={`${INPUT_CLS} font-mono`}
          value={draft.sameAs.join('\n')}
          onChange={(e) =>
            setDraft({
              ...draft,
              sameAs: e.target.value
                .split('\n')
                .map((s) => s.trim())
                .filter(Boolean),
            })
          }
        />
      </div>

      <div className="grid sm:grid-cols-4 gap-3 pt-3 border-t border-slate-200 dark:border-slate-800">
        <div>
          <label className={LABEL_CLS}>Remote Fee (KES)</label>
          <input
            type="number"
            className={`${INPUT_CLS} font-mono tabular-nums`}
            value={draft.consultationFeeRemote}
            onChange={(e) =>
              setDraft({ ...draft, consultationFeeRemote: Number(e.target.value) || 0 })
            }
          />
        </div>
        <div>
          <label className={LABEL_CLS}>Remote Fee (USD)</label>
          <input
            type="number"
            className={`${INPUT_CLS} font-mono tabular-nums`}
            value={draft.consultationFeeRemoteUsd}
            onChange={(e) =>
              setDraft({ ...draft, consultationFeeRemoteUsd: Number(e.target.value) || 0 })
            }
          />
        </div>
        <div>
          <label className={LABEL_CLS}>Local Site Audit (KES)</label>
          <input
            type="number"
            className={`${INPUT_CLS} font-mono tabular-nums`}
            value={draft.consultationFeeLocal}
            onChange={(e) =>
              setDraft({ ...draft, consultationFeeLocal: Number(e.target.value) || 0 })
            }
          />
        </div>
        <div>
          <label className={LABEL_CLS}>M-Pesa Buy Goods Till</label>
          <input
            className={`${INPUT_CLS} font-mono tabular-nums`}
            value={draft.mpesaTill}
            onChange={(e) => setDraft({ ...draft, mpesaTill: e.target.value })}
          />
        </div>
      </div>
    </form>
  );
};

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Calculator,
  Camera,
  CheckCircle2,
  MessageSquare,
  Plus,
  Printer,
  RotateCcw,
  ShoppingCart,
  Sun,
  Trash2,
  Wifi,
} from 'lucide-react';
import { PageView } from '../types.ts';
import {
  CCTV_CAMERA_TYPES,
  CCTV_OPTIONAL_FEATURES,
  CCTV_RESOLUTIONS_CONFIG,
  CCTV_WIZARD_PROPERTY_TYPES,
  NETWORK_BUILDING_TYPES,
  NETWORK_EQUIPMENT_OPTIONS,
  NETWORK_ISP_OPTIONS,
  POS_BUSINESS_TYPES,
  SOLAR_APPLIANCE_PRESETS,
  SOLAR_ASSUMPTIONS,
  computeCctvHardwareScope,
  computeTieredCctvEstimate,
} from '../data/calculatorConfig.ts';
import { CctvTechnologyId, formatKes } from '../data/cctvPricing.ts';
import { COMPANY_INFO, KENYA_COUNTIES, buildWhatsappUrl } from '../data/content.ts';
import { Breadcrumbs } from './Breadcrumbs.tsx';
import { trackEvent } from '../utils/analytics.ts';
import { FileCheck2 } from 'lucide-react';

export type CalculatorTabId = 'cctv' | 'solar' | 'networking' | 'pos';

interface CalculatorsHubProps {
  onNavigate?: (page: PageView) => void;
  onOpenConsultation?: (defaultDivision?: string) => void;
  initialTab?: CalculatorTabId;
  standalonePage?: boolean;
}

interface SolarRow {
  id: string;
  name: string;
  quantity: number;
  watts: number;
  hours: number;
}

const DEFAULT_SOLAR_ROWS: SolarRow[] = [
  { id: 'r1', name: 'LED lighting (per bulb/circuit)', quantity: 8, watts: 12, hours: 6 },
  { id: 'r2', name: 'Fridge / Freezer (average running)', quantity: 1, watts: 150, hours: 10 },
  { id: 'r3', name: 'Wi-Fi router + CCTV NVR/DVR', quantity: 1, watts: 65, hours: 24 },
  { id: 'r4', name: 'Laptop / POS terminal', quantity: 2, watts: 55, hours: 8 },
];

export const AdvancedCctvCalculator: React.FC<{
  onOpenConsultation?: (defaultDivision?: string) => void;
  onRequestQuote?: () => void;
}> = ({ onOpenConsultation, onRequestQuote }) => {
  const [systemType, setSystemType] = useState<CctvTechnologyId>('ip');
  const [qtyChoice, setQtyChoice] = useState<number | 'custom'>(4);
  const [customQty, setCustomQty] = useState<string>('12');
  const [resolutionId, setResolutionId] = useState<string>('2mp');
  const [cameraTypes, setCameraTypes] = useState<string[]>(['bullet', 'turret']);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([
    'night_vision',
    'remote_monitoring',
  ]);
  const [propertyType, setPropertyType] = useState<string>(CCTV_WIZARD_PROPERTY_TYPES[0]);
  const [county, setCounty] = useState<string>('Kisumu');
  const [town, setTown] = useState<string>('');

  const cameras = useMemo(() => {
    if (qtyChoice === 'custom') {
      const n = parseInt(customQty, 10);
      return Number.isNaN(n) || n < 1 ? 4 : Math.min(500, n);
    }
    return qtyChoice;
  }, [qtyChoice, customQty]);

  const estimate = useMemo(
    () => computeTieredCctvEstimate(systemType, cameras),
    [systemType, cameras]
  );

  const hwScope = useMemo(
    () =>
      computeCctvHardwareScope({
        technology: systemType,
        cameras: estimate.cameras,
        largerStorage: selectedFeatures.includes('larger_storage'),
      }),
    [systemType, estimate.cameras, selectedFeatures]
  );

  const resolutionObj =
    CCTV_RESOLUTIONS_CONFIG[systemType].find((r) => r.id === resolutionId) ||
    CCTV_RESOLUTIONS_CONFIG[systemType][0];

  const unpricedSelections = useMemo(() => {
    const items: string[] = [];
    if (resolutionObj.pricingMode === 'quotation_required') {
      items.push(`${resolutionObj.label} camera resolution`);
    }
    for (const tid of cameraTypes) {
      const found = CCTV_CAMERA_TYPES.find((c) => c.id === tid);
      if (found?.pricingMode === 'quotation_required') {
        items.push(`${found.label} camera unit`);
      }
    }
    for (const fid of selectedFeatures) {
      const found = CCTV_OPTIONAL_FEATURES.find((f) => f.id === fid);
      if (found?.pricingMode === 'quotation_required') {
        items.push(found.label);
      }
    }
    return items;
  }, [resolutionObj, cameraTypes, selectedFeatures]);

  const toggleItem = (list: string[], setList: (v: string[]) => void, id: string) => {
    setList(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);
  };

  const resetAll = () => {
    setSystemType('ip');
    setQtyChoice(4);
    setCustomQty('12');
    setResolutionId('2mp');
    setCameraTypes(['bullet', 'turret']);
    setSelectedFeatures(['night_vision', 'remote_monitoring']);
    setPropertyType(CCTV_WIZARD_PROPERTY_TYPES[0]);
    setCounty('Kisumu');
    setTown('');
  };

  const selectedCameraLabels = cameraTypes
    .map((id) => CCTV_CAMERA_TYPES.find((c) => c.id === id)?.label)
    .filter(Boolean)
    .join(', ');
  const selectedFeatureLabels = selectedFeatures
    .map((id) => CCTV_OPTIONAL_FEATURES.find((f) => f.id === id)?.label)
    .filter(Boolean)
    .join(', ');

  const whatsappUrl = useMemo(() => {
    const locationStr = town.trim() ? `${town.trim()}, ${county}` : county;
    const msg = [
      'Hello Demi Tech Solutions,',
      '',
      'I would like a detailed CCTV quotation.',
      '',
      `System Type: ${systemType === 'ip' ? 'IP CCTV (NVR / PoE)' : 'Analogue HD CCTV (DVR)'}`,
      `Cameras: ${estimate.cameras}`,
      `Resolution: ${resolutionObj.label}`,
      `Camera Types: ${selectedCameraLabels || 'To be advised'}`,
      `Optional Features: ${selectedFeatureLabels || 'Standard only'}`,
      `Property: ${propertyType}`,
      `Location: ${locationStr}`,
      '',
      `Indicative Equipment Estimate: KES ${formatKes(estimate.equipmentKes)}`,
      `Installation Labour (25%): KES ${formatKes(estimate.installationLabourKes)}`,
      `Estimated Base Subtotal: KES ${formatKes(estimate.estimatedSubtotalKes)}`,
      unpricedSelections.length > 0
        ? `Additional Options (Quotation Required): ${unpricedSelections.join(', ')}`
        : 'Additional Options: None selected',
      '',
      'Please share a formal quotation after reviewing site requirements.',
    ].join('\n');
    return buildWhatsappUrl(msg);
  }, [
    systemType,
    estimate,
    resolutionObj,
    selectedCameraLabels,
    selectedFeatureLabels,
    propertyType,
    county,
    town,
    unpricedSelections,
  ]);

  const handlePrint = () => {
    trackEvent('print_estimate', { calculator: 'cctv', cameras: estimate.cameras });
    window.print();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-7 border border-neutral-200 bg-neutral-50 p-5 sm:p-7 space-y-6">
        {/* Step 1: System Type */}
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-black mb-2.5">
            Step 1. Select System Type
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                setSystemType('analogue');
                trackEvent('calculator_used', { calculator: 'cctv', step: 'system_analogue' });
              }}
              className={`p-3.5 min-h-[48px] border text-left transition-colors cursor-pointer ${
                systemType === 'analogue'
                  ? 'bg-black text-white border-black'
                  : 'bg-white text-neutral-900 border-neutral-300 hover:border-black'
              }`}
            >
              <div className="text-xs font-extrabold">Analogue HD CCTV</div>
              <div className={`text-[11px] mt-0.5 ${systemType === 'analogue' ? 'text-neutral-300' : 'text-neutral-500'}`}>
                Ref: 4-cam from KES 30,000 (equip. budget)
              </div>
            </button>
            <button
              type="button"
              onClick={() => {
                setSystemType('ip');
                trackEvent('calculator_used', { calculator: 'cctv', step: 'system_ip' });
              }}
              className={`p-3.5 min-h-[48px] border text-left transition-colors cursor-pointer ${
                systemType === 'ip'
                  ? 'bg-[#07182E] text-white border-[#07182E]'
                  : 'bg-white text-neutral-900 border-neutral-300 hover:border-[#07182E]'
              }`}
            >
              <div className="text-xs font-extrabold">IP CCTV (NVR / PoE)</div>
              <div className={`text-[11px] mt-0.5 ${systemType === 'ip' ? 'text-[#2DD4BF]' : 'text-neutral-500'}`}>
                Ref: 4-cam from KES 45,000 (equip. budget)
              </div>
            </button>
          </div>
        </div>

        {/* Step 2: Camera Quantity */}
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-black mb-2.5">
            Step 2. Select Camera Quantity
          </div>
          <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
            {([2, 4, 8, 16, 32, 64, 'custom'] as const).map((val) => (
              <button
                key={String(val)}
                type="button"
                onClick={() => setQtyChoice(val)}
                className={`py-2.5 px-2 min-h-[44px] border text-xs font-mono font-bold tabular-nums cursor-pointer transition-colors ${
                  qtyChoice === val
                    ? 'bg-[#0F766E] text-white border-[#0F766E]'
                    : 'bg-white text-neutral-800 border-neutral-300 hover:border-black'
                }`}
              >
                {val === 'custom' ? 'Custom' : val}
              </button>
            ))}
          </div>
          {qtyChoice === 'custom' && (
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <label htmlFor="adv-cctv-qty" className="text-xs font-semibold text-neutral-700">
                Custom count:
              </label>
              <input
                id="adv-cctv-qty"
                type="number"
                min={1}
                max={500}
                value={customQty}
                onChange={(e) => setCustomQty(e.target.value)}
                className="w-28 px-3 py-2 min-h-[42px] bg-white border border-neutral-300 text-sm font-mono font-bold text-black focus:outline-none focus:border-[#0F766E]"
              />
              <span className="text-[11px] text-neutral-500">Uses tiered interpolation (not naive multiplication).</span>
            </div>
          )}
        </div>

        {/* Step 3: Resolution */}
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-black mb-2.5">
            Step 3. Camera Resolution
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {CCTV_RESOLUTIONS_CONFIG[systemType].map((res) => (
              <button
                key={res.id}
                type="button"
                onClick={() => setResolutionId(res.id)}
                className={`p-2.5 min-h-[48px] border text-left transition-colors cursor-pointer ${
                  resolutionId === res.id
                    ? 'bg-black text-white border-black'
                    : 'bg-white text-neutral-800 border-neutral-300 hover:border-black'
                }`}
              >
                <div className="text-xs font-bold">{res.label}</div>
                <div
                  className={`text-[10px] mt-0.5 ${
                    resolutionId === res.id ? 'text-[#2DD4BF]' : 'text-neutral-500'
                  }`}
                >
                  {res.pricingMode === 'included_base' ? 'Ref. base' : 'Quotation required'}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Step 4: Camera Types */}
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-black mb-2.5">
            Step 4. Camera Form Factor (Select One or More)
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {CCTV_CAMERA_TYPES.map((ct) => {
              const active = cameraTypes.includes(ct.id);
              return (
                <button
                  key={ct.id}
                  type="button"
                  onClick={() => toggleItem(cameraTypes, setCameraTypes, ct.id)}
                  className={`p-2.5 min-h-[48px] border text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#F0FDFA] text-black border-[#0F766E]'
                      : 'bg-white text-neutral-800 border-neutral-300 hover:border-black'
                  }`}
                >
                  <div className="text-xs font-bold">{ct.label}</div>
                  <div className="text-[10px] text-neutral-500 mt-0.5">
                    {ct.pricingMode === 'quotation_required' ? 'Quotation required' : 'Standard mix'}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 5: Optional Features */}
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-black mb-2.5">
            Step 5. Optional Features &amp; Integrations
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {CCTV_OPTIONAL_FEATURES.map((feat) => {
              const checked = selectedFeatures.includes(feat.id);
              return (
                <label
                  key={feat.id}
                  className={`flex items-start gap-2.5 p-3 border text-xs cursor-pointer transition-colors ${
                    checked ? 'bg-white border-[#0F766E]' : 'bg-white border-neutral-200 hover:border-neutral-400'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleItem(selectedFeatures, setSelectedFeatures, feat.id)}
                    className="mt-0.5 accent-[#0F766E]"
                  />
                  <span className="leading-snug">
                    <strong className="text-black block">{feat.label}</strong>
                    <span className="text-[11px] text-neutral-500">
                      {feat.pricingMode === 'quotation_required'
                        ? `${feat.description} · Quotation required`
                        : feat.description}
                    </span>
                  </span>
                </label>
              );
            })}
          </div>
        </div>

        {/* Step 6 & 7: Property & Location */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label htmlFor="adv-prop" className="block text-xs font-bold uppercase tracking-wider text-black mb-1.5">
              Step 6. Property Type
            </label>
            <select
              id="adv-prop"
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
              className="w-full px-3 py-2.5 min-h-[44px] bg-white border border-neutral-300 text-xs sm:text-sm text-black focus:outline-none focus:border-[#0F766E]"
            >
              {CCTV_WIZARD_PROPERTY_TYPES.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="adv-county" className="block text-xs font-bold uppercase tracking-wider text-black mb-1.5">
              Step 7. County
            </label>
            <select
              id="adv-county"
              value={county}
              onChange={(e) => setCounty(e.target.value)}
              className="w-full px-3 py-2.5 min-h-[44px] bg-white border border-neutral-300 text-xs sm:text-sm text-black focus:outline-none focus:border-[#0F766E]"
            >
              {KENYA_COUNTIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="adv-town" className="block text-xs font-bold uppercase tracking-wider text-black mb-1.5">
              Town / Estate
            </label>
            <input
              id="adv-town"
              type="text"
              value={town}
              onChange={(e) => setTown(e.target.value)}
              placeholder="e.g. Milimani"
              className="w-full px-3 py-2.5 min-h-[44px] bg-white border border-neutral-300 text-xs sm:text-sm text-black focus:outline-none focus:border-[#0F766E]"
            />
          </div>
        </div>
      </div>

      {/* Step 8: Estimate Summary */}
      <div className="lg:col-span-5 bg-[#0A0A0A] text-white border border-black p-6 sm:p-7 lg:sticky lg:top-24 space-y-5">
        <div className="flex items-start justify-between gap-3 pb-4 border-b border-neutral-800">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#2DD4BF]">
              Step 8 · Estimate Summary
            </div>
            <div className="text-lg font-extrabold text-white mt-0.5">
              {estimate.cameras}-Camera {systemType === 'ip' ? 'IP CCTV' : 'Analogue HD'}
            </div>
            <div className="text-xs text-neutral-400 mt-0.5">{hwScope.complexityLabel}</div>
          </div>
          <button
            type="button"
            onClick={resetAll}
            title="Restart calculation"
            className="text-xs text-neutral-400 hover:text-white inline-flex items-center gap-1 cursor-pointer shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Restart</span>
          </button>
        </div>

        <dl className="space-y-3 text-xs sm:text-sm">
          <div className="flex items-baseline justify-between gap-3">
            <dt className="text-neutral-300">Equipment estimate (ref. budget)</dt>
            <dd className="font-mono font-bold text-white tabular-nums whitespace-nowrap">
              KES {formatKes(estimate.equipmentKes)}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-3">
            <dt className="text-neutral-300">Installation labour (25%)</dt>
            <dd className="font-mono font-bold text-[#2DD4BF] tabular-nums whitespace-nowrap">
              KES {formatKes(estimate.installationLabourKes)}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-3">
            <dt className="text-neutral-300">Accessories &amp; extra cabling</dt>
            <dd className="font-mono text-xs text-amber-300 whitespace-nowrap">Quotation required</dd>
          </div>
          <div className="flex items-baseline justify-between gap-3 pb-3 border-b border-neutral-800">
            <dt className="text-neutral-300">Additional options ({unpricedSelections.length})</dt>
            <dd className="font-mono text-xs text-neutral-300 whitespace-nowrap">
              {unpricedSelections.length > 0 ? 'Quotation required' : 'None added'}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-3 pt-1">
            <dt className="font-extrabold text-white">Estimated project subtotal</dt>
            <dd className="text-xl sm:text-2xl font-mono font-extrabold text-white tabular-nums whitespace-nowrap">
              KES {formatKes(estimate.estimatedSubtotalKes)}
            </dd>
          </div>
        </dl>

        {/* Engineering Scope Derived From Quantity */}
        <div className="border-t border-neutral-800 pt-4 space-y-2 text-[11px] text-neutral-300">
          <div className="font-mono uppercase tracking-wider text-neutral-400">
            Indicative Hardware Scope
          </div>
          <div><strong className="text-white">Recorder:</strong> {hwScope.recorderSpec}</div>
          <div><strong className="text-white">Storage:</strong> {hwScope.storageGuide}</div>
          <div><strong className="text-white">Cabling:</strong> ~{hwScope.estCableMeters}m {hwScope.cableType}</div>
          <div><strong className="text-white">Power:</strong> {hwScope.powerNote}</div>
        </div>

        {unpricedSelections.length > 0 && (
          <div className="p-3 bg-neutral-900 border border-amber-500/40 text-[11px] text-amber-100 leading-relaxed">
            <strong className="text-amber-300">Quotation Required For:</strong>{' '}
            {unpricedSelections.join(', ')}. We never invent unapproved product prices.
          </div>
        )}

        <p className="text-[11px] text-neutral-400 leading-relaxed">
          {estimate.isCustomEstimate
            ? 'Preliminary tiered estimate for a non-standard camera count. '
            : 'Reference starting tier budget. '}
          Final pricing depends on a site assessment, extended cabling, conduits, trunking, civil works, UPS backup, and confirmed equipment specifications.
        </p>

        <div className="space-y-2.5 pt-1 print:hidden">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent('whatsapp_click', { context: 'adv_cctv_calculator', cameras: estimate.cameras })
            }
            className="w-full py-3.5 px-4 min-h-[46px] bg-[#0F766E] hover:bg-[#115E59] text-white text-xs font-extrabold tracking-wider flex items-center justify-center gap-2 transition-colors"
          >
            <MessageSquare className="w-4 h-4 shrink-0" />
            <span>WHATSAPP QUOTATION</span>
          </a>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                if (onRequestQuote) onRequestQuote();
                else if (onOpenConsultation) onOpenConsultation('CCTV Surveillance & Security Installations');
              }}
              className="py-3 px-3 min-h-[42px] border border-neutral-700 hover:border-white text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>Request Quotation</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="py-3 px-3 min-h-[42px] border border-neutral-700 hover:border-white text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const SolarSizingCalculator: React.FC = () => {
  const [rows, setRows] = useState<SolarRow[]>(DEFAULT_SOLAR_ROWS);
  const [backupHours, setBackupHours] = useState<number>(6);
  const [gridAvailable, setGridAvailable] = useState<'yes_unstable' | 'yes_reliable' | 'off_grid'>('yes_unstable');

  const addRow = (presetName?: string) => {
    const preset = SOLAR_APPLIANCE_PRESETS.find((p) => p.name === presetName) || SOLAR_APPLIANCE_PRESETS[0];
    setRows((prev) => [
      ...prev,
      {
        id: `row-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: preset.name,
        quantity: 1,
        watts: preset.defaultWatts,
        hours: preset.defaultHours,
      },
    ]);
  };

  const updateRow = (id: string, patch: Partial<SolarRow>) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  };

  const removeRow = (id: string) => {
    setRows((prev) => prev.filter((r) => r.id !== id));
  };

  const sizing = useMemo(() => {
    const peakWatts = rows.reduce((sum, r) => sum + Math.max(0, r.quantity) * Math.max(0, r.watts), 0);
    const dailyWh = rows.reduce(
      (sum, r) => sum + Math.max(0, r.quantity) * Math.max(0, r.watts) * Math.max(0, r.hours),
      0
    );
    const dailyKwh = dailyWh / 1000;
    const rawInverterWatts = (peakWatts * SOLAR_ASSUMPTIONS.inverterSafetyFactor) / SOLAR_ASSUMPTIONS.inverterEfficiency;
    const standardInvertersKva = [1.5, 3, 5, 8, 10, 12, 15, 20];
    const suggestedInverterKva =
      standardInvertersKva.find((v) => v * 1000 >= rawInverterWatts) || Math.ceil(rawInverterWatts / 5000) * 5;

    const avgLoadWatts = dailyWh > 0 ? dailyWh / 24 : 0;
    const requiredBackupWh = avgLoadWatts * backupHours;
    const rawBatteryKwh =
      requiredBackupWh / (1000 * SOLAR_ASSUMPTIONS.usableBatteryDod * SOLAR_ASSUMPTIONS.inverterEfficiency);
    const suggestedBatteryKwh = Math.max(2.4, Math.ceil(rawBatteryKwh * 2) / 2);

    const solarKwp =
      gridAvailable === 'off_grid'
        ? (dailyKwh * 1.25) / (SOLAR_ASSUMPTIONS.peakSunHoursKenya * SOLAR_ASSUMPTIONS.panelSystemLossFactor)
        : dailyKwh / (SOLAR_ASSUMPTIONS.peakSunHoursKenya * SOLAR_ASSUMPTIONS.panelSystemLossFactor);
    const suggestedSolarKwp = Math.max(0.6, Math.round(solarKwp * 10) / 10);

    return {
      peakWatts,
      dailyKwh: Math.round(dailyKwh * 100) / 100,
      suggestedInverterKva,
      suggestedBatteryKwh,
      suggestedSolarKwp,
    };
  }, [rows, backupHours, gridAvailable]);

  const solarWaUrl = buildWhatsappUrl(
    [
      'Hello Demi Tech Solutions,',
      '',
      'I used the Solar Sizing Calculator and would like an engineering assessment & quotation.',
      '',
      `Estimated Daily Usage: ${sizing.dailyKwh} kWh/day`,
      `Connected Peak Load: ${sizing.peakWatts} W`,
      `Desired Backup Duration: ${backupHours} hours`,
      `Grid Connection: ${gridAvailable === 'off_grid' ? 'Off-grid' : gridAvailable === 'yes_unstable' ? 'Grid available (frequent outages)' : 'Reliable grid'}`,
      `Indicative Inverter Size: ${sizing.suggestedInverterKva} kVA`,
      `Indicative LiFePO4 Battery: ${sizing.suggestedBatteryKwh} kWh`,
      `Indicative Solar Array: ${sizing.suggestedSolarKwp} kWp`,
    ].join('\n')
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-7 border border-neutral-200 bg-neutral-50 p-5 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-base font-extrabold text-black">Appliance Load Table</h3>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => addRow()}
              className="px-3.5 py-2 min-h-[40px] bg-black text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer hover:bg-[#0F766E]"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Appliance</span>
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {rows.map((row) => (
            <div key={row.id} className="bg-white border border-neutral-200 p-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end">
              <div className="sm:col-span-5">
                <label className="block text-[10px] font-mono uppercase text-neutral-500 mb-1">Appliance</label>
                <input
                  type="text"
                  value={row.name}
                  onChange={(e) => updateRow(row.id, { name: e.target.value })}
                  className="w-full px-2.5 py-2 border border-neutral-300 text-xs text-black"
                />
              </div>
              <div className="grid grid-cols-3 gap-2 sm:col-span-6">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-neutral-500 mb-1">Qty</label>
                  <input
                    type="number"
                    min={0}
                    value={row.quantity}
                    onChange={(e) => updateRow(row.id, { quantity: Number(e.target.value) })}
                    className="w-full px-2 py-2 border border-neutral-300 text-xs font-mono text-black tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-neutral-500 mb-1">Watts</label>
                  <input
                    type="number"
                    min={0}
                    value={row.watts}
                    onChange={(e) => updateRow(row.id, { watts: Number(e.target.value) })}
                    className="w-full px-2 py-2 border border-neutral-300 text-xs font-mono text-black tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-neutral-500 mb-1">Hrs/Day</label>
                  <input
                    type="number"
                    min={0}
                    max={24}
                    step={0.5}
                    value={row.hours}
                    onChange={(e) => updateRow(row.id, { hours: Number(e.target.value) })}
                    className="w-full px-2 py-2 border border-neutral-300 text-xs font-mono text-black tabular-nums"
                  />
                </div>
              </div>
              <div className="sm:col-span-1 flex justify-end">
                <button
                  type="button"
                  onClick={() => removeRow(row.id)}
                  aria-label="Remove appliance"
                  className="p-2 text-neutral-400 hover:text-red-600 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-neutral-200">
          <div>
            <label htmlFor="solar-backup-hrs" className="block text-xs font-bold text-black uppercase tracking-wider mb-1.5">
              Desired Backup Duration (Hours)
            </label>
            <input
              id="solar-backup-hrs"
              type="number"
              min={1}
              max={48}
              value={backupHours}
              onChange={(e) => setBackupHours(Math.max(1, Number(e.target.value) || 1))}
              className="w-full px-3 py-2.5 min-h-[44px] bg-white border border-neutral-300 text-sm font-mono font-bold text-black"
            />
          </div>
          <div>
            <label htmlFor="solar-grid" className="block text-xs font-bold text-black uppercase tracking-wider mb-1.5">
              Grid Connection
            </label>
            <select
              id="solar-grid"
              value={gridAvailable}
              onChange={(e) => setGridAvailable(e.target.value as 'yes_unstable' | 'yes_reliable' | 'off_grid')}
              className="w-full px-3 py-2.5 min-h-[44px] bg-white border border-neutral-300 text-xs sm:text-sm text-black"
            >
              <option value="yes_unstable">Grid available (frequent outages)</option>
              <option value="yes_reliable">Grid available (reliable)</option>
              <option value="off_grid">Off-grid site</option>
            </select>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 bg-[#0A0A0A] text-white border border-black p-6 sm:p-7 space-y-5">
        <div className="pb-4 border-b border-neutral-800">
          <div className="text-[11px] font-mono uppercase tracking-widest text-[#2DD4BF]">
            Indicative Solar Sizing
          </div>
          <div className="text-lg font-extrabold text-white mt-0.5">Preliminary System Guide</div>
        </div>

        <dl className="space-y-3 text-sm">
          <div className="flex items-baseline justify-between gap-3">
            <dt className="text-neutral-300 text-xs">Daily energy consumption</dt>
            <dd className="font-mono font-bold text-white tabular-nums">{sizing.dailyKwh} kWh / day</dd>
          </div>
          <div className="flex items-baseline justify-between gap-3">
            <dt className="text-neutral-300 text-xs">Connected peak load</dt>
            <dd className="font-mono font-bold text-white tabular-nums">{sizing.peakWatts.toLocaleString()} W</dd>
          </div>
          <div className="flex items-baseline justify-between gap-3 pt-2 border-t border-neutral-800">
            <dt className="text-neutral-300 text-xs">Suggested inverter capacity</dt>
            <dd className="font-mono font-extrabold text-[#2DD4BF] tabular-nums">{sizing.suggestedInverterKva} kVA</dd>
          </div>
          <div className="flex items-baseline justify-between gap-3">
            <dt className="text-neutral-300 text-xs">Suggested LiFePO4 battery bank</dt>
            <dd className="font-mono font-extrabold text-[#2DD4BF] tabular-nums">{sizing.suggestedBatteryKwh} kWh</dd>
          </div>
          <div className="flex items-baseline justify-between gap-3">
            <dt className="text-neutral-300 text-xs">Indicative solar panel array</dt>
            <dd className="font-mono font-extrabold text-[#2DD4BF] tabular-nums">{sizing.suggestedSolarKwp} kWp</dd>
          </div>
        </dl>

        <div className="p-3.5 bg-neutral-950 border border-neutral-800 text-[11px] text-neutral-300 leading-relaxed space-y-1">
          <div className="font-bold text-white">Engineering Assumptions Used:</div>
          <div>· 4.8 peak sun hours/day (Kenyan average), 78% PV system derating</div>
          <div>· 80% usable LiFePO4 depth of discharge, 90% inverter efficiency</div>
          <div>· 1.3× safety headroom on connected peak load</div>
          <div className="pt-1 text-neutral-400">
            Pricing &amp; guaranteed runtime require a physical site load audit and roof/shading inspection.
          </div>
        </div>

        <a
          href={solarWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-3.5 px-4 min-h-[46px] bg-[#0F766E] hover:bg-[#115E59] text-white text-xs font-extrabold tracking-wider flex items-center justify-center gap-2 transition-colors"
        >
          <MessageSquare className="w-4 h-4 shrink-0" />
          <span>REQUEST SOLAR ASSESSMENT</span>
        </a>
      </div>
    </div>
  );
};

export const NetworkingEstimator: React.FC = () => {
  const [buildingType, setBuildingType] = useState(NETWORK_BUILDING_TYPES[3]);
  const [floors, setFloors] = useState(1);
  const [areaSqm, setAreaSqm] = useState(250);
  const [accessPoints, setAccessPoints] = useState(3);
  const [outlets, setOutlets] = useState(12);
  const [isp, setIsp] = useState(NETWORK_ISP_OPTIONS[0]);
  const [equipment, setEquipment] = useState<string[]>([
    NETWORK_EQUIPMENT_OPTIONS[0],
    NETWORK_EQUIPMENT_OPTIONS[1],
  ]);

  const toggleEq = (name: string) =>
    setEquipment((prev) => (prev.includes(name) ? prev.filter((x) => x !== name) : [...prev, name]));

  const estCableMeters = Math.round(((accessPoints + outlets) * (25 + (floors - 1) * 8)) / 10) * 10;
  const recommendedSwitchPorts = Math.max(8, Math.ceil((accessPoints + outlets + 4) / 8) * 8);

  const waUrl = buildWhatsappUrl(
    [
      'Hello Demi Tech Solutions,',
      '',
      'I would like a Networking & IT Infrastructure quotation.',
      '',
      `Building Type: ${buildingType}`,
      `Floors: ${floors} | Approx. Area: ${areaSqm} sqm`,
      `Access Points: ${accessPoints} | Network Outlets: ${outlets}`,
      `Internet Provider: ${isp}`,
      `Required Equipment: ${equipment.join(', ') || 'To be advised'}`,
      `Indicative Structured Cabling: ~${estCableMeters}m Cat6/Cat6A`,
      `Recommended Switch Capacity: ${recommendedSwitchPorts}-port managed switch`,
    ].join('\n')
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-7 border border-neutral-200 bg-neutral-50 p-5 sm:p-7 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase text-black mb-1.5">Building Type</label>
            <select value={buildingType} onChange={(e) => setBuildingType(e.target.value)} className="w-full px-3 py-2.5 min-h-[44px] bg-white border border-neutral-300 text-xs sm:text-sm text-black">
              {NETWORK_BUILDING_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-black mb-1.5">Internet Provider</label>
            <select value={isp} onChange={(e) => setIsp(e.target.value)} className="w-full px-3 py-2.5 min-h-[44px] bg-white border border-neutral-300 text-xs sm:text-sm text-black">
              {NETWORK_ISP_OPTIONS.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div>
            <label className="block text-xs font-bold text-black mb-1">Floors</label>
            <input type="number" min={1} max={30} value={floors} onChange={(e) => setFloors(Math.max(1, Number(e.target.value) || 1))} className="w-full px-3 py-2.5 min-h-[44px] bg-white border border-neutral-300 text-sm font-mono font-bold text-black" />
          </div>
          <div>
            <label className="block text-xs font-bold text-black mb-1">Area (sqm)</label>
            <input type="number" min={20} max={50000} value={areaSqm} onChange={(e) => setAreaSqm(Math.max(20, Number(e.target.value) || 20))} className="w-full px-3 py-2.5 min-h-[44px] bg-white border border-neutral-300 text-sm font-mono font-bold text-black" />
          </div>
          <div>
            <label className="block text-xs font-bold text-black mb-1">Access Points</label>
            <input type="number" min={1} max={200} value={accessPoints} onChange={(e) => setAccessPoints(Math.max(1, Number(e.target.value) || 1))} className="w-full px-3 py-2.5 min-h-[44px] bg-white border border-neutral-300 text-sm font-mono font-bold text-black" />
          </div>
          <div>
            <label className="block text-xs font-bold text-black mb-1">LAN Outlets</label>
            <input type="number" min={0} max={500} value={outlets} onChange={(e) => setOutlets(Math.max(0, Number(e.target.value) || 0))} className="w-full px-3 py-2.5 min-h-[44px] bg-white border border-neutral-300 text-sm font-mono font-bold text-black" />
          </div>
        </div>

        <div>
          <div className="text-xs font-bold uppercase text-black mb-2">Required Equipment Scope</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {NETWORK_EQUIPMENT_OPTIONS.map((item) => (
              <label key={item} className="flex items-start gap-2 p-3 bg-white border border-neutral-200 text-xs cursor-pointer">
                <input type="checkbox" checked={equipment.includes(item)} onChange={() => toggleEq(item)} className="mt-0.5 accent-[#0F766E]" />
                <span className="text-neutral-800">{item}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 bg-[#07182E] text-white border border-slate-800 p-6 sm:p-7 space-y-5">
        <div className="pb-4 border-b border-slate-800">
          <div className="text-[11px] font-mono uppercase tracking-widest text-[#2DD4BF]">
            Indicative Scope Summary
          </div>
          <div className="text-lg font-extrabold text-white mt-0.5">Network Deployment Plan</div>
        </div>
        <dl className="space-y-3 text-xs sm:text-sm">
          <div className="flex justify-between gap-3"><dt className="text-slate-300">Estimated Cat6/Cat6A cable</dt><dd className="font-mono font-bold text-[#2DD4BF] tabular-nums">~{estCableMeters} m</dd></div>
          <div className="flex justify-between gap-3"><dt className="text-slate-300">Switch port capacity</dt><dd className="font-mono font-bold text-white tabular-nums">{recommendedSwitchPorts} ports min</dd></div>
          <div className="flex justify-between gap-3"><dt className="text-slate-300">Total active drops (AP + LAN)</dt><dd className="font-mono font-bold text-white tabular-nums">{accessPoints + outlets}</dd></div>
          <div className="flex justify-between gap-3 pt-2 border-t border-slate-800"><dt className="text-slate-300">Equipment &amp; labour cost</dt><dd className="font-mono text-xs text-amber-300">Quotation required</dd></div>
        </dl>
        <p className="text-[11px] text-slate-300 leading-relaxed">
          Exact pricing depends on wall construction, conduit routing, rack position, and confirmed MikroTik / UniFi / Starlink hardware specifications following site survey.
        </p>
        <a href={waUrl} target="_blank" rel="noopener noreferrer" className="w-full py-3.5 px-4 min-h-[46px] bg-[#0F766E] hover:bg-[#115E59] text-white text-xs font-extrabold tracking-wider flex items-center justify-center gap-2 transition-colors">
          <MessageSquare className="w-4 h-4 shrink-0" />
          <span>REQUEST NETWORK QUOTE</span>
        </a>
      </div>
    </div>
  );
};

export const PosSystemConfigurator: React.FC = () => {
  const [bizType, setBizType] = useState(POS_BUSINESS_TYPES[0]);
  const [counters, setCounters] = useState(1);
  const [branches, setBranches] = useState(1);
  const [receiptPrinters, setReceiptPrinters] = useState(1);
  const [barcodeScanners, setBarcodeScanners] = useState(1);
  const [kitchenPrinters, setKitchenPrinters] = useState(0);
  const [needsInventory, setNeedsInventory] = useState(true);
  const [needsMpesa, setNeedsMpesa] = useState(true);
  const [needsEtims, setNeedsEtims] = useState(true);

  const recommendedStack = useMemo(() => {
    if (branches > 1 || needsInventory || needsEtims) {
      return 'Self-hosted ERPNext or Dolibarr multi-branch POS with centralized inventory, accounting, and reporting.';
    }
    if (bizType.includes('Restaurant') || bizType.includes('Bar')) {
      return 'Hospitality POS architecture with kitchen/bar order printing, table management, and shift cash-up control.';
    }
    return 'Commercial retail POS setup with barcode scanning, receipt printing, and daily stock-movement tracking.';
  }, [bizType, branches, needsInventory, needsEtims]);

  const waUrl = buildWhatsappUrl(
    [
      'Hello Demi Tech Solutions,',
      '',
      'I configured a POS System and would like a quotation.',
      '',
      `Business Type: ${bizType}`,
      `Checkout Counters: ${counters} | Branches: ${branches}`,
      `Receipt Printers: ${receiptPrinters} | Barcode Scanners: ${barcodeScanners} | Kitchen Printers: ${kitchenPrinters}`,
      `Inventory Module: ${needsInventory ? 'Yes' : 'No'}`,
      `M-Pesa Integration: ${needsMpesa ? 'Yes' : 'No'}`,
      `KRA eTIMS Workflow: ${needsEtims ? 'Yes' : 'No'}`,
    ].join('\n')
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-7 border border-neutral-200 bg-neutral-50 p-5 sm:p-7 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="sm:col-span-1">
            <label className="block text-xs font-bold uppercase text-black mb-1.5">Business Type</label>
            <select value={bizType} onChange={(e) => setBizType(e.target.value)} className="w-full px-3 py-2.5 min-h-[44px] bg-white border border-neutral-300 text-xs sm:text-sm text-black">
              {POS_BUSINESS_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-black mb-1.5">Checkout Counters</label>
            <input type="number" min={1} max={100} value={counters} onChange={(e) => setCounters(Math.max(1, Number(e.target.value) || 1))} className="w-full px-3 py-2.5 min-h-[44px] bg-white border border-neutral-300 text-sm font-mono font-bold text-black" />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-black mb-1.5">Branches</label>
            <input type="number" min={1} max={50} value={branches} onChange={(e) => setBranches(Math.max(1, Number(e.target.value) || 1))} className="w-full px-3 py-2.5 min-h-[44px] bg-white border border-neutral-300 text-sm font-mono font-bold text-black" />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-bold text-black mb-1">Receipt Printers</label>
            <input type="number" min={0} max={100} value={receiptPrinters} onChange={(e) => setReceiptPrinters(Math.max(0, Number(e.target.value) || 0))} className="w-full px-3 py-2.5 min-h-[44px] bg-white border border-neutral-300 text-sm font-mono font-bold text-black" />
          </div>
          <div>
            <label className="block text-xs font-bold text-black mb-1">Barcode Scanners</label>
            <input type="number" min={0} max={100} value={barcodeScanners} onChange={(e) => setBarcodeScanners(Math.max(0, Number(e.target.value) || 0))} className="w-full px-3 py-2.5 min-h-[44px] bg-white border border-neutral-300 text-sm font-mono font-bold text-black" />
          </div>
          <div>
            <label className="block text-xs font-bold text-black mb-1">Kitchen Printers</label>
            <input type="number" min={0} max={50} value={kitchenPrinters} onChange={(e) => setKitchenPrinters(Math.max(0, Number(e.target.value) || 0))} className="w-full px-3 py-2.5 min-h-[44px] bg-white border border-neutral-300 text-sm font-mono font-bold text-black" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {[
            { label: 'Inventory control', checked: needsInventory, set: setNeedsInventory },
            { label: 'M-Pesa integration', checked: needsMpesa, set: setNeedsMpesa },
            { label: 'KRA eTIMS workflow', checked: needsEtims, set: setNeedsEtims },
          ].map((item) => (
            <label key={item.label} className="flex items-center gap-2 p-3 bg-white border border-neutral-200 text-xs font-semibold text-black cursor-pointer">
              <input type="checkbox" checked={item.checked} onChange={(e) => item.set(e.target.checked)} className="accent-[#0F766E]" />
              <span>{item.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="lg:col-span-5 bg-[#0A0A0A] text-white border border-black p-6 sm:p-7 space-y-5">
        <div className="pb-4 border-b border-neutral-800">
          <div className="text-[11px] font-mono uppercase tracking-widest text-[#2DD4BF]">
            Recommended POS Blueprint
          </div>
          <div className="text-lg font-extrabold text-white mt-0.5">{bizType}</div>
        </div>
        <p className="text-xs sm:text-sm text-neutral-200 leading-relaxed">{recommendedStack}</p>
        <ul className="space-y-2 text-xs text-neutral-300">
          <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#2DD4BF] shrink-0" /><span>{counters} counter(s) across {branches} branch(es)</span></li>
          <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#2DD4BF] shrink-0" /><span>{receiptPrinters} receipt · {barcodeScanners} scanner · {kitchenPrinters} kitchen printer</span></li>
          {needsMpesa && <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#2DD4BF] shrink-0" /><span>M-Pesa Till / Paybill reconciliation workflow</span></li>}
          {needsEtims && <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#2DD4BF] shrink-0" /><span>KRA eTIMS invoicing workflow integration</span></li>}
        </ul>
        <div className="text-xs font-mono text-amber-300">Hardware &amp; deployment: Quotation required</div>
        <a href={waUrl} target="_blank" rel="noopener noreferrer" className="w-full py-3.5 px-4 min-h-[46px] bg-[#0F766E] hover:bg-[#115E59] text-white text-xs font-extrabold tracking-wider flex items-center justify-center gap-2 transition-colors">
          <MessageSquare className="w-4 h-4 shrink-0" />
          <span>REQUEST POS QUOTATION</span>
        </a>
      </div>
    </div>
  );
};

export const CalculatorsHub: React.FC<CalculatorsHubProps> = ({
  onNavigate,
  onOpenConsultation,
  initialTab = 'cctv',
  standalonePage = true,
}) => {
  const [activeTab, setActiveTab] = useState<CalculatorTabId>(initialTab);

  const tabs: { id: CalculatorTabId; label: string; icon: React.ReactNode }[] = [
    { id: 'cctv', label: 'CCTV Quotation (8-Step)', icon: <Camera className="w-4 h-4 shrink-0" /> },
    { id: 'solar', label: 'Solar Sizing', icon: <Sun className="w-4 h-4 shrink-0" /> },
    { id: 'networking', label: 'Networking Estimator', icon: <Wifi className="w-4 h-4 shrink-0" /> },
    { id: 'pos', label: 'POS Configurator', icon: <ShoppingCart className="w-4 h-4 shrink-0" /> },
  ];

  return (
    <div className="bg-white text-neutral-900">
      {standalonePage && (
        <section className="bg-[#0A0A0A] text-white pt-10 pb-12 sm:pt-14 sm:pb-16 border-b border-neutral-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {onNavigate && (
              <Breadcrumbs
                dark={true}
                onNavigate={onNavigate}
                items={[{ label: 'Home', page: 'home' }, { label: 'Quotation Calculators' }]}
              />
            )}
            <div className="text-xs font-mono uppercase tracking-widest text-[#2DD4BF] mb-2">
              Interactive Engineering Estimators · Free &amp; No Sign-Up
            </div>
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4 text-balance">
              Estimate Your CCTV, Solar, Network &amp; POS Project
            </h1>
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-2xl">
              Use our practical engineering estimators to size your requirements and send a pre-filled quotation request to {COMPANY_INFO.name} on WhatsApp. Unpriced hardware and custom features clearly indicate <strong className="text-white">Quotation required</strong>.
            </p>
          </div>
        </section>
      )}

      <section className="py-12 sm:py-16 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 pb-6 mb-8 border-b border-neutral-200">
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    trackEvent('calculator_used', { calculator: tab.id, action: 'switch_tab' });
                  }}
                  className={`px-4 py-3 min-h-[44px] text-xs font-bold border inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#0F766E] text-white border-[#0F766E]'
                      : 'bg-neutral-50 text-neutral-800 border-neutral-300 hover:border-black'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {activeTab === 'cctv' && <AdvancedCctvCalculator onOpenConsultation={onOpenConsultation} />}
          {activeTab === 'solar' && <SolarSizingCalculator />}
          {activeTab === 'networking' && <NetworkingEstimator />}
          {activeTab === 'pos' && <PosSystemConfigurator />}

          {/* Automated Formal Quotation Request (Pending Human Engineering Approval) */}
          <CalculatorQuotationRequestForm calculatorType={activeTab} />

          {standalonePage && onNavigate && (
            <div className="mt-10 pt-8 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4 text-xs">
              <div className="inline-flex items-center gap-2 text-neutral-600">
                <Calculator className="w-4 h-4 text-[#0F766E]" />
                <span>Looking specifically for full Hikvision Analogue HD vs. IP equipment tables and warranty details?</span>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('cctv-prices')}
                className="font-bold text-[#0F766E] hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <span>Open Hikvision CCTV Prices (Kenya)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

const CALCULATOR_LABELS: Record<CalculatorTabId, string> = {
  cctv: 'CCTV System',
  solar: 'Solar & Backup',
  networking: 'Networking & Wi-Fi',
  pos: 'POS & Business Automation',
};

const CalculatorQuotationRequestForm: React.FC<{ calculatorType: CalculatorTabId }> = ({
  calculatorType,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('Kisumu');
  const [summary, setSummary] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRef, setSubmittedRef] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!customerName.trim() || !phone.trim()) {
      setErrorMsg('Please enter your name and phone/WhatsApp number.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/quotations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          calculatorType,
          customerName: customerName.trim(),
          company: company.trim(),
          phone: phone.trim(),
          email: email.trim() || undefined,
          location: location.trim() || 'Kisumu',
          summary: summary.trim() || `${CALCULATOR_LABELS[calculatorType]} quotation request from interactive estimator`,
          configuration: { calculatorType, requestedFrom: '/calculators/' },
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success || !data.id) {
        setErrorMsg(data.error || 'Could not log your quotation request.');
      } else {
        setSubmittedRef(data.id);
        trackEvent('cta_click', { cta: 'calculator_quote_submitted', calculator: calculatorType });
      }
    } catch {
      setErrorMsg('Network error submitting request. Please retry or use WhatsApp.');
    }
    setSubmitting(false);
  };

  return (
    <div className="mt-10 border border-neutral-200 bg-neutral-50 p-6 sm:p-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 pb-4 border-b border-neutral-200">
        <div>
          <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#0F766E] font-bold mb-1.5">
            <FileCheck2 className="w-4 h-4" />
            <span>Formal Quotation Desk · Human Engineering Review</span>
          </div>
          <h3 className="text-xl font-extrabold text-black">
            Request a Formal {CALCULATOR_LABELS[calculatorType]} Quotation
          </h3>
          <p className="text-xs sm:text-sm text-neutral-600 mt-1 max-w-2xl">
            Calculator figures are indicative only. Submit your requirement to receive a reference number—every final commercial quotation is reviewed and approved by a human engineer.
          </p>
        </div>
      </div>

      {submittedRef ? (
        <div className="bg-white border border-neutral-300 p-6 text-center space-y-2.5">
          <CheckCircle2 className="w-10 h-10 text-[#0F766E] mx-auto" />
          <div className="text-xs font-mono uppercase tracking-widest text-[#0F766E] font-bold">
            Pending Human Approval
          </div>
          <div className="text-2xl font-mono font-extrabold text-black">{submittedRef}</div>
          <p className="text-xs text-neutral-600 max-w-lg mx-auto">
            Your quotation request has been saved. Our engineering team will review equipment availability, cabling routes, and site conditions before issuing a binding quote.
          </p>
          <button
            type="button"
            onClick={() => {
              setSubmittedRef('');
              setSummary('');
            }}
            className="mt-2 px-4 py-2 text-xs font-semibold border border-neutral-300 hover:border-black cursor-pointer"
          >
            Submit Another Request
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {errorMsg && (
            <div className="p-3 bg-red-50 border border-red-300 text-xs font-semibold text-red-900">
              {errorMsg}
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <input
              type="text"
              required
              placeholder="Full Name *"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              className="px-3.5 py-2.5 min-h-[44px] bg-white border border-neutral-300 text-sm focus:border-[#0F766E] focus:outline-none"
            />
            <input
              type="text"
              placeholder="Company (Optional)"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="px-3.5 py-2.5 min-h-[44px] bg-white border border-neutral-300 text-sm focus:border-[#0F766E] focus:outline-none"
            />
            <input
              type="tel"
              required
              placeholder="Phone / WhatsApp *"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="px-3.5 py-2.5 min-h-[44px] bg-white border border-neutral-300 text-sm focus:border-[#0F766E] focus:outline-none"
            />
            <input
              type="text"
              placeholder="Site Location (e.g. Kisumu)"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="px-3.5 py-2.5 min-h-[44px] bg-white border border-neutral-300 text-sm focus:border-[#0F766E] focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <input
              type="email"
              placeholder="Email (Optional)"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="px-3.5 py-2.5 min-h-[44px] bg-white border border-neutral-300 text-sm focus:border-[#0F766E] focus:outline-none"
            />
            <input
              type="text"
              placeholder="Brief system specs / camera count / inverter size / counters"
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="sm:col-span-2 px-3.5 py-2.5 min-h-[44px] bg-white border border-neutral-300 text-sm focus:border-[#0F766E] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="px-6 py-3.5 min-h-[46px] bg-black hover:bg-[#0F766E] disabled:opacity-60 text-white text-xs font-extrabold tracking-wider inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <span>{submitting ? 'SUBMITTING...' : 'SUBMIT FOR HUMAN APPROVAL'}</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </form>
      )}
    </div>
  );
};

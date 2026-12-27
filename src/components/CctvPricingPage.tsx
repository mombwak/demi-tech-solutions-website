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
  ChevronDown,
  Info,
  MessageSquare,
  ShieldCheck,
  Wrench,
  XCircle,
} from 'lucide-react';
import { PageView } from '../types.ts';
import { COMPANY_INFO } from '../data/content.ts';
import {
  CCTV_ANALOGUE_PACKAGES,
  CCTV_BRAND_POSITIONING,
  CCTV_CARE_SERVICES,
  CCTV_COMPARISON_ROWS,
  CCTV_CUSTOM_QUANTITIES,
  CCTV_IP_PACKAGES,
  CCTV_MATERIALS_DISCLAIMER,
  CCTV_PRICING_FAQS,
  CCTV_PROPERTY_TYPES,
  CCTV_QUANTITY_OPTIONS,
  CCTV_RESOLUTIONS,
  CCTV_WARRANTY_COVERED,
  CCTV_WARRANTY_EXCLUDED,
  CctvTechnologyId,
  buildCctvCustomQuoteWhatsappUrl,
  buildCctvMaintenanceWhatsappUrl,
  buildCctvSpecialistWhatsappUrl,
  buildCctvWhatsappUrl,
  calculateCctvEstimate,
  formatKes,
} from '../data/cctvPricing.ts';
import { Breadcrumbs } from './Breadcrumbs.tsx';
import { trackEvent } from '../utils/analytics.ts';

interface CctvPricingPageProps {
  onNavigate: (page: PageView) => void;
  onOpenConsultation: (defaultDivision?: string) => void;
}

export const CctvPricingPage: React.FC<CctvPricingPageProps> = ({
  onNavigate,
  onOpenConsultation,
}) => {
  // Calculator state — default to IP 4-camera base (KES 45,000 + 25% = KES 56,250)
  const [selectedTech, setSelectedTech] = useState<CctvTechnologyId>('ip');
  const [selectedQtyOption, setSelectedQtyOption] = useState<number | 'Custom'>(4);
  const [customQtyInput, setCustomQtyInput] = useState<string>('6');
  const [resolutionId, setResolutionId] = useState<string>('ip-2mp');
  const [propertyType, setPropertyType] = useState<string>(CCTV_PROPERTY_TYPES[0]);
  const [customerLocation, setCustomerLocation] = useState<string>('');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [analogueImgError, setAnalogueImgError] = useState(false);
  const [ipImgError, setIpImgError] = useState(false);

  const effectiveCameras = useMemo(() => {
    if (selectedQtyOption === 'Custom') {
      const parsed = parseInt(customQtyInput, 10);
      if (Number.isNaN(parsed) || parsed < 1) return 1;
      return Math.min(500, parsed);
    }
    return selectedQtyOption;
  }, [selectedQtyOption, customQtyInput]);

  const estimate = useMemo(
    () =>
      calculateCctvEstimate({
        technology: selectedTech,
        cameras: effectiveCameras,
        resolutionId,
      }),
    [selectedTech, effectiveCameras, resolutionId]
  );

  const whatsappQuoteUrl = useMemo(
    () =>
      buildCctvWhatsappUrl({
        technologyLabel: estimate.technologyLabel,
        cameras: estimate.cameras,
        resolutionLabel: estimate.resolutionLabel,
        propertyType,
        location: customerLocation,
        equipmentCostKes: estimate.equipmentCostKes,
        installationLabourKes: estimate.installationLabourKes,
        estimatedSubtotalKes: estimate.estimatedSubtotalKes,
      }),
    [estimate, propertyType, customerLocation]
  );

  const specialistWhatsappUrl = buildCctvSpecialistWhatsappUrl();
  const maintenanceWhatsappUrl = buildCctvMaintenanceWhatsappUrl();
  const customQuoteWhatsappUrl = buildCctvCustomQuoteWhatsappUrl();

  const handleTechnologyChange = (tech: CctvTechnologyId) => {
    setSelectedTech(tech);
    setResolutionId(CCTV_RESOLUTIONS[tech][0].id);
  };

  const loadTierIntoCalculator = (tech: CctvTechnologyId, cameras: number) => {
    setSelectedTech(tech);
    setSelectedQtyOption(cameras);
    setResolutionId(CCTV_RESOLUTIONS[tech][0].id);
    trackEvent('package_quote_click', { context: 'cctv_tier_calculator', technology: tech, cameras });
    const el = document.getElementById('cctv-calculator');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const currentResolutions = CCTV_RESOLUTIONS[selectedTech];

  return (
    <div className="bg-white text-neutral-900">
      {/* 1. Hero & Breadcrumb */}
      <section className="bg-[#0A0A0A] text-white pt-10 pb-14 sm:pt-14 sm:pb-20 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            dark={true}
            onNavigate={onNavigate}
            items={[
              { label: 'Home', page: 'home' },
              { label: 'Security & Surveillance', page: 'service-security' },
              { label: 'CCTV Installation Prices Kenya' },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-8">
              <div className="text-xs font-mono uppercase tracking-widest text-[#2DD4BF] mb-3">
                Hikvision CCTV Pricing Guide · Kenya
              </div>
              <h1 className="text-2xl min-[375px]:text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.08] mb-5 text-balance">
                Hikvision CCTV Installation Prices in Kenya
              </h1>
              <p className="text-base sm:text-lg font-semibold text-neutral-100 leading-relaxed max-w-2xl mb-3">
                {CCTV_BRAND_POSITIONING}
              </p>
              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-2xl mb-8">
                Compare indicative equipment budgets for Analogue HD (Turbo HD DVR) and IP CCTV (NVR &amp; PoE) systems from 2 to 64 cameras. Calculate transparent 25% installation labour instantly and request a detailed WhatsApp quotation for residential, commercial, and industrial sites across Kenya.
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollToSection('cctv-calculator')}
                  className="px-6 py-3.5 min-h-[46px] text-xs font-bold tracking-wider text-white bg-[#0F766E] hover:bg-[#115E59] transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <Calculator className="w-4 h-4 shrink-0" />
                  <span>CALCULATE INSTALLATION COST</span>
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('compare-systems')}
                  className="px-6 py-3.5 min-h-[46px] text-xs font-bold tracking-wider text-black bg-white hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <span>COMPARE CCTV SYSTEMS</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>

                <a
                  href={specialistWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('whatsapp_click', { context: 'cctv_pricing_hero_specialist' })
                  }
                  className="px-5 py-3.5 min-h-[46px] text-xs font-bold tracking-wider text-white border border-neutral-700 hover:border-white hover:bg-neutral-900 transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4 text-[#2DD4BF] shrink-0" />
                  <span>TALK TO A CCTV SPECIALIST</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 border border-neutral-800 bg-neutral-950 p-6">
              <div className="text-xs font-mono uppercase tracking-widest text-[#2DD4BF] mb-3">
                Transparent Pricing Rules
              </div>
              <dl className="space-y-3 text-xs">
                <div className="flex items-baseline justify-between gap-4 pb-2.5 border-b border-neutral-800">
                  <dt className="text-neutral-400">Analogue HD Equipment</dt>
                  <dd className="font-mono font-bold text-white tabular-nums">From KES 20,000</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 pb-2.5 border-b border-neutral-800">
                  <dt className="text-neutral-400">IP CCTV Equipment</dt>
                  <dd className="font-mono font-bold text-white tabular-nums">From KES 30,000</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 pb-2.5 border-b border-neutral-800">
                  <dt className="text-neutral-400">Installation Labour</dt>
                  <dd className="font-mono font-bold text-[#2DD4BF] tabular-nums">25% of Equipment</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-neutral-400">Workmanship Warranty</dt>
                  <dd className="font-mono font-bold text-white tabular-nums">12 Months</dd>
                </div>
              </dl>
              <p className="mt-4 pt-3 border-t border-neutral-800 text-[11px] text-neutral-400 leading-relaxed">
                All table prices below are <strong className="text-neutral-200">indicative equipment budgets</strong>, not complete installed package prices.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Anchor Bar */}
      <nav
        aria-label="CCTV Pricing Sections"
        className="bg-neutral-50 border-b border-neutral-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold text-neutral-700">
          <button
            type="button"
            onClick={() => scrollToSection('analogue-hd')}
            className="hover:text-[#0F766E] transition-colors cursor-pointer whitespace-nowrap"
          >
            01. Analogue HD Pricing
          </button>
          <span className="text-neutral-300" aria-hidden="true">/</span>
          <button
            type="button"
            onClick={() => scrollToSection('ip-cctv')}
            className="hover:text-[#0F766E] transition-colors cursor-pointer whitespace-nowrap"
          >
            02. IP CCTV Pricing
          </button>
          <span className="text-neutral-300" aria-hidden="true">/</span>
          <button
            type="button"
            onClick={() => scrollToSection('cctv-calculator')}
            className="hover:text-[#0F766E] transition-colors cursor-pointer whitespace-nowrap"
          >
            03. 25% Labour Calculator
          </button>
          <span className="text-neutral-300" aria-hidden="true">/</span>
          <button
            type="button"
            onClick={() => scrollToSection('installation-assurance')}
            className="hover:text-[#0F766E] transition-colors cursor-pointer whitespace-nowrap"
          >
            04. Warranty &amp; CCTV Care
          </button>
          <span className="text-neutral-300" aria-hidden="true">/</span>
          <button
            type="button"
            onClick={() => scrollToSection('cctv-faqs')}
            className="hover:text-[#0F766E] transition-colors cursor-pointer whitespace-nowrap"
          >
            05. FAQs
          </button>
        </div>
      </nav>

      {/* 2A. DISTINCT SECTION A: Hikvision Analogue HD CCTV */}
      <section
        id="analogue-hd"
        className="py-16 sm:py-20 bg-white border-b border-neutral-200 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch mb-10">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="text-xs font-mono uppercase tracking-widest text-neutral-500 mb-2">
                Technology Option A · Turbo HD &amp; Coaxial DVR
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-black mb-4 text-balance">
                Hikvision Analogue HD CCTV
              </h2>
              <p className="text-sm sm:text-base text-neutral-700 leading-relaxed mb-4 max-w-2xl">
                Built around Turbo HD cameras and compatible DVR recording systems, Analogue HD offers a dependable, cost-effective surveillance foundation for residential homes, shops, kiosks, and premises with existing coaxial cabling.
              </p>
              <div className="flex items-start gap-2.5 p-4 bg-neutral-50 border border-neutral-200 text-xs text-neutral-700 leading-relaxed max-w-2xl">
                <Info className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-black">Indicative Equipment Budget Only:</strong> Figures listed below cover indicative equipment budgets for Turbo HD camera and DVR systems. They are <strong>not</strong> complete installed package prices. Installation labour (25%) and additional site materials are calculated separately.
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[4/3] lg:h-full bg-neutral-100 border border-neutral-200 overflow-hidden">
                {!analogueImgError ? (
                  <img
                    src="/assets/images/cctv_analogue_hd_kit.jpg"
                    alt="Hikvision-compatible Analogue HD dome and bullet security cameras beside an 8-channel DVR recorder and coaxial BNC cable"
                    width={800}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setAnalogueImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-neutral-100 text-neutral-600">
                    <Camera className="w-10 h-10 mb-3 text-neutral-400" />
                    <div className="text-sm font-bold text-neutral-900">Analogue HD Turbo HD &amp; DVR Kit</div>
                    <div className="text-xs text-neutral-500 mt-1">Coaxial BNC camera and recorder architecture</div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block border border-neutral-200 bg-white">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-neutral-100 border-b border-neutral-200 text-xs font-mono uppercase tracking-wider text-neutral-600">
                  <th className="py-3.5 px-5 font-semibold">Package</th>
                  <th className="py-3.5 px-5 font-semibold">Cameras</th>
                  <th className="py-3.5 px-5 font-semibold">Typical Application</th>
                  <th className="py-3.5 px-5 font-semibold text-right">Indicative Equipment Budget</th>
                  <th className="py-3.5 px-5 font-semibold text-right">25% Labour (Calc.)</th>
                  <th className="py-3.5 px-5 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 text-sm">
                {CCTV_ANALOGUE_PACKAGES.map((pkg) => {
                  const labour = Math.round(pkg.equipmentBudgetKes * 0.25);
                  return (
                    <tr
                      key={pkg.id}
                      className={`transition-colors hover:bg-neutral-50 ${
                        pkg.featured ? 'bg-neutral-50/70' : 'bg-white'
                      }`}
                    >
                      <td className="py-4 px-5">
                        <div className="font-bold text-black">{pkg.name}</div>
                        <div className="text-xs text-neutral-500 mt-0.5">{pkg.recorderNote}</div>
                      </td>
                      <td className="py-4 px-5 font-mono font-bold text-neutral-900 tabular-nums whitespace-nowrap">
                        {pkg.cameras} Cameras
                      </td>
                      <td className="py-4 px-5 text-xs text-neutral-700 leading-relaxed">
                        {pkg.idealFor}
                      </td>
                      <td className="py-4 px-5 text-right font-mono font-extrabold text-black tabular-nums whitespace-nowrap">
                        KES {formatKes(pkg.equipmentBudgetKes)}
                      </td>
                      <td className="py-4 px-5 text-right font-mono text-xs text-neutral-600 tabular-nums whitespace-nowrap">
                        + KES {formatKes(labour)}
                      </td>
                      <td className="py-4 px-5 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => loadTierIntoCalculator('analogue', pkg.cameras)}
                          className="px-3.5 py-2 text-xs font-bold text-black border border-neutral-300 hover:border-black hover:bg-black hover:text-white transition-colors cursor-pointer"
                        >
                          Estimate
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Cards (Zero Horizontal Overflow) */}
          <div className="md:hidden space-y-3">
            {CCTV_ANALOGUE_PACKAGES.map((pkg) => {
              const labour = Math.round(pkg.equipmentBudgetKes * 0.25);
              return (
                <div
                  key={pkg.id}
                  className="p-4 border border-neutral-200 bg-white space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-sm font-extrabold text-black">{pkg.name}</div>
                      <div className="text-xs font-mono text-neutral-600 tabular-nums">
                        {pkg.cameras} Cameras · Analogue HD
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-sm font-mono font-extrabold text-black tabular-nums">
                        KES {formatKes(pkg.equipmentBudgetKes)}
                      </div>
                      <div className="text-[11px] font-mono text-neutral-500">Equipment budget</div>
                    </div>
                  </div>
                  <p className="text-xs text-neutral-700 leading-relaxed">{pkg.idealFor}</p>
                  <div className="flex items-center justify-between gap-3 pt-2.5 border-t border-neutral-100">
                    <span className="text-[11px] font-mono text-neutral-600 tabular-nums">
                      25% Labour: +KES {formatKes(labour)}
                    </span>
                    <button
                      type="button"
                      onClick={() => loadTierIntoCalculator('analogue', pkg.cameras)}
                      className="px-3.5 py-2 min-h-[40px] text-xs font-bold text-black border border-neutral-300 hover:bg-black hover:text-white transition-colors cursor-pointer"
                    >
                      Calculate
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2B. DISTINCT SECTION B: Hikvision IP CCTV */}
      <section
        id="ip-cctv"
        className="py-16 sm:py-20 bg-[#07182E] text-white border-b border-slate-800 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch mb-10">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="text-xs font-mono uppercase tracking-widest text-[#2DD4BF] mb-2">
                Technology Option B · Network Cameras, NVR &amp; PoE
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white mb-4 text-balance">
                Hikvision IP CCTV
              </h2>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed mb-4 max-w-2xl">
                Engineered around IP network cameras, compatible NVRs, and PoE switching infrastructure where applicable. IP CCTV runs cleanly over structured Ethernet cabling and scales efficiently for offices, supermarkets, hotels, schools, warehouses, and multi-building industrial facilities.
              </p>
              <div className="flex items-start gap-2.5 p-4 bg-slate-900/70 border border-slate-700 text-xs text-slate-200 leading-relaxed max-w-2xl">
                <Info className="w-4 h-4 text-[#2DD4BF] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">Indicative Equipment Budget Only:</strong> Figures below represent indicative equipment budgets for IP network cameras and compatible NVR/PoE setups. They are <strong>not</strong> complete installed package prices. Installation labour (25%) and additional site materials are calculated separately.
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[4/3] lg:h-full bg-slate-900 border border-slate-700 overflow-hidden">
                {!ipImgError ? (
                  <img
                    src="/assets/images/cctv_ip_nvr_poe_kit.jpg"
                    alt="Hikvision-compatible IP network bullet and turret cameras with rackmount NVR recorder, PoE network switch, and Cat6 Ethernet cables"
                    width={800}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setIpImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-slate-900 text-slate-300">
                    <Camera className="w-10 h-10 mb-3 text-[#2DD4BF]" />
                    <div className="text-sm font-bold text-white">IP Network Camera, NVR &amp; PoE Kit</div>
                    <div className="text-xs text-slate-400 mt-1">Structured Ethernet and PoE surveillance architecture</div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block border border-slate-700 bg-slate-950/60">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-900 border-b border-slate-700 text-xs font-mono uppercase tracking-wider text-slate-300">
                  <th className="py-3.5 px-5 font-semibold">Package</th>
                  <th className="py-3.5 px-5 font-semibold">Cameras</th>
                  <th className="py-3.5 px-5 font-semibold">Typical Application</th>
                  <th className="py-3.5 px-5 font-semibold text-right">Indicative Equipment Budget</th>
                  <th className="py-3.5 px-5 font-semibold text-right">25% Labour (Calc.)</th>
                  <th className="py-3.5 px-5 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-sm">
                {CCTV_IP_PACKAGES.map((pkg) => {
                  const labour = Math.round(pkg.equipmentBudgetKes * 0.25);
                  return (
                    <tr
                      key={pkg.id}
                      className={`transition-colors hover:bg-slate-900/90 ${
                        pkg.featured ? 'bg-slate-900/50' : ''
                      }`}
                    >
                      <td className="py-4 px-5">
                        <div className="font-bold text-white">{pkg.name}</div>
                        <div className="text-xs text-slate-400 mt-0.5">{pkg.recorderNote}</div>
                      </td>
                      <td className="py-4 px-5 font-mono font-bold text-slate-100 tabular-nums whitespace-nowrap">
                        {pkg.cameras} Cameras
                      </td>
                      <td className="py-4 px-5 text-xs text-slate-300 leading-relaxed">
                        {pkg.idealFor}
                      </td>
                      <td className="py-4 px-5 text-right font-mono font-extrabold text-white tabular-nums whitespace-nowrap">
                        KES {formatKes(pkg.equipmentBudgetKes)}
                      </td>
                      <td className="py-4 px-5 text-right font-mono text-xs text-[#2DD4BF] tabular-nums whitespace-nowrap">
                        + KES {formatKes(labour)}
                      </td>
                      <td className="py-4 px-5 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => loadTierIntoCalculator('ip', pkg.cameras)}
                          className="px-3.5 py-2 text-xs font-bold text-white bg-[#0F766E] hover:bg-[#115E59] transition-colors cursor-pointer"
                        >
                          Estimate
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Cards (Zero Horizontal Overflow) */}
          <div className="md:hidden space-y-3">
            {CCTV_IP_PACKAGES.map((pkg) => {
              const labour = Math.round(pkg.equipmentBudgetKes * 0.25);
              return (
                <div
                  key={pkg.id}
                  className="p-4 border border-slate-700 bg-slate-950/70 space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-sm font-extrabold text-white">{pkg.name}</div>
                      <div className="text-xs font-mono text-[#2DD4BF] tabular-nums">
                        {pkg.cameras} Cameras · IP CCTV
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-sm font-mono font-extrabold text-white tabular-nums">
                        KES {formatKes(pkg.equipmentBudgetKes)}
                      </div>
                      <div className="text-[11px] font-mono text-slate-400">Equipment budget</div>
                    </div>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{pkg.idealFor}</p>
                  <div className="flex items-center justify-between gap-3 pt-2.5 border-t border-slate-800">
                    <span className="text-[11px] font-mono text-[#2DD4BF] tabular-nums">
                      25% Labour: +KES {formatKes(labour)}
                    </span>
                    <button
                      type="button"
                      onClick={() => loadTierIntoCalculator('ip', pkg.cameras)}
                      className="px-3.5 py-2 min-h-[40px] text-xs font-bold text-white bg-[#0F766E] hover:bg-[#115E59] transition-colors cursor-pointer"
                    >
                      Calculate
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Side-by-Side Comparison Summary */}
      <section
        id="compare-systems"
        className="py-16 sm:py-20 bg-neutral-50 border-b border-neutral-200 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <div className="text-xs font-mono uppercase tracking-widest text-[#0F766E] mb-2">
              Quick Technology Comparison
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-black mb-3 text-balance">
              Analogue HD vs. IP CCTV at a Glance
            </h2>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Choose Analogue HD when optimising budget on straightforward layouts or upgrading existing coax runs. Choose IP CCTV for network-driven scalability and larger multi-zone commercial deployments.
            </p>
          </div>

          <div className="hidden md:block border border-neutral-200 bg-white">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-neutral-100 border-b border-neutral-200 text-xs font-mono uppercase tracking-wider text-neutral-700">
                  <th className="py-3.5 px-5 font-semibold w-1/4">Comparison Factor</th>
                  <th className="py-3.5 px-5 font-semibold w-[37.5%]">Hikvision Analogue HD (DVR)</th>
                  <th className="py-3.5 px-5 font-semibold w-[37.5%]">Hikvision IP CCTV (NVR / PoE)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 text-xs sm:text-sm">
                {CCTV_COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature}>
                    <td className="py-4 px-5 font-bold text-black align-top">{row.feature}</td>
                    <td className="py-4 px-5 text-neutral-700 align-top leading-relaxed">
                      {row.analogue}
                    </td>
                    <td className="py-4 px-5 text-neutral-900 align-top leading-relaxed bg-[#F0FDFA]/50">
                      {row.ip}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="md:hidden space-y-3">
            {CCTV_COMPARISON_ROWS.map((row) => (
              <div key={row.feature} className="border border-neutral-200 bg-white p-4 space-y-2.5">
                <div className="text-xs font-extrabold text-black pb-2 border-b border-neutral-100">
                  {row.feature}
                </div>
                <div>
                  <div className="text-[11px] font-mono text-neutral-500 mb-0.5">Analogue HD</div>
                  <div className="text-xs text-neutral-700 leading-relaxed">{row.analogue}</div>
                </div>
                <div className="pt-2 border-t border-neutral-100">
                  <div className="text-[11px] font-mono text-[#0F766E] mb-0.5">IP CCTV</div>
                  <div className="text-xs text-neutral-900 leading-relaxed">{row.ip}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Automatic 25% Installation Labour Calculator */}
      <section
        id="cctv-calculator"
        className="py-16 sm:py-24 bg-white border-b border-neutral-200 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono uppercase tracking-widest text-[#0F766E] mb-2">
              Instant Estimate Tool · No Registration Required
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-black mb-3 text-balance">
              CCTV Installation Labour Calculator (25%)
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
              Select your preferred technology, camera count, resolution tier, property type, and location. Installation labour is automatically computed using the exact formula{' '}
              <span className="font-mono font-semibold text-black">
                Installation Labour = Equipment Cost × 0.25
              </span>
              .
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Controls */}
            <div className="lg:col-span-7 border border-neutral-200 bg-neutral-50 p-5 sm:p-8 space-y-6">
              {/* Technology Segmented Selector */}
              <div>
                <label className="block text-xs font-bold text-black uppercase tracking-wider mb-2.5">
                  1. CCTV Technology
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleTechnologyChange('analogue')}
                    className={`px-4 py-3.5 min-h-[48px] text-left border transition-colors cursor-pointer ${
                      selectedTech === 'analogue'
                        ? 'bg-black text-white border-black'
                        : 'bg-white text-neutral-800 border-neutral-300 hover:border-black'
                    }`}
                  >
                    <div className="text-xs font-extrabold">Analogue HD CCTV</div>
                    <div
                      className={`text-[11px] mt-0.5 ${
                        selectedTech === 'analogue' ? 'text-neutral-300' : 'text-neutral-500'
                      }`}
                    >
                      Turbo HD cameras &amp; DVR
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTechnologyChange('ip')}
                    className={`px-4 py-3.5 min-h-[48px] text-left border transition-colors cursor-pointer ${
                      selectedTech === 'ip'
                        ? 'bg-[#07182E] text-white border-[#07182E]'
                        : 'bg-white text-neutral-800 border-neutral-300 hover:border-[#07182E]'
                    }`}
                  >
                    <div className="text-xs font-extrabold">IP CCTV</div>
                    <div
                      className={`text-[11px] mt-0.5 ${
                        selectedTech === 'ip' ? 'text-[#2DD4BF]' : 'text-neutral-500'
                      }`}
                    >
                      Network cameras, NVR &amp; PoE
                    </div>
                  </button>
                </div>
              </div>

              {/* Camera Quantity */}
              <div>
                <label className="block text-xs font-bold text-black uppercase tracking-wider mb-2.5">
                  2. Number of Cameras
                </label>
                <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                  {CCTV_QUANTITY_OPTIONS.map((opt) => {
                    const isActive = selectedQtyOption === opt;
                    return (
                      <button
                        key={String(opt)}
                        type="button"
                        onClick={() => setSelectedQtyOption(opt)}
                        className={`py-2.5 px-2 min-h-[44px] text-xs font-mono font-bold border transition-colors cursor-pointer tabular-nums ${
                          isActive
                            ? 'bg-[#0F766E] text-white border-[#0F766E]'
                            : 'bg-white text-neutral-800 border-neutral-300 hover:border-black'
                        } ${opt === 'Custom' ? 'col-span-2 sm:col-span-2 font-sans' : ''}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {selectedQtyOption === 'Custom' && (
                  <div className="mt-3 flex flex-col sm:flex-row sm:items-center gap-2.5">
                    <label htmlFor="custom-camera-count" className="text-xs font-semibold text-neutral-700 shrink-0">
                      Enter exact camera count:
                    </label>
                    <input
                      id="custom-camera-count"
                      type="number"
                      min={1}
                      max={500}
                      step={1}
                      value={customQtyInput}
                      onChange={(e) => setCustomQtyInput(e.target.value)}
                      className="w-full sm:w-36 px-3.5 py-2.5 min-h-[44px] bg-white border border-neutral-300 text-sm font-mono font-bold text-black focus:outline-none focus:border-[#0F766E] focus:ring-1 focus:ring-[#0F766E]"
                      placeholder="e.g. 20"
                    />
                    <span className="text-[11px] text-neutral-500">
                      Supports 3, 20, 40, or more than 64 cameras.
                    </span>
                  </div>
                )}
              </div>

              {/* Camera Resolution */}
              <div>
                <label
                  htmlFor="cctv-resolution"
                  className="block text-xs font-bold text-black uppercase tracking-wider mb-2"
                >
                  3. Camera Resolution Tier
                </label>
                <select
                  id="cctv-resolution"
                  value={resolutionId}
                  onChange={(e) => setResolutionId(e.target.value)}
                  className="w-full px-3.5 py-3 min-h-[46px] bg-white border border-neutral-300 text-xs sm:text-sm text-black focus:outline-none focus:border-[#0F766E] focus:ring-1 focus:ring-[#0F766E]"
                >
                  {currentResolutions.map((res) => (
                    <option key={res.id} value={res.id}>
                      {res.label}
                    </option>
                  ))}
                </select>
                <p className="mt-1.5 text-[11px] text-neutral-500">
                  {currentResolutions.find((r) => r.id === resolutionId)?.note}
                </p>
              </div>

              {/* Property Type & Customer Location */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="cctv-property-type"
                    className="block text-xs font-bold text-black uppercase tracking-wider mb-2"
                  >
                    4. Property Type
                  </label>
                  <select
                    id="cctv-property-type"
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    className="w-full px-3.5 py-3 min-h-[46px] bg-white border border-neutral-300 text-xs sm:text-sm text-black focus:outline-none focus:border-[#0F766E] focus:ring-1 focus:ring-[#0F766E]"
                  >
                    {CCTV_PROPERTY_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="cctv-location"
                    className="block text-xs font-bold text-black uppercase tracking-wider mb-2"
                  >
                    5. Location (Town / Estate / County)
                  </label>
                  <input
                    id="cctv-location"
                    type="text"
                    value={customerLocation}
                    onChange={(e) => setCustomerLocation(e.target.value)}
                    placeholder="e.g. Kisumu, Milimani"
                    className="w-full px-3.5 py-3 min-h-[46px] bg-white border border-neutral-300 text-xs sm:text-sm text-black focus:outline-none focus:border-[#0F766E] focus:ring-1 focus:ring-[#0F766E]"
                  />
                </div>
              </div>
            </div>

            {/* Live Calculation Output Panel */}
            <div className="lg:col-span-5 border border-black bg-[#0A0A0A] text-white p-6 sm:p-8 lg:sticky lg:top-24">
              <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-neutral-800">
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-widest text-[#2DD4BF]">
                    Estimate Summary
                  </div>
                  <div className="text-base font-extrabold text-white mt-0.5">
                    {estimate.technologyLabel}
                  </div>
                </div>
                <div className="text-right font-mono text-xs text-neutral-300 tabular-nums shrink-0">
                  {estimate.cameras} {estimate.cameras === 1 ? 'Camera' : 'Cameras'}
                </div>
              </div>

              {estimate.isCustomEstimate && (
                <div className="mb-5 p-3.5 bg-neutral-900 border border-amber-500/50 text-xs text-amber-100 leading-relaxed">
                  <span className="font-bold text-amber-300">Preliminary Estimate: </span>
                  {estimate.estimateNote}
                </div>
              )}

              <dl className="space-y-3.5 text-sm">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-neutral-300 text-xs sm:text-sm">Equipment estimate</dt>
                  <dd
                    data-testid="calc-equipment"
                    className="font-mono font-bold text-white tabular-nums whitespace-nowrap"
                  >
                    KES {formatKes(estimate.equipmentCostKes)}
                  </dd>
                </div>

                <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-neutral-800">
                  <dt className="text-neutral-300 text-xs sm:text-sm">
                    Installation labour (25%)
                  </dt>
                  <dd
                    data-testid="calc-labour"
                    className="font-mono font-bold text-[#2DD4BF] tabular-nums whitespace-nowrap"
                  >
                    KES {formatKes(estimate.installationLabourKes)}
                  </dd>
                </div>

                <div className="flex items-baseline justify-between gap-4 pt-1">
                  <dt className="text-sm font-extrabold text-white">Estimated subtotal</dt>
                  <dd
                    data-testid="calc-subtotal"
                    className="text-xl sm:text-2xl font-mono font-extrabold text-white tabular-nums whitespace-nowrap"
                  >
                    KES {formatKes(estimate.estimatedSubtotalKes)}
                  </dd>
                </div>
              </dl>

              <div className="mt-4 text-[11px] font-mono text-neutral-400 leading-relaxed">
                Formula: KES {formatKes(estimate.equipmentCostKes)} + (KES{' '}
                {formatKes(estimate.equipmentCostKes)} × 0.25) = KES{' '}
                {formatKes(estimate.estimatedSubtotalKes)}
              </div>

              <div className="mt-5 p-3.5 bg-neutral-950 border border-neutral-800 text-[11px] text-neutral-300 leading-relaxed">
                {CCTV_MATERIALS_DISCLAIMER}
              </div>

              <div className="mt-6 space-y-2.5">
                <a
                  href={whatsappQuoteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="calc-whatsapp-cta"
                  onClick={() =>
                    trackEvent('whatsapp_click', {
                      context: 'cctv_calculator_quote',
                      technology: estimate.technology,
                      cameras: estimate.cameras,
                      subtotal: estimate.estimatedSubtotalKes,
                    })
                  }
                  className="w-full py-4 px-5 min-h-[48px] text-xs font-extrabold tracking-wider text-white bg-[#0F766E] hover:bg-[#115E59] transition-colors flex items-center justify-center gap-2 text-center"
                >
                  <MessageSquare className="w-4 h-4 shrink-0" />
                  <span>REQUEST A QUOTATION</span>
                </a>

                <button
                  type="button"
                  onClick={() => onOpenConsultation('CCTV Surveillance & Security Installations')}
                  className="w-full py-3.5 px-5 min-h-[44px] text-xs font-bold tracking-wider text-white border border-neutral-700 hover:border-white transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Book Redeemable Site Survey</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    trackEvent('calculator_used', { calculator: 'cctv', source: 'cctv_pricing_page' });
                    onNavigate('calculators');
                  }}
                  className="w-full py-3 px-4 min-h-[42px] text-[11px] font-mono text-[#2DD4BF] hover:text-white transition-colors flex items-center justify-center gap-1.5 cursor-pointer underline underline-offset-4"
                >
                  <span>Need camera types, storage &amp; cabling? Open 8-Step CCTV Wizard</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Warranty & Maintenance — THE DEMI TECH INSTALLATION ASSURANCE */}
      <section
        id="installation-assurance"
        className="py-16 sm:py-24 bg-neutral-50 border-b border-neutral-200 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <div className="text-xs font-mono uppercase tracking-widest text-[#0F766E] mb-2">
              Warranty &amp; Ongoing Support
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-black mb-4 text-balance">
              THE DEMI TECH INSTALLATION ASSURANCE
            </h2>
            <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
              We don&apos;t just install cameras and walk away. We remain available to support the systems we install.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* 12-Month Installation Workmanship Warranty */}
            <div className="lg:col-span-7 bg-white border border-neutral-200 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-wider text-[#0F766E] font-bold mb-3">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>12-Month Installation Workmanship Warranty</span>
                </div>
                <h3 className="text-xl font-extrabold text-black mb-3">
                  What Our Installation Warranty Covers
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-6">
                  Every CCTV system installed by Demi Tech Solutions carries a 12-month installation workmanship warranty. Hardware defects are handled separately in accordance with applicable manufacturer or supplier warranties.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-6 border-b border-neutral-200">
                  <div>
                    <div className="text-xs font-bold text-black uppercase tracking-wider mb-3">
                      Covered (12 Months)
                    </div>
                    <ul className="space-y-2.5">
                      {CCTV_WARRANTY_COVERED.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs text-neutral-800">
                          <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="text-xs font-bold text-black uppercase tracking-wider mb-3">
                      Excluded Unless Covered Separately
                    </div>
                    <ul className="space-y-2.5">
                      {CCTV_WARRANTY_EXCLUDED.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs text-neutral-700">
                          <XCircle className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <p className="pt-5 text-xs text-neutral-600 leading-relaxed">
                After the initial 12-month workmanship warranty period, maintenance, servicing, and technical support may attract additional charges based on system size and site location.
              </p>
            </div>

            {/* Optional DEMI TECH CCTV CARE */}
            <div className="lg:col-span-5 bg-[#07182E] text-white border border-slate-800 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#2DD4BF] mb-3">
                  <Wrench className="w-4 h-4 shrink-0" />
                  <span>Optional Preventive Service</span>
                </div>
                <h3 className="text-xl font-extrabold text-white mb-2">
                  DEMI TECH CCTV CARE
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                  Scheduled preventive inspections to keep cameras clean, hard drives healthy, and recordings dependable long after handover.
                </p>

                <ul className="space-y-2.5 mb-8">
                  {CCTV_CARE_SERVICES.map((service) => (
                    <li key={service} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-100">
                      <CheckCircle2 className="w-4 h-4 text-[#2DD4BF] shrink-0 mt-0.5" />
                      <span>{service}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-slate-800 space-y-2.5">
                <a
                  href={maintenanceWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('whatsapp_click', { context: 'cctv_care_maintenance_quote' })
                  }
                  className="w-full py-3.5 px-5 min-h-[46px] text-xs font-extrabold tracking-wider text-white bg-[#0F766E] hover:bg-[#115E59] transition-colors flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4 shrink-0" />
                  <span>Request a Maintenance Quote</span>
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('maintenance')}
                  className="w-full py-2.5 text-xs font-semibold text-slate-300 hover:text-white underline underline-offset-4 cursor-pointer"
                >
                  View broader Maintenance &amp; SLA overview
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Custom CCTV Solutions */}
      <section className="py-16 sm:py-20 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <div className="text-xs font-mono uppercase tracking-widest text-[#0F766E] mb-2">
                Tailored Camera Counts &amp; Sites
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-black mb-4 text-balance">
                Need a Custom CCTV System?
              </h2>
              <p className="text-sm text-neutral-700 leading-relaxed mb-6">
                Real buildings rarely fit neatly into fixed kits. Whether you need 3 cameras for a compact storefront, 20 cameras across two floors, or a multi-building system above 64 cameras, we engineer the layout around blind spots, lighting, storage retention, and cabling paths.
              </p>

              <a
                href={customQuoteWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('whatsapp_click', { context: 'cctv_custom_solutions' })
                }
                className="inline-flex items-center justify-center gap-2 px-6 py-4 min-h-[46px] text-xs font-extrabold tracking-wider text-white bg-black hover:bg-[#0F766E] transition-colors w-full sm:w-auto"
              >
                <MessageSquare className="w-4 h-4 shrink-0" />
                <span>REQUEST A QUOTATION</span>
              </a>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <div>
                <h3 className="text-xs font-mono uppercase tracking-wider text-neutral-500 font-bold mb-3">
                  Custom Camera Quantities
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {CCTV_CUSTOM_QUANTITIES.map((qty) => (
                    <a
                      key={qty}
                      href={buildCctvCustomQuoteWhatsappUrl(
                        qty.includes('camera') ? qty : `${qty} cameras`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-3 border border-neutral-200 hover:border-black bg-neutral-50 hover:bg-white text-xs font-mono font-bold text-black transition-colors flex items-center justify-between gap-2"
                    >
                      <span className="truncate">{qty}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-neutral-200">
                <h3 className="text-xs font-mono uppercase tracking-wider text-neutral-500 font-bold mb-3">
                  Property Types We Secure Across Kenya
                </h3>
                <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs sm:text-sm text-neutral-800">
                  {CCTV_PROPERTY_TYPES.map((type, idx) => (
                    <React.Fragment key={type}>
                      <span className="font-medium">{type}</span>
                      {idx < CCTV_PROPERTY_TYPES.length - 1 && (
                        <span className="text-neutral-300" aria-hidden="true">·</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. 10 Frequently Asked Questions (synced 1:1 with FAQPage JSON-LD) */}
      <section
        id="cctv-faqs"
        className="py-16 sm:py-20 bg-neutral-50 border-b border-neutral-200 scroll-mt-20"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <div className="text-xs font-mono uppercase tracking-widest text-[#0F766E] mb-2">
              Frequently Asked Questions
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-black text-balance">
              Hikvision CCTV Pricing, Installation &amp; Warranty FAQs
            </h2>
          </div>

          <div className="border-t border-neutral-300 divide-y divide-neutral-300">
            {CCTV_PRICING_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full py-5 flex items-start justify-between gap-4 text-left cursor-pointer group"
                  >
                    <h3 className="text-sm sm:text-base font-bold text-black group-hover:text-[#0F766E] transition-colors leading-snug">
                      {faq.question}
                    </h3>
                    <ChevronDown
                      className={`w-5 h-5 text-neutral-500 shrink-0 mt-0.5 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#0F766E]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-8 text-xs sm:text-sm text-neutral-700 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Internal Navigation Links */}
      <section className="py-14 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-mono uppercase tracking-widest text-neutral-500 mb-4">
            Related Security &amp; Support Pages
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                title: 'CCTV & Security Division',
                desc: 'Explore access control, electric fencing, alarms & integrated security.',
                page: 'service-security' as PageView,
              },
              {
                title: 'CCTV & Network Stabilization',
                desc: 'Fix orphaned Hikvision/Dahua DVRs, blind spots, and unstable remote viewing.',
                page: 'service-cctv-stabilization' as PageView,
              },
              {
                title: 'Maintenance & SLA Contracts',
                desc: 'Preventive monitoring and recurring support for businesses across Kenya.',
                page: 'maintenance' as PageView,
              },
              {
                title: 'Contact & Project Enquiry',
                desc: `Reach our desk directly on ${COMPANY_INFO.phone} or submit a formal enquiry.`,
                page: 'contact' as PageView,
              },
            ].map((link) => (
              <button
                key={link.page}
                type="button"
                onClick={() => onNavigate(link.page)}
                className="p-5 border border-neutral-200 hover:border-black bg-neutral-50 hover:bg-white text-left transition-colors cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="text-sm font-bold text-black group-hover:text-[#0F766E] transition-colors flex items-center justify-between gap-2 mb-1.5">
                    <span>{link.title}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </div>
                  <p className="text-xs text-neutral-600 leading-relaxed">{link.desc}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Closing Business Message */}
      <section className="py-16 sm:py-20 bg-[#0A0A0A] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-xs font-mono uppercase tracking-widest text-[#2DD4BF] mb-3">
            DEMI TECH SOLUTIONS
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white mb-5 text-balance">
            Genuine Hikvision. Professional Installation. Reliable Security.
          </h2>
          <p className="text-sm sm:text-base text-neutral-200 leading-relaxed max-w-2xl mx-auto mb-4">
            From a simple two-camera home installation to a 64-camera commercial surveillance system, we design, install and support CCTV solutions built around your security requirements.
          </p>
          <p className="text-xs sm:text-sm text-neutral-400 mb-2">
            Transparent pricing. Professional workmanship. One-year installation warranty.
          </p>
          <p className="text-sm font-bold text-[#2DD4BF] mb-8">
            Technology That Protects. Systems That Perform.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
            <a
              href={whatsappQuoteUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent('whatsapp_click', { context: 'cctv_closing_quote' })
              }
              className="px-6 py-4 min-h-[46px] text-xs font-extrabold tracking-wider text-white bg-[#0F766E] hover:bg-[#115E59] transition-colors flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4 shrink-0" />
              <span>REQUEST A QUOTATION</span>
            </a>

            <a
              href={specialistWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent('whatsapp_click', { context: 'cctv_closing_specialist' })
              }
              className="px-6 py-4 min-h-[46px] text-xs font-extrabold tracking-wider text-black bg-white hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2"
            >
              <span>TALK TO A CCTV SPECIALIST</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

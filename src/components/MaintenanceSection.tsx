/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { CheckCircle2, ArrowUpRight, Shield } from 'lucide-react';
import { MAINTENANCE_TIERS } from '../data/solutions.ts';

interface MaintenanceSectionProps {
  onStartProject: () => void;
}

export const MaintenanceSection: React.FC<MaintenanceSectionProps> = ({
  onStartProject,
}) => {
  return (
    <section className="py-20 sm:py-24 bg-neutral-50 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-3xl">
            <div className="text-xs font-mono uppercase tracking-widest text-[#0F766E] mb-3">
              Lifecycle Care &amp; Reliability
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-black tracking-tight mb-4 text-balance">
              ONGOING SUPPORT &amp; SYSTEM MAINTENANCE.
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
              Technology infrastructure performs reliably when maintained proactively. Alongside turnkey deployment, we offer structured maintenance agreements scaled cleanly to system complexity—never forced one-size-fits-all pricing.
            </p>
          </div>

          <div className="text-xs font-mono text-neutral-500 shrink-0 flex items-center gap-2">
            <Shield className="w-4 h-4 text-[#0F766E]" />
            <span>Quoted by facility scope &amp; asset inventory</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {MAINTENANCE_TIERS.map((tier, idx) => (
            <div
              key={tier.id}
              className={`p-8 border flex flex-col justify-between transition-colors ${
                idx === 1
                  ? 'bg-white border-black shadow-sm'
                  : 'bg-white border-neutral-200 hover:border-black'
              }`}
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono pb-4 mb-4 border-b border-neutral-100">
                  <span className="text-[#0F766E] font-bold">{tier.code}</span>
                  <span className="text-neutral-500">{tier.positioning}</span>
                </div>

                <h3 className="text-xl font-extrabold text-black mb-2">{tier.name}</h3>
                <p className="text-xs text-neutral-600 leading-relaxed mb-6">
                  {tier.description}
                </p>

                <ul className="space-y-3 mb-8">
                  {tier.deliverables.map((del, dIdx) => (
                    <li key={dIdx} className="flex items-start gap-2.5 text-xs text-neutral-800">
                      <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{del}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-neutral-100 space-y-4">
                <div className="text-[11px] text-neutral-500">
                  <strong className="text-black">Typical Fit:</strong> {tier.suitableFor}
                </div>
                <button
                  type="button"
                  onClick={onStartProject}
                  className="w-full py-3.5 text-xs font-bold tracking-wider text-white bg-black hover:bg-[#0F766E] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>REQUEST MAINTENANCE PROPOSAL</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

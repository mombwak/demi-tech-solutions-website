/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShieldCheck, ArrowRight, LifeBuoy } from 'lucide-react';
import { PageView } from '../types.ts';
import { BUSINESS_CONTINUITY_SERVICES } from '../data/enterpriseContent.ts';

interface BusinessContinuitySectionProps {
  onNavigate?: (page: PageView) => void;
  onStartContract?: () => void;
}

export const BusinessContinuitySection: React.FC<BusinessContinuitySectionProps> = ({
  onNavigate,
  onStartContract,
}) => {
  return (
    <section className="mt-16 pt-16 border-t border-zinc-200">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div>
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-teal-800 mb-3">
            <ShieldCheck className="w-4 h-4 text-teal-700" />
            Business Continuity & Disaster Recovery
          </div>
          <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950">
            Keep Sales, Security & Data Running Through Outages
          </h3>
          <p className="mt-3 text-sm sm:text-base text-zinc-600 max-w-2xl leading-relaxed">
            Preventative maintenance retainers combine verified backups, network failover, and power resilience so one hard-drive failure, fibre cut, or power surge never halts your operations.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          {onStartContract && (
            <button
              type="button"
              onClick={onStartContract}
              className="inline-flex items-center gap-2 bg-zinc-950 text-white px-5 py-3 text-xs font-semibold uppercase tracking-wider hover:bg-teal-800 transition-colors min-h-[44px]"
            >
              Request Continuity Retainer
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate('support')}
              className="inline-flex items-center gap-2 border border-zinc-300 text-zinc-900 px-5 py-3 text-xs font-semibold uppercase tracking-wider hover:border-zinc-950 transition-colors min-h-[44px]"
            >
              <LifeBuoy className="w-4 h-4 text-teal-700" />
              Support Portal
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-zinc-200 border border-zinc-200">
        {BUSINESS_CONTINUITY_SERVICES.map((item) => (
          <div key={item.code} className="bg-white p-6 flex flex-col justify-between">
            <div>
              <div className="font-mono text-[11px] font-semibold tracking-wider text-teal-800 mb-2">
                {item.code}
              </div>
              <h4 className="text-base font-semibold text-zinc-950 mb-2">{item.title}</h4>
              <p className="text-sm text-zinc-600 leading-relaxed">{item.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

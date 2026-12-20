/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { WHY_US_REASONS, COMMON_BRANDS } from '../data/content.ts';

export const WhyUs: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-14">
          <div className="text-xs font-mono uppercase tracking-widest text-[#0F766E] mb-3">
            Engineering Philosophy
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-black tracking-tight mb-4 text-balance">
            WHY DEMI TECH SOLUTIONS?
          </h2>
          <p className="text-base text-neutral-600 leading-relaxed">
            Our credibility rests on methodological engineering, quality hardware selection, clean workmanship, and transparent client accountability—never empty marketing claims.
          </p>
        </div>

        {/* 4 Core Trust Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_US_REASONS.map((reason) => (
            <div
              key={reason.number}
              className="p-5 sm:p-6 bg-neutral-50 border border-neutral-200 flex flex-col justify-between"
            >
              <div>
                <div className="text-xl font-mono font-bold text-[#0F766E] mb-4">
                  {reason.number}
                </div>
                <h3 className="text-base font-bold text-black mb-2.5 leading-snug">
                  {reason.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Technology Familiarity (Transparent Non-Affiliation Statement) */}
        <div className="mt-8 p-5 sm:p-7 bg-white border border-neutral-200">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 mb-5 border-b border-neutral-100">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#0F766E] font-bold mb-1">
                Technology Familiarity
              </div>
              <h3 className="text-base sm:text-lg font-extrabold text-black">
                Platforms &amp; Hardware Ecosystems We Regularly Integrate
              </h3>
            </div>
            <p className="text-[11px] text-neutral-500 max-w-md leading-relaxed">
              Listed strictly to indicate technical integration familiarity. No authorized dealer status or manufacturer certification is implied unless formally confirmed in writing.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {COMMON_BRANDS.map((brand) => (
              <div
                key={brand}
                className="px-3.5 py-2.5 bg-neutral-50 border border-neutral-200 text-xs font-mono font-semibold text-neutral-800 text-center"
              >
                {brand}
              </div>
            ))}
          </div>
        </div>

        {/* Discipline Separation & Statutory Clarity */}
        <div className="mt-6 p-5 sm:p-6 bg-neutral-900 text-white border border-neutral-800 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="text-[11px] font-mono text-[#2DD4BF] uppercase tracking-widest mb-1">
              Discipline &amp; Safety Accountability
            </div>
            <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed max-w-4xl">
              Low-voltage technology integration (CCTV, networking, smart controls) and regulated mains electrical works are executed as distinct technical scopes. Electrical distribution work requiring regulatory licensing is undertaken by appropriately licensed personnel.
            </p>
          </div>
          <div className="text-[11px] font-mono text-neutral-400 shrink-0 uppercase tracking-wider">
            Documented Handovers
          </div>
        </div>
      </div>
    </section>
  );
};

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

interface CompanyIntroProps {
  onLearnMore: () => void;
  onOpenConsultation: () => void;
}

export const CompanyIntro: React.FC<CompanyIntroProps> = ({
  onLearnMore,
  onOpenConsultation,
}) => {
  return (
    <section className="py-20 sm:py-24 bg-neutral-900 text-white border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7">
            <div className="text-xs font-mono uppercase tracking-widest text-[#2DD4BF] mb-4">
              Integrated Technology Philosophy
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white leading-tight mb-6 text-balance">
              TECHNOLOGY WORKS BEST WHEN DESIGNED AS ONE CONNECTED SYSTEM.
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-neutral-300 leading-relaxed max-w-2xl">
              <p>
                Modern properties and growing businesses depend on interdependent systems: retail and hospitality counters require reliable POS systems backed by UPS and stable networks, premises depend on well-placed CCTV surveillance and perimeter security installations (access control, electric fencing, and alarms), and operations require resilient solar backup and clean connectivity.
              </p>
              <p>
                From our Kisumu base across Western Kenya into Nairobi and regional centres, Demi Tech Solutions coordinates POS systems, CCTV and security installations, smart automation, solar energy, and procurement under single-point engineering accountability.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onLearnMore}
                className="px-6 py-3.5 text-xs font-bold tracking-wider text-black bg-white hover:bg-neutral-200 transition-colors flex items-center gap-2 cursor-pointer"
              >
                <span>ABOUT DEMI TECH SOLUTIONS</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onOpenConsultation}
                className="px-6 py-3.5 text-xs font-bold tracking-wider text-white bg-transparent hover:bg-neutral-800 border border-neutral-700 transition-colors cursor-pointer"
              >
                <span>BOOK CONSULTATION</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-neutral-950 p-8 border border-neutral-800">
            <h3 className="text-xs font-mono uppercase tracking-widest text-neutral-400 mb-6">
              Core Engineering Tenets
            </h3>

            <div className="space-y-5">
              <div className="flex items-start gap-3.5">
                <CheckCircle2 className="w-5 h-5 text-[#2DD4BF] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-white mb-1">Assessment Before Equipment</h4>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    Load profiling, physical cable paths, RF conditions, and workflow bottlenecks are analysed before hardware is specified.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <CheckCircle2 className="w-5 h-5 text-[#2DD4BF] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-white mb-1">Open, Serviceable Standards</h4>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    We implement proven platforms and commercial-grade hardware without locking clients out of their own infrastructure.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <CheckCircle2 className="w-5 h-5 text-[#2DD4BF] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-white mb-1">Commissioning Documentation</h4>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    Installations conclude with labelled panels, network legends, credential handovers, and practical team training.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-neutral-800 flex items-center justify-between text-[11px] text-neutral-400 font-mono">
              <span>REMOTE-FIRST · FIELD DISPATCH</span>
              <span>KISUMU &amp; KENYA</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

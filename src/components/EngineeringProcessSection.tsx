/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { HOW_WE_WORK_STAGES } from '../data/content.ts';

export const EngineeringProcessSection: React.FC = () => {
  return (
    <section className="py-20 sm:py-24 bg-[#0A0A0A] text-white border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <div className="text-xs font-mono uppercase tracking-widest text-[#2DD4BF] mb-3">
            Structured Delivery Methodology
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4 text-balance">
            HOW WE WORK: FROM INITIAL ENQUIRY TO COMMISSIONED INFRASTRUCTURE.
          </h2>
          <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
            Every residential, hospitality, commercial, and institutional engagement follows five disciplined engineering stages—eliminating guesswork before equipment arrives on site.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
          {HOW_WE_WORK_STAGES.map((item) => (
            <div
              key={item.stage}
              className="p-6 bg-neutral-950 border border-neutral-800 flex flex-col justify-between"
            >
              <div>
                <div className="text-xs font-mono font-bold text-[#2DD4BF] mb-3">
                  STAGE {item.stage}
                </div>
                <h3 className="text-base font-bold text-white mb-2.5 leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-neutral-400 leading-relaxed">{item.description}</p>
              </div>
              <div className="mt-6 pt-3 border-t border-neutral-900 text-[10px] font-mono text-neutral-500 uppercase tracking-wider">
                Engineering Checkpoint
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

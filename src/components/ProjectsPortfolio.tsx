/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { getStoredPortfolioItems } from '../utils/storage.ts';
import { ProjectItem } from '../types.ts';
import { MapPin, Building, ArrowUpRight, CheckCircle2, Info } from 'lucide-react';
import { trackEvent } from '../utils/analytics.ts';

interface ProjectsPortfolioProps {
  onOpenConsultation: () => void;
  compactHomeMode?: boolean;
  onViewAllProjects?: () => void;
}

export const ProjectsPortfolio: React.FC<ProjectsPortfolioProps> = ({
  onOpenConsultation,
  compactHomeMode = false,
  onViewAllProjects,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProjectModal, setActiveProjectModal] = useState<ProjectItem | null>(null);
  const [items, setItems] = useState<ProjectItem[]>(() => getStoredPortfolioItems());

  useEffect(() => {
    setItems(getStoredPortfolioItems());
  }, []);

  const categories = [
    'All',
    'Solar & Energy Management',
    'Smart Homes & Automation',
    'Security & Surveillance',
    'Enterprise Networks',
    'Business Systems & Automation',
    'Electrical & Property Tech',
  ];

  const filtered =
    selectedCategory === 'All'
      ? items
      : items.filter((p) => p.category === selectedCategory);

  const displayedProjects = compactHomeMode ? filtered.slice(0, 3) : filtered;

  return (
    <section id="projects" className="py-16 sm:py-24 bg-neutral-100 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div className="max-w-3xl">
            <div className="text-xs font-mono uppercase tracking-widest text-[#0F766E] mb-3">
              Project Experience &amp; Reference Architectures
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-black tracking-tight mb-4">
              CAPABILITIES SHOWCASE &amp; PORTFOLIO FRAMEWORK.
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
              We publish only verifiable client engagements alongside reference engineering blueprints showing how challenges, system architectures, and commissioned deliverables come together cleanly across sectors.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0 self-start md:self-auto">
            {compactHomeMode && onViewAllProjects && (
              <button
                type="button"
                onClick={onViewAllProjects}
                className="px-5 py-3.5 text-xs font-bold tracking-wider text-black bg-white border border-neutral-300 hover:border-black transition-colors cursor-pointer"
              >
                VIEW ALL ARCHITECTURES
              </button>
            )}
            <button
              type="button"
              onClick={onOpenConsultation}
              className="px-6 py-3.5 text-xs font-bold tracking-wider text-white bg-black hover:bg-[#0F766E] transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>DISCUSS YOUR PROJECT</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Transparency Banner */}
        <div className="mb-8 p-4 bg-white border border-neutral-300 flex items-start gap-3 text-xs text-neutral-700">
          <Info className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
          <span>
            <strong className="text-black">Portfolio Integrity Notice:</strong> Cards marked <span className="font-mono text-[#0F766E]">Demonstration Architecture</span> are reference technical capabilities rather than claimed third-party contracts. Client deployments under active NDAs are kept private unless published with formal client consent through our administrator console.
          </span>
        </div>

        {/* Category Filter Tabs (only on full Projects view) */}
        {!compactHomeMode && (
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-white border border-neutral-200 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 text-xs font-semibold tracking-wide transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-black text-white'
                    : 'text-neutral-600 hover:text-black hover:bg-neutral-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedProjects.map((project) => (
            <article
              key={project.id}
              className="bg-white border border-neutral-200 flex flex-col justify-between group hover:border-black transition-colors"
            >
              <div>
                <div className="aspect-[4/3] bg-neutral-900 overflow-hidden relative border-b border-neutral-200">
                  <picture>
                    <source
                      type="image/webp"
                      media="(max-width: 640px)"
                      srcSet={project.image.replace('.jpg', '-mobile.webp')}
                    />
                    <source
                      type="image/webp"
                      srcSet={project.image.replace('.jpg', '.webp')}
                    />
                    <img
                      src={project.image}
                      alt={project.title}
                      width={640}
                      height={480}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                    />
                  </picture>
                </div>

                <div className="p-5 sm:p-6">
                  <div className="flex items-center justify-between text-[11px] font-mono mb-3">
                    <span className="text-[#0F766E] font-semibold uppercase">
                      {project.recordType}
                    </span>
                    <span className="text-neutral-500">{project.year}</span>
                  </div>

                  <h3 className="text-lg font-bold text-black mb-2 leading-snug">
                    {project.title}
                  </h3>

                  <div className="flex items-center gap-1.5 text-xs text-neutral-500 mb-1.5 font-mono">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{project.location}</span>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs text-neutral-500 mb-4">
                    <Building className="w-3.5 h-3.5 shrink-0" />
                    <span>{project.clientType}</span>
                  </div>

                  <div className="mb-3">
                    <div className="text-[11px] font-mono uppercase text-neutral-400 mb-1">
                      Typical Challenge
                    </div>
                    <p className="text-xs text-neutral-600 line-clamp-2 leading-relaxed">
                      {project.challenge}
                    </p>
                  </div>

                  <div>
                    <div className="text-[11px] font-mono uppercase text-neutral-400 mb-1">
                      Engineered Solution
                    </div>
                    <p className="text-xs text-neutral-800 line-clamp-2 leading-relaxed font-medium">
                      {project.solution}
                    </p>
                  </div>
                </div>
              </div>

              <div className="px-5 sm:px-6 py-3.5 bg-neutral-50 border-t border-neutral-200 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    trackEvent('project_view', {
                      project_id: project.id,
                      category: project.category,
                      record_type: project.recordType,
                    });
                    setActiveProjectModal(project);
                  }}
                  className="text-xs font-bold text-black hover:text-[#0F766E] flex items-center gap-1 cursor-pointer"
                >
                  <span>VIEW ARCHITECTURE SPEC</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
                <span className="text-[11px] font-mono text-neutral-400">
                  {project.category.split(' ')[0]}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Modal for Detailed Architecture / Portfolio Record */}
      {activeProjectModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
          <div className="bg-white max-w-3xl w-full max-h-[90dvh] overflow-y-auto border border-neutral-300 shadow-2xl p-5 sm:p-8">
            <div className="flex items-start justify-between border-b border-neutral-200 pb-4 mb-6">
              <div>
                <div className="text-xs font-mono text-[#0F766E] uppercase tracking-wider mb-1">
                  {activeProjectModal.recordType} · {activeProjectModal.category}
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-black">
                  {activeProjectModal.title}
                </h3>
                <div className="text-xs text-neutral-600 mt-1 font-mono">
                  {activeProjectModal.location} · {activeProjectModal.clientType}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveProjectModal(null)}
                className="p-2 text-neutral-500 hover:text-black font-bold text-sm cursor-pointer"
              >
                CLOSE
              </button>
            </div>

            <div className="aspect-[16/10] bg-neutral-900 mb-6 overflow-hidden">
              <img
                src={activeProjectModal.image}
                alt={activeProjectModal.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-5 text-sm text-neutral-700">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
                <div className="p-3 bg-neutral-50 border border-neutral-200">
                  <div className="text-[10px] uppercase text-neutral-500 mb-0.5">Category</div>
                  <div className="font-bold text-black">{activeProjectModal.category}</div>
                </div>
                <div className="p-3 bg-neutral-50 border border-neutral-200">
                  <div className="text-[10px] uppercase text-neutral-500 mb-0.5">Location</div>
                  <div className="font-bold text-black">{activeProjectModal.location}</div>
                </div>
                <div className="p-3 bg-neutral-50 border border-neutral-200">
                  <div className="text-[10px] uppercase text-neutral-500 mb-0.5">Client Industry</div>
                  <div className="font-bold text-black">{activeProjectModal.clientType}</div>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider font-bold text-black mb-2">
                  Challenge
                </h4>
                <p className="leading-relaxed bg-neutral-50 p-4 border border-neutral-200 text-xs sm:text-sm">
                  {activeProjectModal.challenge}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider font-bold text-black mb-2">
                  Solution
                </h4>
                <p className="leading-relaxed bg-neutral-50 p-4 border border-neutral-200 text-xs sm:text-sm">
                  {activeProjectModal.solution}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider font-bold text-black mb-2">
                  Implementation
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {activeProjectModal.specifications.map((spec, i) => (
                    <div
                      key={i}
                      className="text-xs font-mono bg-white p-2.5 border border-neutral-200 flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>
              </div>

              {activeProjectModal.equipmentUsed && activeProjectModal.equipmentUsed.length > 0 && (
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider font-bold text-black mb-2">
                    Equipment &amp; Systems Used
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {activeProjectModal.equipmentUsed.map((eq, i) => (
                      <div
                        key={i}
                        className="text-xs bg-neutral-50 p-2.5 border border-neutral-200 text-neutral-800 font-medium"
                      >
                        {eq}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider font-bold text-black mb-2">
                  Outcome
                </h4>
                <p className="text-xs text-neutral-800 bg-neutral-50 p-4 border border-neutral-200 leading-relaxed">
                  {activeProjectModal.outcome}
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => {
                  setActiveProjectModal(null);
                  onOpenConsultation();
                }}
                className="px-6 py-3 text-xs font-bold tracking-wider text-white bg-black hover:bg-[#0F766E] transition-colors cursor-pointer"
              >
                DISCUSS A SIMILAR PROJECT
              </button>
              <button
                type="button"
                onClick={() => setActiveProjectModal(null)}
                className="px-4 py-2 text-xs font-semibold text-neutral-600 hover:text-black cursor-pointer"
              >
                Back to Showcase
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

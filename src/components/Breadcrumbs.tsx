/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ChevronRight } from 'lucide-react';
import { PageView } from '../types.ts';
import { getPageUrl } from '../utils/navigation.ts';

export interface BreadcrumbItem {
  label: string;
  page?: PageView;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  onNavigate: (page: PageView) => void;
  dark?: boolean;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
  items,
  onNavigate,
  dark = false,
}) => {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="flex items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight
                  className={`w-3.5 h-3.5 ${dark ? 'text-neutral-600' : 'text-neutral-400'}`}
                  aria-hidden="true"
                />
              )}
              {item.page && !isLast ? (
                <a
                  href={getPageUrl(item.page)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.page!);
                  }}
                  className={`transition-colors ${
                    dark
                      ? 'text-neutral-400 hover:text-white'
                      : 'text-neutral-500 hover:text-black'
                  }`}
                >
                  {item.label}
                </a>
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={dark ? 'text-teal-400 font-semibold' : 'text-[#0F766E] font-semibold'}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

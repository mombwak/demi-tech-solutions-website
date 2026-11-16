/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { PageView } from '../types.ts';
import { Menu, X, ArrowUpRight, Phone, MessageSquare, ChevronRight, ChevronDown } from 'lucide-react';
import { COMPANY_INFO } from '../data/content.ts';
import { ENGINEERING_DIVISIONS } from '../data/divisions.ts';
import { getPageUrl } from '../utils/navigation.ts';
import { CompanyLogo } from './CompanyLogo.tsx';
import { trackEvent } from '../utils/analytics.ts';

interface HeaderProps {
  currentPage: PageView;
  onNavigate: (page: PageView) => void;
  onOpenConsultation: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  onOpenConsultation,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [divisionsMenuOpen, setDivisionsMenuOpen] = useState(false);
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const divisionsMenuRef = useRef<HTMLDivElement>(null);
  const moreMenuRef = useRef<HTMLDivElement>(null);

  const isDivisionActive = currentPage.startsWith('service-');

  const secondaryNavLinks: { label: string; page: PageView; desc: string }[] = [
    { label: 'REQUEST PROPOSAL', page: 'proposals', desc: 'Tenders, BOQs & multi-system architecture specs' },
    { label: 'INSIGHTS', page: 'insights', desc: 'Engineering advisories & planning guides' },
    { label: 'STRATEGIC PARTNERS', page: 'investors', desc: 'OEM manufacturers & alliance enquiries' },
    { label: 'TECHNICIAN NETWORK', page: 'technician-network', desc: 'Apply as a verified field contractor' },
    { label: 'CONTACT & ENQUIRY', page: 'contact', desc: 'Project enquiry & consultation scheduling' },
  ];

  const isSecondaryActive = secondaryNavLinks.some((l) => l.page === currentPage);

  const handleNavClick = (page: PageView) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    setDivisionsMenuOpen(false);
    setMoreMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (divisionsMenuOpen) setDivisionsMenuOpen(false);
        if (moreMenuOpen) setMoreMenuOpen(false);
        if (mobileMenuOpen) {
          setMobileMenuOpen(false);
          toggleButtonRef.current?.focus();
        }
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (
        mobileMenuOpen &&
        menuRef.current &&
        !menuRef.current.contains(e.target as Node) &&
        toggleButtonRef.current &&
        !toggleButtonRef.current.contains(e.target as Node)
      ) {
        setMobileMenuOpen(false);
      }
      if (
        divisionsMenuOpen &&
        divisionsMenuRef.current &&
        !divisionsMenuRef.current.contains(e.target as Node)
      ) {
        setDivisionsMenuOpen(false);
      }
      if (
        moreMenuOpen &&
        moreMenuRef.current &&
        !moreMenuRef.current.contains(e.target as Node)
      ) {
        setMoreMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [mobileMenuOpen, divisionsMenuOpen, moreMenuOpen]);

  return (
    <header role="banner" className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-neutral-200 w-full">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 sm:h-20 gap-3 md:gap-4">
          {/* Zone 1: Brand Identity */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            aria-label="Demi Tech Solutions Home"
            className="flex items-center gap-2.5 sm:gap-3 text-left hover:opacity-90 transition-opacity shrink-0 min-w-max"
          >
            <CompanyLogo priority={true} className="w-8 h-8 sm:w-9 sm:h-9" size={36} />
            <span className="text-sm sm:text-base xl:text-lg font-extrabold tracking-tight text-black leading-none whitespace-nowrap">
              DEMI TECH SOLUTIONS
            </span>
          </a>

          {/* Zone 2: Clean Desktop Navigation (Zero Overlap across >= 1024px) */}
          <nav
            role="navigation"
            aria-label="Desktop Navigation"
            className="hidden lg:flex items-center gap-4 xl:gap-6 text-xs font-semibold tracking-wider text-neutral-700"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('home');
              }}
              aria-current={currentPage === 'home' ? 'page' : undefined}
              className={`relative py-2 whitespace-nowrap transition-colors ${
                currentPage === 'home' ? 'text-black font-bold' : 'text-neutral-600 hover:text-black'
              }`}
            >
              HOME
              {currentPage === 'home' && <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#0F766E]" />}
            </a>

            {/* Engineering Divisions Dropdown */}
            <div ref={divisionsMenuRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setDivisionsMenuOpen(!divisionsMenuOpen);
                  setMoreMenuOpen(false);
                }}
                aria-expanded={divisionsMenuOpen}
                aria-haspopup="true"
                className={`relative flex items-center gap-1 py-2 whitespace-nowrap transition-colors cursor-pointer ${
                  isDivisionActive || divisionsMenuOpen ? 'text-black font-bold' : 'text-neutral-600 hover:text-black'
                }`}
              >
                <span>DIVISIONS</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-150 ${divisionsMenuOpen ? 'rotate-180' : ''}`} />
                {isDivisionActive && <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#0F766E]" />}
              </button>

              {divisionsMenuOpen && (
                <div className="absolute top-full left-0 mt-1 w-80 bg-white border border-neutral-300 shadow-2xl p-2 z-50">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-[#0F766E] font-bold px-3 py-1.5 border-b border-neutral-100">
                    Six Engineering Divisions
                  </div>
                  <div className="flex flex-col py-1">
                    {ENGINEERING_DIVISIONS.map((div) => {
                      const isActive = currentPage === div.page;
                      return (
                        <a
                          key={div.id}
                          href={getPageUrl(div.page)}
                          onClick={(e) => {
                            e.preventDefault();
                            handleNavClick(div.page);
                          }}
                          className={`px-3 py-2.5 text-left transition-colors ${
                            isActive
                              ? 'bg-[#F0FDFA] text-black font-bold'
                              : 'hover:bg-neutral-50 text-neutral-700 hover:text-black'
                          }`}
                        >
                          <div className="text-[10px] font-mono text-[#0F766E]">
                            DIVISION {div.number}
                          </div>
                          <div className="text-xs font-bold leading-snug">{div.title}</div>
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <a
              href={getPageUrl('solutions')}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('solutions');
              }}
              aria-current={currentPage === 'solutions' ? 'page' : undefined}
              className={`relative py-2 whitespace-nowrap transition-colors ${
                currentPage === 'solutions' ? 'text-black font-bold' : 'text-neutral-600 hover:text-black'
              }`}
            >
              SOLUTIONS
              {currentPage === 'solutions' && <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#0F766E]" />}
            </a>

            <a
              href={getPageUrl('projects')}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('projects');
              }}
              aria-current={currentPage === 'projects' ? 'page' : undefined}
              className={`relative py-2 whitespace-nowrap transition-colors ${
                currentPage === 'projects' ? 'text-black font-bold' : 'text-neutral-600 hover:text-black'
              }`}
            >
              PROJECTS
              {currentPage === 'projects' && <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#0F766E]" />}
            </a>

            <a
              href={getPageUrl('about')}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('about');
              }}
              aria-current={currentPage === 'about' ? 'page' : undefined}
              className={`relative py-2 whitespace-nowrap transition-colors ${
                currentPage === 'about' ? 'text-black font-bold' : 'text-neutral-600 hover:text-black'
              }`}
            >
              ABOUT
              {currentPage === 'about' && <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#0F766E]" />}
            </a>

            {/* More Dropdown */}
            <div ref={moreMenuRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setMoreMenuOpen(!moreMenuOpen);
                  setDivisionsMenuOpen(false);
                }}
                aria-expanded={moreMenuOpen}
                aria-haspopup="true"
                className={`relative flex items-center gap-1 py-2 whitespace-nowrap transition-colors cursor-pointer ${
                  isSecondaryActive || moreMenuOpen ? 'text-black font-bold' : 'text-neutral-600 hover:text-black'
                }`}
              >
                <span>MORE</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-150 ${moreMenuOpen ? 'rotate-180' : ''}`} />
                {isSecondaryActive && <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#0F766E]" />}
              </button>

              {moreMenuOpen && (
                <div className="absolute top-full right-0 mt-1 w-72 bg-white border border-neutral-300 shadow-2xl p-2 z-50">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 font-bold px-3 py-1.5 border-b border-neutral-100">
                    Company &amp; Engagement
                  </div>
                  <div className="flex flex-col py-1">
                    {secondaryNavLinks.map((item) => {
                      const isActive = currentPage === item.page;
                      return (
                        <a
                          key={item.page}
                          href={getPageUrl(item.page)}
                          onClick={(e) => {
                            e.preventDefault();
                            handleNavClick(item.page);
                          }}
                          className={`px-3 py-2 text-left transition-colors ${
                            isActive ? 'bg-neutral-100 text-black font-bold' : 'hover:bg-neutral-50 text-neutral-700 hover:text-black'
                          }`}
                        >
                          <div className="text-xs font-bold">{item.label}</div>
                          <div className="text-[10px] text-neutral-500 mt-0.5 leading-snug">{item.desc}</div>
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Zone 3: Direct Contact & Primary Consultation CTA */}
          <div className="hidden md:flex items-center gap-3 xl:gap-4 shrink-0">
            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="hidden xl:flex text-xs font-semibold text-neutral-700 hover:text-black items-center gap-1.5 transition-colors whitespace-nowrap px-2 py-1.5 hover:bg-neutral-50"
              aria-label={`Call Demi Tech Solutions at ${COMPANY_INFO.phone}`}
            >
              <Phone className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
              <span className="font-mono text-xs">{COMPANY_INFO.phone}</span>
            </a>

            <button
              type="button"
              onClick={() => {
                trackEvent('consultation_modal_open', { source: 'header' });
                onOpenConsultation();
              }}
              aria-label="Book an Engineering Consultation"
              className="px-4 xl:px-5 py-2.5 text-xs font-bold tracking-wider text-white bg-black hover:bg-[#0F766E] transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>BOOK CONSULTATION</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Zone 4: Mobile & Tablet Controls */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                trackEvent('consultation_modal_open', { source: 'mobile_header' });
                onOpenConsultation();
              }}
              aria-label="Book Consultation"
              className="md:hidden px-3 py-2 min-h-[36px] text-[11px] font-bold tracking-wide text-white bg-black hover:bg-[#0F766E] transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1"
            >
              <span>CONSULT</span>
              <ArrowUpRight className="w-3 h-3" />
            </button>

            <button
              ref={toggleButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center text-neutral-800 hover:text-black cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Full-Height Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 top-[72px] sm:top-[80px] z-50 lg:hidden bg-black/60 backdrop-blur-sm"
          aria-hidden={!mobileMenuOpen}
        >
          <div
            ref={menuRef}
            id="mobile-navigation-menu"
            role="region"
            aria-label="Mobile Navigation Menu"
            className="bg-white border-b border-neutral-300 w-full max-h-[calc(100vh-72px)] sm:max-h-[calc(100vh-80px)] overflow-y-auto px-5 pt-4 pb-10 shadow-2xl"
          >
            <div className="text-[10px] font-mono uppercase tracking-widest text-[#0F766E] font-bold mb-2 pb-1 border-b border-neutral-100">
              Engineering Divisions
            </div>

            <nav aria-label="Mobile Divisions Navigation" className="flex flex-col divide-y divide-neutral-100 mb-5">
              {ENGINEERING_DIVISIONS.map((div) => {
                const isActive = currentPage === div.page;
                return (
                  <a
                    key={div.id}
                    href={getPageUrl(div.page)}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(div.page);
                    }}
                    className={`py-3 px-2 min-h-[44px] flex items-center justify-between text-xs font-semibold ${
                      isActive ? 'text-[#0F766E] font-bold bg-[#F0FDFA]' : 'text-neutral-800 hover:text-black'
                    }`}
                  >
                    <span>
                      {div.number}. {div.title}
                    </span>
                    <ChevronRight className="w-4 h-4 text-neutral-400" />
                  </a>
                );
              })}
            </nav>

            <div className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 font-bold mb-2 pb-1 border-b border-neutral-100">
              Platform Navigation
            </div>

            <nav aria-label="Mobile Navigation Links" className="flex flex-col divide-y divide-neutral-100">
              {[
                { label: 'HOME', page: 'home' as PageView },
                { label: 'INTEGRATED SOLUTIONS', page: 'solutions' as PageView },
                { label: 'PROJECT EXPERIENCE', page: 'projects' as PageView },
                { label: 'REQUEST PROPOSAL', page: 'proposals' as PageView },
                { label: 'ABOUT DEMI TECH', page: 'about' as PageView },
                { label: 'ENGINEERING INSIGHTS', page: 'insights' as PageView },
                { label: 'STRATEGIC PARTNERS', page: 'investors' as PageView },
                { label: 'TECHNICIAN NETWORK', page: 'technician-network' as PageView },
                { label: 'CONTACT & ENQUIRY', page: 'contact' as PageView },
              ].map((link) => {
                const isActive = currentPage === link.page;
                return (
                  <a
                    key={link.page}
                    href={getPageUrl(link.page)}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.page);
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`py-3 px-2 min-h-[44px] flex items-center justify-between text-xs font-semibold tracking-wide ${
                      isActive ? 'text-[#0F766E] font-bold bg-[#F0FDFA]' : 'text-neutral-800 hover:text-black'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronRight className="w-4 h-4 text-neutral-400" />
                  </a>
                );
              })}
            </nav>

            <div className="pt-6 mt-4 border-t border-neutral-200 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenConsultation();
                }}
                className="w-full py-4 min-h-[48px] text-center text-xs font-bold tracking-wider text-white bg-black hover:bg-[#0F766E] transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>BOOK AN ENGINEERING CONSULTATION</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
                <a
                  href={`tel:${COMPANY_INFO.phoneRaw}`}
                  className="py-3 px-3 min-h-[44px] bg-neutral-100 text-neutral-900 border border-neutral-200 flex items-center justify-center gap-2"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Desk</span>
                </a>
                <a
                  href={COMPANY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-3 min-h-[44px] bg-neutral-100 text-neutral-900 border border-neutral-200 flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { PageView } from '../types.ts';
import {
  Menu,
  X,
  ArrowUpRight,
  Phone,
  MessageSquare,
  ChevronRight,
  ChevronDown,
  PackageSearch,
} from 'lucide-react';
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

  const isServicesActive =
    (currentPage.startsWith('service-') && currentPage !== 'service-sourcing') ||
    currentPage === 'solutions' ||
    currentPage === 'solution-rescue' ||
    currentPage === 'solution-new-deploy' ||
    currentPage === 'global-remote' ||
    currentPage === 'maintenance' ||
    currentPage === 'cctv-prices' ||
    currentPage === 'calculators' ||
    currentPage === 'support' ||
    currentPage === 'contractors';

  const secondaryNavLinks: { label: string; page: PageView; desc: string }[] = [
    { label: 'TECHNICAL SUPPORT PORTAL', page: 'support', desc: 'Log a support ticket or track DTS-TKT status' },
    { label: 'REMOTE IT SUPPORT', page: 'service-remote-it', desc: 'Windows, Wi-Fi, Outlook, POS, ERPNext & SQL help' },
    { label: 'CONTRACTORS & DEVELOPERS', page: 'contractors', desc: 'BOQs, specifications, subcontracting & first-fix' },
    { label: 'INVESTORS & PARTNERSHIPS', page: 'partnerships', desc: 'Capability statement & strategic alliance desk' },
    { label: 'MAINTENANCE & SLA CONTRACTS', page: 'maintenance', desc: 'Monthly preventative monitoring & continuity' },
    { label: 'KNOWLEDGE CENTRE & GUIDES', page: 'insights', desc: '14 self-service guides & implementation kits' },
    { label: 'ABOUT DEMI TECH', page: 'about', desc: 'Our methodology & operational standards' },
    { label: 'CONTACT & ENQUIRY', page: 'contact', desc: 'Project enquiry & consultation scheduling' },
    { label: 'REQUEST PROPOSAL', page: 'proposals', desc: 'Tenders, BOQs & multi-system architecture specs' },
    { label: 'STRATEGIC PARTNERS', page: 'investors', desc: 'OEM manufacturers & alliance enquiries' },
    { label: 'TECHNICIAN NETWORK', page: 'technician-network', desc: 'Apply as a verified field contractor' },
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
    const locked = mobileMenuOpen ? 'hidden' : '';
    document.body.style.overflow = locked;
    document.documentElement.style.overflow = locked;
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Three-Zone Top Bar Contract */}
        <div className="flex items-center justify-between h-16 sm:h-[76px] lg:h-20 gap-2 sm:gap-4 lg:gap-8">
          {/* Zone 1: Clean Wordmark Lockup */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            aria-label="Demi Tech Solutions Home"
            className="flex items-center gap-2 sm:gap-2.5 text-left hover:opacity-90 transition-opacity shrink-0 whitespace-nowrap"
          >
            <CompanyLogo
              priority={true}
              className="w-8 h-8 min-[375px]:w-9 min-[375px]:h-9 sm:w-10 sm:h-10"
              size={40}
            />
            <span className="text-[13px] min-[375px]:text-sm sm:text-base font-extrabold tracking-tight text-black leading-none whitespace-nowrap">
              DEMI TECH SOLUTIONS
            </span>
          </a>

          {/* Zone 2: Concise Single-Line Navigation Links */}
          <nav
            role="navigation"
            aria-label="Desktop Navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-7 text-xs font-semibold tracking-wider text-neutral-700"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('home');
              }}
              aria-current={currentPage === 'home' ? 'page' : undefined}
              className={`relative py-2 whitespace-nowrap shrink-0 transition-colors ${
                currentPage === 'home' ? 'text-black font-bold' : 'text-neutral-600 hover:text-black'
              }`}
            >
              HOME
              {currentPage === 'home' && <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#0F766E]" />}
            </a>

            {/* Engineering Divisions & Integrated Solutions Dropdown */}
            <div ref={divisionsMenuRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setDivisionsMenuOpen(!divisionsMenuOpen);
                  setMoreMenuOpen(false);
                }}
                aria-expanded={divisionsMenuOpen}
                aria-haspopup="true"
                className={`relative flex items-center gap-1 py-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isServicesActive || divisionsMenuOpen ? 'text-black font-bold' : 'text-neutral-600 hover:text-black'
                }`}
              >
                <span>SOLUTIONS</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-150 ${divisionsMenuOpen ? 'rotate-180' : ''}`} />
                {isServicesActive && <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#0F766E]" />}
              </button>

              {divisionsMenuOpen && (
                <div className="absolute top-full left-0 mt-1 w-[350px] bg-white border border-neutral-300 shadow-2xl p-2 z-50 max-h-[82vh] overflow-y-auto">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-[#0F766E] font-bold px-3 py-1.5 border-b border-neutral-100">
                    Choose Your Track
                  </div>
                  <div className="flex flex-col py-1 mb-1 border-b border-neutral-200">
                    <a
                      href={getPageUrl('solution-rescue')}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick('solution-rescue');
                      }}
                      className="px-3 py-2 text-left hover:bg-[#F0FDFA] text-black transition-colors"
                    >
                      <div className="text-[10px] font-mono text-[#0F766E]">TRACK 01 · EXISTING TECH</div>
                      <div className="text-xs font-bold leading-snug">Rescue &amp; Optimize Failing Systems</div>
                    </a>
                    <a
                      href={getPageUrl('solution-new-deploy')}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick('solution-new-deploy');
                      }}
                      className="px-3 py-2 text-left hover:bg-[#F0FDFA] text-black transition-colors"
                    >
                      <div className="text-[10px] font-mono text-[#0F766E]">TRACK 02 · NEW BUILDS</div>
                      <div className="text-xs font-bold leading-snug">Deploy &amp; Standardize New Builds</div>
                    </a>
                    <a
                      href={getPageUrl('global-remote')}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick('global-remote');
                      }}
                      className="px-3 py-2 text-left hover:bg-sky-50 text-black transition-colors"
                    >
                      <div className="text-[10px] font-mono text-sky-700">REMOTE (GLOBAL)</div>
                      <div className="text-xs font-bold leading-snug">ERPNext, Dolibarr, SQL &amp; Metabase BI</div>
                    </a>
                    <a
                      href={getPageUrl('cctv-prices')}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick('cctv-prices');
                      }}
                      className="px-3 py-2 text-left hover:bg-[#F0FDFA] text-black transition-colors border-t border-neutral-100 mt-1 pt-2.5"
                    >
                      <div className="text-[10px] font-mono text-[#0F766E]">PRICING GUIDE · KENYA</div>
                      <div className="text-xs font-bold leading-snug">Hikvision CCTV Prices &amp; 25% Calculator</div>
                    </a>
                    <a
                      href={getPageUrl('calculators')}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick('calculators');
                      }}
                      className="px-3 py-2 text-left hover:bg-[#F0FDFA] text-black transition-colors"
                    >
                      <div className="text-[10px] font-mono text-[#0F766E]">INTERACTIVE TOOLS · FREE</div>
                      <div className="text-xs font-bold leading-snug">Quotation Calculators (CCTV, Solar, Wi-Fi, POS)</div>
                    </a>
                    <a
                      href={getPageUrl('service-remote-it')}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick('service-remote-it');
                      }}
                      className="px-3 py-2 text-left hover:bg-[#F0FDFA] text-black transition-colors"
                    >
                      <div className="text-[10px] font-mono text-[#0F766E]">DIVISION 10 · KENYA</div>
                      <div className="text-xs font-bold leading-snug">Remote IT Support &amp; Troubleshooting</div>
                    </a>
                    <a
                      href={getPageUrl('contractors')}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick('contractors');
                      }}
                      className="px-3 py-2 text-left hover:bg-[#F0FDFA] text-black transition-colors"
                    >
                      <div className="text-[10px] font-mono text-[#0F766E]">B2B &amp; TENDERS</div>
                      <div className="text-xs font-bold leading-snug">Contractors &amp; Property Developers</div>
                    </a>
                  </div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-[#0F766E] font-bold px-3 py-1.5 border-b border-neutral-100">
                    Engineering, Software &amp; Data Divisions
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
                          className={`px-3 py-2 text-left transition-colors ${
                            isActive
                              ? 'bg-[#F0FDFA] text-black font-bold'
                              : 'hover:bg-neutral-50 text-neutral-700 hover:text-black'
                          }`}
                        >
                          <div className="text-[10px] font-mono text-[#0F766E]">
                            {div.number}. {div.shortTitle.toUpperCase()}
                          </div>
                          <div className="text-xs font-bold leading-snug">{div.title}</div>
                        </a>
                      );
                    })}
                  </div>
                  <div className="pt-1.5 mt-1 border-t border-neutral-200 space-y-1">
                    <a
                      href={getPageUrl('solutions')}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick('solutions');
                      }}
                      className="px-3 py-2 text-xs font-bold text-[#0F766E] hover:bg-[#F0FDFA] flex items-center justify-between"
                    >
                      <span>Integrated Multi-System Packages</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={getPageUrl('maintenance')}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick('maintenance');
                      }}
                      className="px-3 py-2 text-xs font-bold text-black hover:bg-neutral-50 flex items-center justify-between"
                    >
                      <span>Maintenance &amp; Monitoring Contracts</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#0F766E]" />
                    </a>
                  </div>
                </div>
              )}
            </div>

            <a
              href={getPageUrl('service-sourcing')}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('service-sourcing');
              }}
              aria-current={currentPage === 'service-sourcing' ? 'page' : undefined}
              className={`relative py-2 whitespace-nowrap shrink-0 transition-colors ${
                currentPage === 'service-sourcing' ? 'text-black font-bold' : 'text-neutral-600 hover:text-black'
              }`}
            >
              SOURCING
              {currentPage === 'service-sourcing' && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#0F766E]" />
              )}
            </a>

            <a
              href={getPageUrl('projects')}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('projects');
              }}
              aria-current={currentPage === 'projects' ? 'page' : undefined}
              className={`relative py-2 whitespace-nowrap shrink-0 transition-colors ${
                currentPage === 'projects' ? 'text-black font-bold' : 'text-neutral-600 hover:text-black'
              }`}
            >
              PROJECTS
              {currentPage === 'projects' && <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#0F766E]" />}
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
                className={`relative flex items-center gap-1 py-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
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
                    Knowledge &amp; Engagement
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

          {/* Zone 3: Single Primary Action */}
          <div className="hidden lg:flex items-center shrink-0">
            <button
              type="button"
              onClick={() => {
                trackEvent('consultation_modal_open', { source: 'header' });
                onOpenConsultation();
              }}
              aria-label="Book a Redeemable Site Survey"
              className="px-5 py-2.5 text-xs font-bold tracking-wider text-white bg-black hover:bg-[#0F766E] transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>BOOK SITE SURVEY</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile & Tablet Compact Controls */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                trackEvent('consultation_modal_open', { source: 'mobile_header' });
                onOpenConsultation();
              }}
              aria-label="Book Site Survey"
              className="hidden min-[400px]:inline-flex items-center gap-1 px-3 py-2 min-h-[40px] text-[11px] font-bold tracking-wide text-white bg-black hover:bg-[#0F766E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>SURVEY</span>
              <ArrowUpRight className="w-3 h-3" />
            </button>

            <button
              ref={toggleButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`w-11 h-11 flex items-center justify-center border transition-colors cursor-pointer shrink-0 ${
                mobileMenuOpen
                  ? 'bg-black text-white border-black'
                  : 'bg-neutral-50 text-black border-neutral-300 hover:bg-neutral-100'
              }`}
              aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Smooth Mobile & Tablet Navigation Drawer */}
      <div
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden={!mobileMenuOpen}
        className={`fixed inset-0 top-16 sm:top-[76px] z-50 lg:hidden bg-black/60 backdrop-blur-sm transition-opacity duration-200 ease-out ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          ref={menuRef}
          id="mobile-navigation-menu"
          role="region"
          aria-label="Mobile Navigation Menu"
          onClick={(e) => e.stopPropagation()}
          className={`bg-white border-b border-neutral-300 w-full max-h-[calc(100dvh-4rem)] sm:max-h-[calc(100dvh-76px)] overflow-y-auto overscroll-contain px-4 sm:px-6 pt-4 pb-20 shadow-2xl transition-transform duration-200 ease-out ${
            mobileMenuOpen ? 'translate-y-0' : '-translate-y-3'
          }`}
        >
          {/* Prominent Mobile Dual Conversion CTAs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-5">
            <button
              type="button"
              tabIndex={mobileMenuOpen ? 0 : -1}
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="w-full py-3.5 px-4 min-h-[46px] text-center text-xs font-bold tracking-wider text-white bg-black hover:bg-[#0F766E] transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>BOOK REDEEMABLE SITE SURVEY</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </button>
            <button
              type="button"
              tabIndex={mobileMenuOpen ? 0 : -1}
              onClick={() => handleNavClick('service-sourcing')}
              className="w-full py-3.5 px-4 min-h-[46px] text-center text-xs font-bold tracking-wider text-white bg-[#0F766E] hover:bg-[#115E59] transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <PackageSearch className="w-4 h-4 shrink-0" />
              <span>SOURCE EQUIPMENT FOR ME</span>
            </button>
          </div>

          <div className="text-[10px] font-mono uppercase tracking-widest text-[#0F766E] font-bold mb-2 pb-1 border-b border-neutral-100">
            Engineering, Software &amp; Data (01 – 09)
          </div>

          <nav aria-label="Mobile Divisions Navigation" className="flex flex-col divide-y divide-neutral-100 mb-5">
            {ENGINEERING_DIVISIONS.map((div) => {
              const isActive = currentPage === div.page;
              return (
                <a
                  key={div.id}
                  href={getPageUrl(div.page)}
                  tabIndex={mobileMenuOpen ? 0 : -1}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(div.page);
                  }}
                  className={`py-3 px-2 min-h-[44px] flex items-center justify-between gap-2 text-xs font-semibold ${
                    isActive ? 'text-[#0F766E] font-bold bg-[#F0FDFA]' : 'text-neutral-800 hover:text-black'
                  }`}
                >
                  <span className="leading-snug">
                    {div.number}. {div.title}
                  </span>
                  <ChevronRight className="w-4 h-4 text-neutral-400 shrink-0" />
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
              { label: 'CCTV INSTALLATION PRICES (KENYA)', page: 'cctv-prices' as PageView },
              { label: 'QUOTATION CALCULATORS (CCTV, SOLAR, WI-FI, POS)', page: 'calculators' as PageView },
              { label: 'REMOTE IT SUPPORT', page: 'service-remote-it' as PageView },
              { label: 'TECHNICAL SUPPORT PORTAL', page: 'support' as PageView },
              { label: 'CONTRACTORS & DEVELOPERS', page: 'contractors' as PageView },
              { label: 'INVESTORS & PARTNERSHIPS', page: 'partnerships' as PageView },
              { label: 'MAINTENANCE & MONITORING', page: 'maintenance' as PageView },
              { label: 'PROJECTS', page: 'projects' as PageView },
              { label: 'KNOWLEDGE CENTRE & GUIDES', page: 'insights' as PageView },
              { label: 'ABOUT DEMI TECH', page: 'about' as PageView },
              { label: 'REQUEST PROPOSAL', page: 'proposals' as PageView },
              { label: 'STRATEGIC PARTNERS', page: 'investors' as PageView },
              { label: 'TECHNICIAN NETWORK', page: 'technician-network' as PageView },
              { label: 'CONTACT & ENQUIRY', page: 'contact' as PageView },
            ].map((link) => {
              const isActive = currentPage === link.page;
              return (
                <a
                  key={link.page}
                  href={getPageUrl(link.page)}
                  tabIndex={mobileMenuOpen ? 0 : -1}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.page);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-3 px-2 min-h-[44px] flex items-center justify-between gap-2 text-xs font-semibold tracking-wide ${
                    isActive ? 'text-[#0F766E] font-bold bg-[#F0FDFA]' : 'text-neutral-800 hover:text-black'
                  }`}
                >
                  <span>{link.label}</span>
                  <ChevronRight className="w-4 h-4 text-neutral-400 shrink-0" />
                </a>
              );
            })}
          </nav>

          <div className="pt-5 mt-4 border-t border-neutral-200 grid grid-cols-2 gap-2.5 text-xs font-semibold">
            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              tabIndex={mobileMenuOpen ? 0 : -1}
              onClick={() => trackEvent('phone_click', { context: 'mobile_drawer' })}
              className="py-3 px-3 min-h-[44px] bg-neutral-100 text-neutral-900 border border-neutral-200 flex items-center justify-center gap-2"
            >
              <Phone className="w-3.5 h-3.5 shrink-0" />
              <span>Call Desk</span>
            </a>
            <a
              href={COMPANY_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={mobileMenuOpen ? 0 : -1}
              onClick={() => trackEvent('whatsapp_click', { context: 'mobile_drawer' })}
              className="py-3 px-3 min-h-[44px] bg-neutral-100 text-neutral-900 border border-neutral-200 flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-3.5 h-3.5 shrink-0" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

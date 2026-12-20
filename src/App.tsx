/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, lazy, Suspense } from 'react';
import { DigitalFieldGuide, PageView } from './types.ts';
import { ENGINEERING_DIVISIONS } from './data/divisions.ts';
import { getPageFromLocation, updateBrowserUrl } from './utils/navigation.ts';
import { initAnalytics, trackEvent } from './utils/analytics.ts';
import { Header } from './components/Header.tsx';
import { Hero } from './components/Hero.tsx';
import {
  HomeKenyanConditionsStrip,
  HomeDivisionsSection,
  HomeProblemMatcherSection,
  HomeFieldGuidesSection,
  HomeSolutionsPreviewSection,
  HomeFinalCtaSection,
} from './components/HomeSections.tsx';
import { WhyUs } from './components/WhyUs.tsx';
import { LeadershipMissionSection } from './components/LeadershipMissionSection.tsx';
import { ProjectsPortfolio } from './components/ProjectsPortfolio.tsx';
import { EngineeringProcessSection } from './components/EngineeringProcessSection.tsx';
import { MaintenanceSection } from './components/MaintenanceSection.tsx';
import { ProjectEnquiryForm } from './components/ProjectEnquiryForm.tsx';
import { ServicePageLayout } from './components/ServicePageLayout.tsx';
import { TechnologySourcingPage } from './components/TechnologySourcingPage.tsx';
import { IntegratedSolutionsPage } from './components/IntegratedSolutionsPage.tsx';
import { CompanyIntro } from './components/CompanyIntro.tsx';
import { ConsultationSection } from './components/ConsultationSection.tsx';
import { TechnicianNetworkSection } from './components/TechnicianNetworkSection.tsx';
import { AboutSection } from './components/AboutSection.tsx';
import { InsightsSection, FieldGuideCheckoutModal } from './components/InsightsSection.tsx';
import { ContactSection } from './components/ContactSection.tsx';
import { InvestorsSection } from './components/InvestorsSection.tsx';
import { ProposalRequestSection } from './components/ProposalRequestSection.tsx';
import { Footer } from './components/Footer.tsx';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton.tsx';

// Code-split modals for fast initial load
const ConsultationModal = lazy(() =>
  import('./components/ConsultationModal.tsx').then((m) => ({ default: m.ConsultationModal }))
);
const TechnicianApplicationModal = lazy(() =>
  import('./components/TechnicianApplicationModal.tsx').then((m) => ({ default: m.TechnicianApplicationModal }))
);
const AdminPortalModal = lazy(() =>
  import('./components/AdminPortalModal.tsx').then((m) => ({ default: m.AdminPortalModal }))
);

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageView>(() => getPageFromLocation());
  const [consultationModalOpen, setConsultationModalOpen] = useState(false);
  const [defaultConsultationDivision, setDefaultConsultationDivision] = useState<string | undefined>(
    undefined
  );
  const [technicianModalOpen, setTechnicianModalOpen] = useState(false);
  const [adminModalOpen, setAdminModalOpen] = useState(() => getPageFromLocation() === 'admin');
  const [preselectedHomeServices, setPreselectedHomeServices] = useState<string[]>([]);
  const [preselectedSourcingCategory, setPreselectedSourcingCategory] = useState<string | undefined>(
    undefined
  );
  const [selectedFieldGuide, setSelectedFieldGuide] = useState<DigitalFieldGuide | null>(null);

  const openConsultation = (defaultDivision?: string) => {
    setDefaultConsultationDivision(defaultDivision);
    setConsultationModalOpen(true);
  };

  // Initialize analytics safely & sync initial URL metadata/canonical tags
  useEffect(() => {
    initAnalytics();
    updateBrowserUrl(currentPage);
    trackEvent('page_view', {
      page_path: window.location.pathname,
      page_id: currentPage,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync browser back/forward navigation & deep links
  useEffect(() => {
    const syncRoute = () => {
      const resolvedPage = getPageFromLocation();
      setCurrentPage(resolvedPage);
      updateBrowserUrl(resolvedPage);
      trackEvent('page_view', {
        page_path: window.location.pathname,
        page_id: resolvedPage,
      });

      if (resolvedPage === 'admin') {
        setAdminModalOpen(true);
      }
      if (
        window.location.search.includes('consultation=open') ||
        window.location.hash === '#consultation'
      ) {
        setConsultationModalOpen(true);
      }
    };

    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  const handleNavigate = (page: PageView, sourcingCategory?: string) => {
    setPreselectedSourcingCategory(sourcingCategory);
    setCurrentPage(page);
    updateBrowserUrl(page);
    trackEvent('page_view', {
      page_path: window.location.pathname,
      page_id: page,
    });
    if (page === 'admin') {
      setAdminModalOpen(true);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToHomeEnquiry = (serviceName?: string) => {
    if (serviceName) {
      setPreselectedHomeServices([serviceName]);
    }
    if (currentPage !== 'home') {
      handleNavigate('contact');
      return;
    }
    const el = document.getElementById('home-project-enquiry');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToMaintenance = () => {
    if (currentPage !== 'home') {
      handleNavigate('maintenance');
      return;
    }
    const el = document.getElementById('maintenance-contracts');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      handleNavigate('maintenance');
    }
  };

  const activeDivision =
    currentPage !== 'service-sourcing'
      ? ENGINEERING_DIVISIONS.find((d) => d.page === currentPage)
      : undefined;

  return (
    <div className="min-h-screen bg-white text-neutral-900 flex flex-col font-sans antialiased selection:bg-[#0F766E] selection:text-white">
      {/* Skip Link for Keyboard & Screen Reader Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2.5 focus:bg-black focus:text-white focus:text-xs focus:font-bold focus:shadow-xl focus:outline-none"
      >
        Skip to main content
      </a>

      {/* Header */}
      <Header
        currentPage={currentPage}
        onNavigate={(p) => handleNavigate(p)}
        onOpenConsultation={() => openConsultation()}
      />

      {/* Main Content */}
      <main id="main-content" role="main" tabIndex={-1} className="flex-1 focus:outline-none">
        {(currentPage === 'home' || currentPage === 'admin') && (
          <>
            <Hero
              onOpenConsultation={(div) => openConsultation(div)}
              onSourceEquipment={() => handleNavigate('service-sourcing')}
              onStartEnquiry={() => scrollToHomeEnquiry()}
              onJumpToMaintenance={scrollToMaintenance}
              onExploreSolutions={() => {
                const el = document.getElementById('divisions');
                if (el) {
                  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                } else {
                  handleNavigate('solutions');
                }
              }}
            />
            <HomeKenyanConditionsStrip />
            <HomeDivisionsSection
              onNavigate={(p) => handleNavigate(p)}
              onEnquireDivision={(serviceName) => scrollToHomeEnquiry(serviceName)}
              onOpenConsultation={(div) => openConsultation(div)}
            />
            <ConsultationSection onOpenConsultation={(div) => openConsultation(div)} />
            <HomeProblemMatcherSection
              onSelectNeed={(targetPage, category) => handleNavigate(targetPage, category)}
            />
            <MaintenanceSection
              onStartProject={(svc) => scrollToHomeEnquiry(svc)}
              onOpenConsultation={(div) => openConsultation(div)}
              onNavigate={(p) => handleNavigate(p)}
            />
            <HomeFieldGuidesSection
              onNavigateInsights={() => handleNavigate('insights')}
              onOrderGuide={(guide) => setSelectedFieldGuide(guide)}
            />
            <HomeSolutionsPreviewSection onNavigate={(p) => handleNavigate(p)} />
            <WhyUs />
            <LeadershipMissionSection
              compactHomeMode={true}
              onLearnMore={() => handleNavigate('about')}
              onOpenConsultation={() => openConsultation()}
            />
            <ProjectsPortfolio
              compactHomeMode={true}
              onOpenConsultation={() => openConsultation()}
              onViewAllProjects={() => handleNavigate('projects')}
            />
            <EngineeringProcessSection />
            <HomeFinalCtaSection
              onStartProject={() => scrollToHomeEnquiry()}
              onSourceEquipment={() => handleNavigate('service-sourcing')}
              onOpenPaidConsultation={() => openConsultation()}
            />
            <section id="home-project-enquiry" className="py-16 sm:py-24 bg-neutral-100 border-b border-neutral-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <ProjectEnquiryForm
                  id="homepage-enquiry"
                  initialServices={preselectedHomeServices}
                  sourcePage="homepage"
                  heading="Request a Package Quote or Project Assessment"
                  subheading="Share your facility location, selected divisions, and project stage. General package quotes are free of charge, or lock in a 100% redeemable site survey anytime."
                  onOpenPaidConsultation={() => openConsultation()}
                />
              </div>
            </section>
          </>
        )}

        {/* Dedicated Maintenance & Monitoring Contracts Page (/maintenance/) */}
        {currentPage === 'maintenance' && (
          <MaintenanceSection
            standalonePage={true}
            onNavigate={(p) => handleNavigate(p)}
            onStartProject={(svc) => scrollToHomeEnquiry(svc)}
            onOpenConsultation={(div) => openConsultation(div)}
          />
        )}

        {/* Dedicated Technology Sourcing & Procurement Page (/services/technology-sourcing/) */}
        {currentPage === 'service-sourcing' && (
          <TechnologySourcingPage
            onNavigate={(p) => handleNavigate(p)}
            onOpenConsultation={() => openConsultation('Technology Sourcing & Procurement')}
            initialCategory={preselectedSourcingCategory}
          />
        )}

        {/* Dedicated Engineering Division Landing Pages */}
        {activeDivision && (
          <ServicePageLayout
            division={activeDivision}
            onNavigate={(p) => handleNavigate(p)}
            onOpenConsultation={(div) => openConsultation(div)}
          />
        )}

        {/* Integrated Technology Solutions Hub (/solutions/) */}
        {currentPage === 'solutions' && (
          <IntegratedSolutionsPage
            onNavigate={(p) => handleNavigate(p)}
            onOpenConsultation={() => openConsultation('Integrated Multi-System Solution')}
          />
        )}

        {currentPage === 'about' && (
          <>
            <AboutSection onOpenConsultation={() => openConsultation()} />
            <LeadershipMissionSection
              onOpenConsultation={() => openConsultation()}
            />
            <CompanyIntro
              onLearnMore={() => handleNavigate('solutions')}
              onOpenConsultation={() => openConsultation()}
            />
            <WhyUs />
            <EngineeringProcessSection />
            <ContactSection onOpenConsultation={() => openConsultation()} />
          </>
        )}

        {currentPage === 'projects' && (
          <>
            <ProjectsPortfolio onOpenConsultation={() => openConsultation()} />
            <EngineeringProcessSection />
            <ContactSection onOpenConsultation={() => openConsultation()} />
          </>
        )}

        {currentPage === 'insights' && (
          <>
            <InsightsSection
              onOpenConsultation={(div) => openConsultation(div)}
              onOrderGuide={(guide) => setSelectedFieldGuide(guide)}
            />
            <ContactSection onOpenConsultation={() => openConsultation()} />
          </>
        )}

        {currentPage === 'technician-network' && (
          <>
            <TechnicianNetworkSection onOpenApplication={() => setTechnicianModalOpen(true)} />
            <ContactSection onOpenConsultation={() => openConsultation()} />
          </>
        )}

        {currentPage === 'investors' && (
          <>
            <InvestorsSection onOpenConsultation={() => openConsultation()} />
            <ContactSection onOpenConsultation={() => openConsultation()} />
          </>
        )}

        {currentPage === 'proposals' && (
          <>
            <ProposalRequestSection onOpenConsultation={() => openConsultation()} />
            <ConsultationSection onOpenConsultation={(div) => openConsultation(div)} />
          </>
        )}

        {currentPage === 'contact' && (
          <>
            <ContactSection onOpenConsultation={() => openConsultation()} />
            <ConsultationSection onOpenConsultation={(div) => openConsultation(div)} />
          </>
        )}
      </main>

      {/* Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenConsultation={() => openConsultation()}
        onOpenAdminPortal={() => setAdminModalOpen(true)}
      />

      {/* Paid Field Guide Checkout Modal (accessible 24/7 from Homepage & Knowledge Centre) */}
      <FieldGuideCheckoutModal
        guide={selectedFieldGuide}
        onClose={() => setSelectedFieldGuide(null)}
      />

      {/* Lazy-Loaded Modals */}
      <Suspense fallback={null}>
        {consultationModalOpen && (
          <ConsultationModal
            isOpen={consultationModalOpen}
            onClose={() => setConsultationModalOpen(false)}
            defaultDivision={defaultConsultationDivision}
          />
        )}
        {technicianModalOpen && (
          <TechnicianApplicationModal
            isOpen={technicianModalOpen}
            onClose={() => setTechnicianModalOpen(false)}
          />
        )}
        {adminModalOpen && (
          <AdminPortalModal
            isOpen={adminModalOpen}
            onClose={() => setAdminModalOpen(false)}
          />
        )}
      </Suspense>

      {/* Floating WhatsApp Direct Access */}
      <WhatsAppFloatingButton />
    </div>
  );
}

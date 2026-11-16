/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, lazy, Suspense } from 'react';
import { PageView } from './types.ts';
import { ENGINEERING_DIVISIONS } from './data/divisions.ts';
import { getPageFromLocation, updateBrowserUrl } from './utils/navigation.ts';
import { initAnalytics, trackEvent } from './utils/analytics.ts';
import { Header } from './components/Header.tsx';
import { Hero } from './components/Hero.tsx';
import {
  HomeDivisionsSection,
  HomeProblemMatcherSection,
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
import { InsightsSection } from './components/InsightsSection.tsx';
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
  const [technicianModalOpen, setTechnicianModalOpen] = useState(false);
  const [adminModalOpen, setAdminModalOpen] = useState(() => getPageFromLocation() === 'admin');
  const [preselectedHomeServices, setPreselectedHomeServices] = useState<string[]>([]);
  const [preselectedSourcingCategory, setPreselectedSourcingCategory] = useState<string | undefined>(
    undefined
  );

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
        onOpenConsultation={() => setConsultationModalOpen(true)}
      />

      {/* Main Content */}
      <main id="main-content" role="main" tabIndex={-1} className="flex-1 focus:outline-none">
        {(currentPage === 'home' || currentPage === 'admin') && (
          <>
            <Hero
              onOpenConsultation={() => setConsultationModalOpen(true)}
              onSourceEquipment={() => handleNavigate('service-sourcing')}
              onStartEnquiry={() => scrollToHomeEnquiry()}
            />
            <HomeDivisionsSection
              onNavigate={(p) => handleNavigate(p)}
              onEnquireDivision={(serviceName) => scrollToHomeEnquiry(serviceName)}
            />
            <HomeProblemMatcherSection
              onSelectNeed={(targetPage, category) => handleNavigate(targetPage, category)}
            />
            <HomeSolutionsPreviewSection onNavigate={(p) => handleNavigate(p)} />
            <WhyUs />
            <LeadershipMissionSection
              compactHomeMode={true}
              onLearnMore={() => handleNavigate('about')}
              onOpenConsultation={() => setConsultationModalOpen(true)}
            />
            <ProjectsPortfolio
              compactHomeMode={true}
              onOpenConsultation={() => setConsultationModalOpen(true)}
              onViewAllProjects={() => handleNavigate('projects')}
            />
            <EngineeringProcessSection />
            <MaintenanceSection onStartProject={() => scrollToHomeEnquiry()} />
            <HomeFinalCtaSection
              onStartProject={() => scrollToHomeEnquiry()}
              onSourceEquipment={() => handleNavigate('service-sourcing')}
              onOpenPaidConsultation={() => setConsultationModalOpen(true)}
            />
            <section id="home-project-enquiry" className="py-16 sm:py-24 bg-neutral-100 border-b border-neutral-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <ProjectEnquiryForm
                  id="homepage-enquiry"
                  initialServices={preselectedHomeServices}
                  sourcePage="homepage"
                  heading="Start Your Project or Request an Engineering Assessment"
                  subheading="Share your facility location, selected divisions, and project stage. General enquiries are free of charge, or schedule a paid site assessment anytime."
                  onOpenPaidConsultation={() => setConsultationModalOpen(true)}
                />
              </div>
            </section>
          </>
        )}

        {/* Dedicated Technology Sourcing & Procurement Page (/services/technology-sourcing/) */}
        {currentPage === 'service-sourcing' && (
          <TechnologySourcingPage
            onNavigate={(p) => handleNavigate(p)}
            onOpenConsultation={() => setConsultationModalOpen(true)}
            initialCategory={preselectedSourcingCategory}
          />
        )}

        {/* Dedicated Engineering Division Landing Pages */}
        {activeDivision && (
          <ServicePageLayout
            division={activeDivision}
            onNavigate={(p) => handleNavigate(p)}
            onOpenConsultation={() => setConsultationModalOpen(true)}
          />
        )}

        {/* Integrated Technology Solutions Hub (/solutions/) */}
        {currentPage === 'solutions' && (
          <IntegratedSolutionsPage
            onNavigate={(p) => handleNavigate(p)}
            onOpenConsultation={() => setConsultationModalOpen(true)}
          />
        )}

        {currentPage === 'about' && (
          <>
            <AboutSection onOpenConsultation={() => setConsultationModalOpen(true)} />
            <LeadershipMissionSection
              onOpenConsultation={() => setConsultationModalOpen(true)}
            />
            <CompanyIntro
              onLearnMore={() => handleNavigate('solutions')}
              onOpenConsultation={() => setConsultationModalOpen(true)}
            />
            <WhyUs />
            <EngineeringProcessSection />
            <ContactSection onOpenConsultation={() => setConsultationModalOpen(true)} />
          </>
        )}

        {currentPage === 'projects' && (
          <>
            <ProjectsPortfolio onOpenConsultation={() => setConsultationModalOpen(true)} />
            <EngineeringProcessSection />
            <ContactSection onOpenConsultation={() => setConsultationModalOpen(true)} />
          </>
        )}

        {currentPage === 'insights' && (
          <>
            <InsightsSection onOpenConsultation={() => setConsultationModalOpen(true)} />
            <ContactSection onOpenConsultation={() => setConsultationModalOpen(true)} />
          </>
        )}

        {currentPage === 'technician-network' && (
          <>
            <TechnicianNetworkSection onOpenApplication={() => setTechnicianModalOpen(true)} />
            <ContactSection onOpenConsultation={() => setConsultationModalOpen(true)} />
          </>
        )}

        {currentPage === 'investors' && (
          <>
            <InvestorsSection onOpenConsultation={() => setConsultationModalOpen(true)} />
            <ContactSection onOpenConsultation={() => setConsultationModalOpen(true)} />
          </>
        )}

        {currentPage === 'proposals' && (
          <>
            <ProposalRequestSection onOpenConsultation={() => setConsultationModalOpen(true)} />
            <ConsultationSection onOpenConsultation={() => setConsultationModalOpen(true)} />
          </>
        )}

        {currentPage === 'contact' && (
          <>
            <ContactSection onOpenConsultation={() => setConsultationModalOpen(true)} />
            <ConsultationSection onOpenConsultation={() => setConsultationModalOpen(true)} />
          </>
        )}
      </main>

      {/* Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenConsultation={() => setConsultationModalOpen(true)}
        onOpenAdminPortal={() => setAdminModalOpen(true)}
      />

      {/* Lazy-Loaded Modals */}
      <Suspense fallback={null}>
        {consultationModalOpen && (
          <ConsultationModal
            isOpen={consultationModalOpen}
            onClose={() => setConsultationModalOpen(false)}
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

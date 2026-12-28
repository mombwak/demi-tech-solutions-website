/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PageView } from '../types.ts';
import { getSeoPageByView } from '../data/seoPages.ts';
import {
  CCTV_ANALOGUE_PACKAGES,
  CCTV_IP_PACKAGES,
  CCTV_PRICING_FAQS,
} from '../data/cctvPricing.ts';
import { getStoredSeoSettings, getStoredServices } from './storage.ts';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildOrganizationLocalBusinessSchema,
  buildSeoLandingPageSchemaGraph,
  buildServicesSchema,
  injectJsonLdScript,
} from './seoSchema.ts';

export interface RouteConfig {
  page: PageView;
  path: string;
  hash: string;
  title: string;
  description: string;
  breadcrumbName: string;
  serviceType?: string;
}

const SITE_BASE_URL = 'https://www.demitechsolutions.com';

export const ROUTES: Record<PageView, RouteConfig> = {
  home: {
    page: 'home',
    path: '/',
    hash: '#home',
    title: 'Demi Tech Solutions | CCTV, Solar, Networks & ERP Kenya',
    description:
      'CCTV installation Kisumu, solar backup, smart homes, structured cabling, POS & ERPNext systems across Siaya, Busia, Vihiga, Homa Bay, Oyugis & Kenya.',
    breadcrumbName: 'Home',
  },
  solutions: {
    page: 'solutions',
    path: '/solutions/',
    hash: '#solutions',
    title: 'Integrated Technology Solutions | Demi Tech Solutions Kenya',
    description:
      'Configurable multi-system technology architectures for smart residences, hotels, commercial facilities, institutions, and energy-independent businesses in Kenya.',
    breadcrumbName: 'Integrated Solutions',
    serviceType: 'Integrated Technology Infrastructure',
  },
  'solution-rescue': {
    page: 'solution-rescue',
    path: '/solutions/rescue-existing-tech/',
    hash: '#rescue-existing-tech',
    title: 'Rescue & Optimize Existing Tech Systems | Demi Tech Solutions',
    description:
      'Fix orphaned Hikvision/Dahua DVRs, unstable Wi-Fi, slow POS/SQL databases, M-Pesa/eTIMS gaps, and undersized solar backup systems across Kenya and globally remote.',
    breadcrumbName: 'Rescue & Optimize Existing Tech',
    serviceType: 'Technology Recovery, Audit & Stabilization',
  },
  'solution-new-deploy': {
    page: 'solution-new-deploy',
    path: '/solutions/new-deployments/',
    hash: '#new-deployments',
    title: 'Turnkey New Build Tech Deployments Kenya | Demi Tech Solutions',
    description:
      'Standardized CCTV, structured cabling, smart locks, hybrid solar + backup, and self-hosted ERPNext/Dolibarr/SambaPOS deployments for new sites in Kenya.',
    breadcrumbName: 'Deploy & Standardize New Builds',
    serviceType: 'Turnkey New Build Infrastructure Deployment',
  },
  maintenance: {
    page: 'maintenance',
    path: '/maintenance/',
    hash: '#maintenance',
    title: 'Maintenance & Monitoring Contracts Kenya | Demi Tech Solutions',
    description:
      'Recurring engineering maintenance retainers for CCTV surveillance, solar inverters, POS systems, ERPNext servers, and MikroTik networks across Kisumu, Nairobi & East Africa.',
    breadcrumbName: 'Maintenance & Monitoring Contracts',
    serviceType: 'Preventative Maintenance & Remote Infrastructure Monitoring',
  },
  'service-solar': {
    page: 'service-solar',
    path: '/services/solar-energy-management/',
    hash: '#solar-energy-management',
    title: 'Solar Backup Systems Kenya | Demi Tech Solutions',
    description:
      'Engineered hybrid solar backup systems Kenya with LiFePO4 battery storage, surge protection & energy monitoring across Kisumu, Western Kenya & Nairobi.',
    breadcrumbName: 'Solar & Energy Management',
    serviceType: 'Intelligent Solar & Energy Management',
  },
  'service-smart-homes': {
    page: 'service-smart-homes',
    path: '/services/smart-homes-automation/',
    hash: '#smart-homes-automation',
    title: 'Smart Homes & Automation Kenya | Demi Tech Solutions',
    description:
      'Centralised smart lighting, climate control, motorised shading, smart locks & building automation for residences and hospitality properties in Kenya.',
    breadcrumbName: 'Smart Homes & Automation',
    serviceType: 'Smart Homes & Building Automation',
  },
  'service-security': {
    page: 'service-security',
    path: '/services/advanced-security/',
    hash: '#advanced-security',
    title: 'CCTV Installation Kisumu & Security Systems | Demi Tech',
    description:
      'CCTV installation Kisumu, biometric access control Kenya, electric fence installation Kisumu, intruder alarms & Hikvision/Dahua/ZKTeco systems.',
    breadcrumbName: 'CCTV Surveillance & Security Installations',
    serviceType: 'CCTV Surveillance & Security Installations',
  },
  'cctv-prices': {
    page: 'cctv-prices',
    path: '/cctv-installation-prices-kenya/',
    hash: '#cctv-installation-prices-kenya',
    title: 'Hikvision CCTV Installation Prices in Kenya | Demi Tech Solutions',
    description:
      'Explore Hikvision CCTV installation prices in Kenya. Compare analogue HD and IP CCTV packages, transparent installation charges, warranty and professional after-sales support.',
    breadcrumbName: 'CCTV Installation Prices Kenya',
    serviceType: 'Hikvision CCTV Supply & Installation',
  },
  calculators: {
    page: 'calculators',
    path: '/calculators/',
    hash: '#calculators',
    title: 'Interactive Quotation Calculators | Demi Tech Solutions Kenya',
    description:
      'Estimate Hikvision CCTV installations, solar backup sizing, office networking, and POS system scope with Demi Tech Solutions free interactive calculators for Kenya.',
    breadcrumbName: 'Quotation Calculators',
    serviceType: 'Technology Quotation & Sizing Estimators',
  },
  'service-remote-it': {
    page: 'service-remote-it',
    path: '/services/remote-it-support/',
    hash: '#remote-it-support',
    title: 'Remote IT Support Kenya | Windows, Network, ERP & POS | Demi Tech Solutions',
    description:
      'Secure remote computer troubleshooting, Windows, Wi-Fi, Outlook, Microsoft 365, POS, ERPNext, SQL, and backup support across Kenya. Explicit approval required; unattended access disabled by default.',
    breadcrumbName: 'Remote IT Support',
    serviceType: 'Remote IT Support & Technical Troubleshooting',
  },
  support: {
    page: 'support',
    path: '/support/',
    hash: '#support',
    title: 'Technical Support Portal | Submit or Track Ticket | Demi Tech Solutions',
    description:
      'Submit a technical support ticket, upload error screenshots securely, track DTS-TKT ticket status, view authorised remote session logs, and share satisfaction feedback.',
    breadcrumbName: 'Technical Support Portal',
  },
  contractors: {
    page: 'contractors',
    path: '/solutions/contractors-and-developers/',
    hash: '#contractors-and-developers',
    title: 'Contractors & Property Developers Partner Desk | Demi Tech Solutions Kenya',
    description:
      'Technology engineering partner for developers, main contractors, QSs, and architects: CCTV, structured cabling, fibre, access control, solar backup, BOQs, and maintenance contracts.',
    breadcrumbName: 'Contractors & Developers',
    serviceType: 'Contractor & Property Developer Technology Integration',
  },
  partnerships: {
    page: 'partnerships',
    path: '/partnerships/',
    hash: '#partnerships',
    title: 'Investors & Strategic Partnerships | Demi Tech Solutions Kenya',
    description:
      'Partner with Demi Tech Solutions across OEM technology distribution, managed IT services, solar resilience, enterprise software, and regional technical support in East Africa.',
    breadcrumbName: 'Partnerships & Investors',
  },
  'privacy-policy': {
    page: 'privacy-policy',
    path: '/privacy-policy/',
    hash: '#privacy-policy',
    title: 'Privacy Policy & Data Protection Notice | Demi Tech Solutions Kenya',
    description:
      'How Demi Tech Solutions collects, processes, protects, and retains personal data in alignment with the Constitution of Kenya Article 31 and the Data Protection Act, 2019.',
    breadcrumbName: 'Privacy Policy',
  },
  'cookie-policy': {
    page: 'cookie-policy',
    path: '/cookie-policy/',
    hash: '#cookie-policy',
    title: 'Cookie & Local Storage Policy | Demi Tech Solutions',
    description:
      'Details on strictly necessary storage, optional analytics, and consent preference management on www.demitechsolutions.com.',
    breadcrumbName: 'Cookie Policy',
  },
  'terms-of-service': {
    page: 'terms-of-service',
    path: '/terms-of-service/',
    hash: '#terms-of-service',
    title: 'Terms of Service | Demi Tech Solutions Kenya',
    description:
      'Terms covering indicative calculator estimates, formal quotations, redeemable consultations, M-Pesa Till 5829259 payments, electrical licensing, and workmanship warranties.',
    breadcrumbName: 'Terms of Service',
  },
  'remote-support-policy': {
    page: 'remote-support-policy',
    path: '/remote-support-policy/',
    hash: '#remote-support-policy',
    title: 'Remote Support Security Policy | Demi Tech Solutions',
    description:
      'Explicit live customer approval, unattended access disabled by default, technician identification, session logging, zero credential storage, and incident escalation.',
    breadcrumbName: 'Remote Support Policy',
  },
  'data-processing-policy': {
    page: 'data-processing-policy',
    path: '/data-processing-policy/',
    hash: '#data-processing-policy',
    title: 'Data Processing Policy (Controller vs. Processor) | Demi Tech Solutions',
    description:
      'Clear Data Controller and Data Processor boundaries for client-owned CCTV, biometric access control, POS, SQL, and ERPNext systems in Kenya.',
    breadcrumbName: 'Data Processing Policy',
  },
  'service-networking': {
    page: 'service-networking',
    path: '/services/enterprise-networking/',
    hash: '#enterprise-networking',
    title: 'Network Installation Kisumu & Cabling | Demi Tech',
    description:
      'Network installation Kisumu, structured cabling Kenya, fiber backbones, MikroTik dual-WAN failover & enterprise IT infrastructure services Kenya.',
    breadcrumbName: 'Enterprise Networks & Infrastructure',
    serviceType: 'Enterprise Networks & Digital Infrastructure',
  },
  'service-business-systems': {
    page: 'service-business-systems',
    path: '/services/business-systems-automation/',
    hash: '#business-systems-automation',
    title: 'POS Systems Kisumu & Business Automation | Demi Tech',
    description:
      'POS systems Kisumu, business automation Kenya, ERPNext & Dolibarr workflows, M-Pesa reconciliation & KRA eTIMS integration for growing SMEs.',
    breadcrumbName: 'POS Systems & Business Automation',
    serviceType: 'POS Systems & Business Automation',
  },
  'service-electrical': {
    page: 'service-electrical',
    path: '/services/electrical-property-technology/',
    hash: '#electrical-property-technology',
    title: 'Electrical & Property Technology Kenya | Demi Tech',
    description:
      'Clean distribution boards, surge & lightning protection, automated gates, security lighting & UPS/generator changeover with licensed execution.',
    breadcrumbName: 'Electrical & Property Technology',
    serviceType: 'Electrical & Property Technology Engineering',
  },
  'service-sourcing': {
    page: 'service-sourcing',
    path: '/services/technology-sourcing/',
    hash: '#technology-sourcing',
    title: 'Technology Sourcing & Procurement Kenya | Demi Tech',
    description:
      'Genuine CCTV, solar inverters, LiFePO4 batteries, laptops, servers, networking & POS hardware sourcing and procurement advisory across Kenya.',
    breadcrumbName: 'Technology Sourcing & Procurement',
    serviceType: 'Technology Sourcing & Equipment Procurement Advisory',
  },
  'service-erpnext': {
    page: 'service-erpnext',
    path: '/services/erpnext-implementation/',
    hash: '#erpnext-implementation',
    title: 'ERPNext Implementation Kenya | Demi Tech Solutions',
    description:
      'Open-source ERPNext implementation Kenya: deployment, POS configuration, inventory, accounting, data migration & ongoing technical support.',
    breadcrumbName: 'ERPNext Configuration & Support',
    serviceType: 'ERPNext Configuration, Deployment & Support',
  },
  'service-sql-bi': {
    page: 'service-sql-bi',
    path: '/services/sql-metabase-bi/',
    hash: '#sql-metabase-bi',
    title: 'SQL & Metabase BI Dashboards Kenya | Demi Tech',
    description:
      'Read-only SQL Server, MySQL & PostgreSQL integration with Metabase BI dashboards for real-time sales, stock & POS reporting across Kenya.',
    breadcrumbName: 'SQL & Metabase Business Intelligence',
    serviceType: 'SQL Database Integration & Metabase Business Intelligence',
  },
  'service-erpnext-etims': {
    page: 'service-erpnext-etims',
    path: '/services/erpnext-dolibarr-etims/',
    hash: '#erpnext-dolibarr-etims',
    title: 'ERPNext, Dolibarr & KRA eTIMS Integration | Demi Tech Solutions',
    description:
      'Deploy or rescue ERPNext and Dolibarr with KRA eTIMS invoicing readiness, M-Pesa Till/Paybill reconciliation, and multi-branch POS automation. Kenya & Global Remote.',
    breadcrumbName: 'ERPNext, Dolibarr & eTIMS',
    serviceType: 'ERPNext, Dolibarr & KRA eTIMS Workflow Engineering',
  },
  'service-metabase-pos-bi': {
    page: 'service-metabase-pos-bi',
    path: '/services/metabase-pos-bi-reporting/',
    hash: '#metabase-pos-bi-reporting',
    title: 'Metabase BI & POS SQL Reporting Dashboards | Demi Tech Solutions',
    description:
      'Connect SambaPOS, ERPNext, SQL Server, MySQL or PostgreSQL to real-time Metabase dashboards for margin, void, shrinkage and multi-branch reporting worldwide.',
    breadcrumbName: 'Metabase POS BI Reporting',
    serviceType: 'Metabase BI & Read-Only POS SQL Reporting',
  },
  'service-cctv-stabilization': {
    page: 'service-cctv-stabilization',
    path: '/services/cctv-network-stabilization/',
    hash: '#cctv-network-stabilization',
    title: 'CCTV & Network Stabilization Kenya | Demi Tech Solutions',
    description:
      'Recover orphaned Hikvision/Dahua DVRs, eliminate Wi-Fi dead zones, fix MikroTik failover, and map blind-spot cameras over tills and stores across Kenya.',
    breadcrumbName: 'CCTV & Network Stabilization',
    serviceType: 'CCTV Recovery & Network Stabilization',
  },
  'service-solar-resilience': {
    page: 'service-solar-resilience',
    path: '/services/solar-backup-resilience/',
    hash: '#solar-backup-resilience',
    title: 'Solar Backup Sizing & Power Resilience Kenya | Demi Tech',
    description:
      'Fix undersized solar inverters and frequent power drops. Load-audited hybrid solar, LiFePO4 battery storage, surge protection & UPS backup in Kenya.',
    breadcrumbName: 'Solar & Backup Resilience',
    serviceType: 'Solar Backup Sizing & Power Resilience Engineering',
  },
  'global-remote': {
    page: 'global-remote',
    path: '/global-remote-engineering/',
    hash: '#global-remote-engineering',
    title: 'Global Remote ERP, SQL & BI Engineering | Demi Tech Solutions',
    description:
      'Remote technical engineering worldwide: ERPNext/Dolibarr configuration, Metabase SQL BI dashboards, API/webhook workflows, payment reconciliation & technical audits.',
    breadcrumbName: 'Global Remote Engineering',
    serviceType: 'Remote ERP, SQL BI & Workflow Engineering',
  },
  projects: {
    page: 'projects',
    path: '/projects/',
    hash: '#projects',
    title: 'Project Experience & Capabilities Showcase | Demi Tech Solutions',
    description:
      'Explore Demi Tech Solutions reference engineering architectures and authorized project deliverables across residential, hospitality, commercial, and institutional sectors.',
    breadcrumbName: 'Project Experience',
  },
  about: {
    page: 'about',
    path: '/about/',
    hash: '#about',
    title: 'About Demi Tech Solutions | Mission, Vision & Leadership Statement',
    description:
      'Mission, vision, director statement, and remote-first, field-dispatched engineering philosophy of Demi Tech Solutions across Kisumu, Western Kenya, and Nairobi.',
    breadcrumbName: 'About Us',
  },
  insights: {
    page: 'insights',
    path: '/insights/',
    hash: '#insights',
    title: 'Knowledge Centre & Technical Guides | Demi Tech Solutions Kenya',
    description:
      'Technical advisories covering hybrid solar sizing, smart building wiring, KRA eTIMS integration, structured cabling, equipment procurement, and surge protection in Kenya.',
    breadcrumbName: 'Knowledge Centre',
  },
  'technician-network': {
    page: 'technician-network',
    path: '/technician-network/',
    hash: '#technician-network',
    title: 'Independent Technician Network | Demi Tech Solutions Kenya',
    description:
      'Apply to collaborate with Demi Tech Solutions as a verified independent field technician or specialist across counties in Kenya.',
    breadcrumbName: 'Technician Network',
  },
  investors: {
    page: 'investors',
    path: '/investors/',
    hash: '#investors',
    title: 'OEM Manufacturers & Strategic Partners | Demi Tech Solutions',
    description:
      'Manufacturer integration partnerships, software implementation alliances, and infrastructure collaboration across Kenya and East Africa.',
    breadcrumbName: 'Strategic Partners',
  },
  proposals: {
    page: 'proposals',
    path: '/proposals/',
    hash: '#proposals',
    title: 'Request an Engineering Proposal | Demi Tech Solutions Kenya',
    description:
      'Submit structured requirements for residential, hospitality, commercial, or institutional technology infrastructure projects across Kenya.',
    breadcrumbName: 'Request Proposal',
  },
  contact: {
    page: 'contact',
    path: '/contact/',
    hash: '#contact',
    title: 'Contact & Project Enquiry | Demi Tech Solutions Kenya',
    description:
      'Start a project enquiry or schedule a technical consultation with Demi Tech Solutions. Remote-first engineering serving Kisumu, Western Kenya, and Nairobi.',
    breadcrumbName: 'Contact & Consultation',
  },
  admin: {
    page: 'admin',
    path: '/admin/',
    hash: '#admin',
    title: 'Systems Operations Console | Demi Tech Solutions',
    description: 'Authorized management portal.',
    breadcrumbName: 'Admin Console',
  },
};

export function getPageUrl(page: PageView): string {
  return ROUTES[page]?.path || '/';
}

export function getCanonicalUrl(page: PageView): string {
  const path = getPageUrl(page);
  return path === '/' ? `${SITE_BASE_URL}/` : `${SITE_BASE_URL}${path}`;
}

/**
 * Resolves current PageView from window.location pathname and hash (trailing-slash tolerant)
 */
export function getPageFromLocation(): PageView {
  if (typeof window === 'undefined') return 'home';

  const normalizedPath = window.location.pathname.toLowerCase().replace(/\/+$/, '') || '/';
  const hash = window.location.hash.toLowerCase().replace('#', '');

  for (const [key, config] of Object.entries(ROUTES)) {
    const routeNorm = config.path.toLowerCase().replace(/\/+$/, '') || '/';
    if (routeNorm === normalizedPath) {
      return key as PageView;
    }
  }

  // Legacy and shorthand path fallbacks
  if (normalizedPath === '/solar' || normalizedPath === '/services/solar') return 'service-solar';
  if (normalizedPath === '/smart-homes' || normalizedPath === '/services/smart-homes') return 'service-smart-homes';
  if (normalizedPath === '/security' || normalizedPath === '/services/security') return 'service-security';
  if (normalizedPath === '/networking' || normalizedPath === '/services/networking') return 'service-networking';
  if (normalizedPath === '/business-systems' || normalizedPath === '/services/business-systems') return 'service-business-systems';
  if (normalizedPath === '/electrical' || normalizedPath === '/services/electrical') return 'service-electrical';
  if (normalizedPath === '/sourcing' || normalizedPath === '/procurement' || normalizedPath === '/services/sourcing') {
    return 'service-sourcing';
  }
  if (
    normalizedPath === '/erpnext' ||
    normalizedPath === '/services/erpnext' ||
    normalizedPath === '/services/erpnext-support' ||
    normalizedPath === '/services/erpnext-configuration-deployment-support'
  ) {
    return 'service-erpnext';
  }
  if (
    normalizedPath === '/metabase' ||
    normalizedPath === '/bi' ||
    normalizedPath === '/services/metabase' ||
    normalizedPath === '/services/sql-bi' ||
    normalizedPath === '/services/business-intelligence'
  ) {
    return 'service-sql-bi';
  }
  if (normalizedPath === '/maintenance-contracts' || normalizedPath === '/sla') return 'maintenance';
  if (normalizedPath === '/knowledge-centre') return 'insights';
  if (normalizedPath === '/rescue' || normalizedPath === '/rescue-existing-tech') return 'solution-rescue';
  if (normalizedPath === '/new-deployments' || normalizedPath === '/new-builds') return 'solution-new-deploy';
  if (normalizedPath === '/remote' || normalizedPath === '/global-remote') return 'global-remote';
  if (normalizedPath === '/services/erpnext-etims') return 'service-erpnext-etims';
  if (normalizedPath === '/services/metabase-pos-bi') return 'service-metabase-pos-bi';
  if (normalizedPath === '/services/cctv-stabilization') return 'service-cctv-stabilization';
  if (normalizedPath === '/services/solar-resilience') return 'service-solar-resilience';
  if (
    normalizedPath === '/cctv-prices' ||
    normalizedPath === '/cctv-installation-prices' ||
    normalizedPath === '/hikvision-cctv-prices' ||
    normalizedPath === '/hikvision-cctv-prices-kenya' ||
    normalizedPath === '/hikvision-prices'
  ) {
    return 'cctv-prices';
  }
  if (
    normalizedPath === '/calculator' ||
    normalizedPath === '/estimators' ||
    normalizedPath === '/tools' ||
    normalizedPath === '/cctv-calculator' ||
    normalizedPath === '/solar-calculator' ||
    normalizedPath === '/network-calculator' ||
    normalizedPath === '/pos-calculator'
  ) {
    return 'calculators';
  }
  if (normalizedPath === '/remote-it' || normalizedPath === '/remote-support' || normalizedPath === '/services/remote-support') {
    return 'service-remote-it';
  }
  if (normalizedPath === '/support-portal' || normalizedPath === '/tickets' || normalizedPath === '/ticket') {
    return 'support';
  }
  if (normalizedPath === '/contractors' || normalizedPath === '/developers' || normalizedPath === '/solutions/contractors') {
    return 'contractors';
  }
  if (normalizedPath === '/partners' || normalizedPath === '/strategic-partnerships') {
    return 'partnerships';
  }
  if (normalizedPath === '/privacy') return 'privacy-policy';
  if (normalizedPath === '/cookies') return 'cookie-policy';
  if (normalizedPath === '/terms') return 'terms-of-service';
  if (normalizedPath === '/dpa') return 'data-processing-policy';

  if (hash && hash in ROUTES) {
    return hash as PageView;
  }

  return 'home';
}

function upsertMetaTag(attrName: 'name' | 'property', attrValue: string, content: string): void {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(url: string): void {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function injectRouteStructuredData(page: PageView): void {
  const route = ROUTES[page];
  if (!route) return;

  const settings = getStoredSeoSettings();
  const seoLanding = getSeoPageByView(page);

  if (seoLanding) {
    injectJsonLdScript(
      'dynamic-route-schema',
      buildSeoLandingPageSchemaGraph(seoLanding, settings, route.path)
    );
    return;
  }

  const graph: Record<string, unknown>[] = [
    buildOrganizationLocalBusinessSchema(settings),
    buildBreadcrumbSchema(page, route.path, route.breadcrumbName, settings),
  ];

  if (page === 'home' || page === 'solutions') {
    graph.push(...buildServicesSchema(getStoredServices(), settings));
  } else if (page === 'cctv-prices') {
    const canonical = getCanonicalUrl(page);
    const origin = settings.canonicalDomain.replace(/\/+$/, '');
    graph.push({
      '@type': 'Service',
      '@id': `${canonical}#service`,
      serviceType: route.serviceType,
      name: 'Hikvision CCTV Installation in Kenya',
      description: route.description,
      url: canonical,
      provider: { '@id': `${origin}/#organization` },
      areaServed: settings.areaServedKenya.map((name) => ({
        '@type': name === 'Kenya' ? 'Country' : 'City',
        name,
      })),
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Hikvision Indicative Equipment Budgets (Excl. 25% Installation Labour)',
        itemListElement: [
          {
            '@type': 'OfferCatalog',
            name: 'Hikvision Analogue HD CCTV (Turbo HD & DVR)',
            itemListElement: CCTV_ANALOGUE_PACKAGES.map((pkg) => ({
              '@type': 'Offer',
              name: `${pkg.name} — ${pkg.cameras} Cameras (Analogue HD Equipment Budget)`,
              description: `Indicative equipment budget only. Excludes 25% installation labour and additional site materials.`,
              price: pkg.equipmentBudgetKes,
              priceCurrency: 'KES',
            })),
          },
          {
            '@type': 'OfferCatalog',
            name: 'Hikvision IP CCTV (Network Cameras, NVR & PoE)',
            itemListElement: CCTV_IP_PACKAGES.map((pkg) => ({
              '@type': 'Offer',
              name: `${pkg.name} — ${pkg.cameras} Cameras (IP CCTV Equipment Budget)`,
              description: `Indicative equipment budget only. Excludes 25% installation labour and additional site materials.`,
              price: pkg.equipmentBudgetKes,
              priceCurrency: 'KES',
            })),
          },
        ],
      },
    });
    const faqNode = buildFaqSchema(CCTV_PRICING_FAQS);
    if (faqNode) graph.push(faqNode);
  } else if (page === 'calculators') {
    const canonical = getCanonicalUrl(page);
    const origin = settings.canonicalDomain.replace(/\/+$/, '');
    graph.push({
      '@type': 'WebApplication',
      '@id': `${canonical}#app`,
      name: 'Demi Tech Solutions Interactive Quotation Calculators',
      description: route.description,
      url: canonical,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'All',
      provider: { '@id': `${origin}/#organization` },
      offers: {
        '@type': 'Offer',
        price: 0,
        priceCurrency: 'KES',
      },
    });
  } else if (route.serviceType) {
    const canonical = getCanonicalUrl(page);
    graph.push({
      '@type': 'Service',
      serviceType: route.serviceType,
      name: route.breadcrumbName,
      description: route.description,
      provider: {
        '@id': `${settings.canonicalDomain.replace(/\/+$/, '')}/#organization`,
      },
      areaServed: settings.areaServedKenya.map((name) => ({
        '@type': name === 'Kenya' ? 'Country' : 'City',
        name,
      })),
      url: canonical,
    });
  }

  injectJsonLdScript('dynamic-route-schema', {
    '@context': 'https://schema.org',
    '@graph': graph,
  });
}

/**
 * Updates browser history, document title, SEO meta tags, canonical link, OG metadata, and JSON-LD schema
 */
export function updateBrowserUrl(page: PageView, replace = false): void {
  if (typeof window === 'undefined') return;

  const route = ROUTES[page];
  if (!route) return;

  const targetUrl = route.path;
  const canonicalUrl = getCanonicalUrl(page);

  const normalizedCurrent = window.location.pathname.replace(/\/+$/, '') || '/';
  const normalizedTarget = targetUrl.replace(/\/+$/, '') || '/';

  if (normalizedCurrent !== normalizedTarget) {
    try {
      if (replace) {
        window.history.replaceState({ page }, route.title, targetUrl);
      } else {
        window.history.pushState({ page }, route.title, targetUrl);
      }
    } catch {
      window.location.hash = route.hash;
    }
  }

  document.title = route.title;
  upsertMetaTag('name', 'description', route.description);
  upsertMetaTag('property', 'og:title', route.title);
  upsertMetaTag('property', 'og:description', route.description);
  upsertMetaTag('property', 'og:url', canonicalUrl);
  upsertMetaTag('name', 'twitter:title', route.title);
  upsertMetaTag('name', 'twitter:description', route.description);
  upsertCanonical(canonicalUrl);
  injectRouteStructuredData(page);
}

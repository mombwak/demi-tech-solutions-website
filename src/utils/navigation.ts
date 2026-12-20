/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PageView } from '../types.ts';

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

  const canonical = getCanonicalUrl(page);
  const existing = document.getElementById('dynamic-route-schema');
  if (existing) existing.remove();

  const breadcrumbList = {
    '@type': 'BreadcrumbList',
    itemListElement:
      page === 'home'
        ? [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_BASE_URL}/` }]
        : [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_BASE_URL}/` },
            ...(page.startsWith('service-')
              ? [
                  {
                    '@type': 'ListItem',
                    position: 2,
                    name: 'Solutions',
                    item: `${SITE_BASE_URL}/solutions/`,
                  },
                  {
                    '@type': 'ListItem',
                    position: 3,
                    name: route.breadcrumbName,
                    item: canonical,
                  },
                ]
              : [
                  {
                    '@type': 'ListItem',
                    position: 2,
                    name: route.breadcrumbName,
                    item: canonical,
                  },
                ]),
          ],
  };

  const graph: Record<string, unknown>[] = [breadcrumbList];

  if (route.serviceType) {
    graph.push({
      '@type': 'Service',
      serviceType: route.serviceType,
      name: route.breadcrumbName,
      description: route.description,
      provider: {
        '@id': `${SITE_BASE_URL}/#organization`,
      },
      areaServed: [
        { '@type': 'City', name: 'Kisumu' },
        { '@type': 'City', name: 'Siaya' },
        { '@type': 'City', name: 'Busia' },
        { '@type': 'City', name: 'Vihiga' },
        { '@type': 'City', name: 'Homa Bay' },
        { '@type': 'City', name: 'Oyugis' },
        { '@type': 'State', name: 'Western Kenya' },
        { '@type': 'City', name: 'Nairobi' },
        { '@type': 'Country', name: 'Kenya' },
      ],
      url: canonical,
    });
  }

  const script = document.createElement('script');
  script.id = 'dynamic-route-schema';
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graph,
  });
  document.head.appendChild(script);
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

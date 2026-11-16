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
    title: 'Demi Tech Solutions | Engineering Intelligent Environments in Kenya',
    description:
      'Engineering-led solar energy systems, smart home automation, advanced security, enterprise networks, business systems, and electrical infrastructure across Kisumu and Kenya.',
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
  'service-solar': {
    page: 'service-solar',
    path: '/services/solar-energy-management/',
    hash: '#solar-energy-management',
    title: 'Intelligent Solar & Energy Management | Demi Tech Solutions Kenya',
    description:
      'Engineered hybrid solar, LiFePO4 battery storage, and smart energy monitoring infrastructure for residential estates and commercial operations across Kenya.',
    breadcrumbName: 'Solar & Energy Management',
    serviceType: 'Intelligent Solar & Energy Management',
  },
  'service-smart-homes': {
    page: 'service-smart-homes',
    path: '/services/smart-homes-automation/',
    hash: '#smart-homes-automation',
    title: 'Smart Homes & Building Automation | Demi Tech Solutions Kenya',
    description:
      'Centralised smart lighting, climate control, automated shading, keyless access, and building intelligence designed for residences and hospitality developments.',
    breadcrumbName: 'Smart Homes & Automation',
    serviceType: 'Smart Homes & Building Automation',
  },
  'service-security': {
    page: 'service-security',
    path: '/services/advanced-security/',
    hash: '#advanced-security',
    title: 'Advanced Security & Surveillance | Demi Tech Solutions Kenya',
    description:
      'Commercial IP CCTV, access control, perimeter protection, intruder alarms, and fleet monitoring integrated for resilient property security across Kenya.',
    breadcrumbName: 'Advanced Security & Surveillance',
    serviceType: 'Advanced Security & Surveillance Engineering',
  },
  'service-networking': {
    page: 'service-networking',
    path: '/services/enterprise-networking/',
    hash: '#enterprise-networking',
    title: 'Enterprise Networks & Digital Infrastructure | Demi Tech Solutions Kenya',
    description:
      'Structured Cat6A cabling, fiber backbones, MikroTik routing, managed multi-zone Wi-Fi, Starlink failover, and resilient server infrastructure.',
    breadcrumbName: 'Enterprise Networks & Infrastructure',
    serviceType: 'Enterprise Networks & Digital Infrastructure',
  },
  'service-business-systems': {
    page: 'service-business-systems',
    path: '/services/business-systems-automation/',
    hash: '#business-systems-automation',
    title: 'Business Systems & Automation (ERP, POS, eTIMS) | Demi Tech Solutions',
    description:
      'Implementation, configuration, and integration of ERPNext, Dolibarr, commercial POS, hospital management systems, M-Pesa APIs, and KRA eTIMS compliance.',
    breadcrumbName: 'Business Systems & Automation',
    serviceType: 'Business Systems & Software Integration',
  },
  'service-electrical': {
    page: 'service-electrical',
    path: '/services/electrical-property-technology/',
    hash: '#electrical-property-technology',
    title: 'Electrical & Property Technology | Demi Tech Solutions Kenya',
    description:
      'Clean distribution boards, surge & lightning protection, automated gates, security lighting, generator/UPS integration, and pump control with licensed execution.',
    breadcrumbName: 'Electrical & Property Technology',
    serviceType: 'Electrical & Property Technology Engineering',
  },
  'service-sourcing': {
    page: 'service-sourcing',
    path: '/services/technology-sourcing/',
    hash: '#technology-sourcing',
    title: 'Technology Sourcing & Procurement in Kenya | Demi Tech Solutions',
    description:
      'Need CCTV cameras, computers, solar inverters or networking equipment? Demi Tech Solutions helps you select and source suitable technology in Kenya.',
    breadcrumbName: 'Technology Sourcing & Procurement',
    serviceType: 'Technology Sourcing & Procurement Consulting',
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

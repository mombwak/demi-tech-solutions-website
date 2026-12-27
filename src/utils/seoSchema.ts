/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  ManagedKnowledgeItem,
  OutcomeServiceCard,
  PageView,
  SeoLandingPageConfig,
  SeoSiteSettings,
} from '../types.ts';

export const SITE_CANONICAL_ORIGIN = 'https://www.demitechsolutions.com';

function toBaseOrigin(settings?: SeoSiteSettings): string {
  const domain = settings?.canonicalDomain?.trim();
  if (!domain) return SITE_CANONICAL_ORIGIN;
  return domain.replace(/\/+$/, '');
}

export function buildOrganizationLocalBusinessSchema(
  settings: SeoSiteSettings
): Record<string, unknown> {
  const origin = toBaseOrigin(settings);
  const kenyaAreas = (settings.areaServedKenya || []).map((name) => ({
    '@type': name === 'Kenya' ? 'Country' : name.includes('Western') ? 'State' : 'City',
    name,
  }));

  return {
    '@type': ['Organization', 'LocalBusiness'],
    '@id': `${origin}/#organization`,
    name: settings.organizationName || 'Demi Tech Solutions',
    url: `${origin}/`,
    description: settings.canonicalEntityStatement,
    parentOrganization: {
      '@type': 'Organization',
      name: 'Demi Tracking Enterprises',
    },
    email: settings.email,
    telephone: settings.phone,
    logo: `${origin}/assets/aistudio/logo_eb6bbf41.png`,
    image: `${origin}/assets/aistudio/logo_eb6bbf41.png`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Kisumu',
      addressRegion: 'Kisumu County',
      addressCountry: 'KE',
    },
    areaServed: [
      ...kenyaAreas,
      {
        '@type': 'AdministrativeArea',
        name: settings.areaServedGlobal || 'Worldwide (Remote Engineering Delivery)',
      },
    ],
    sameAs: Array.isArray(settings.sameAs) && settings.sameAs.length > 0 ? settings.sameAs : [`${origin}/`],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'technical consultations',
      telephone: settings.phone,
      email: settings.email,
      areaServed: ['KE', 'Worldwide'],
      availableLanguage: ['English', 'Swahili'],
    },
  };
}

export function buildServicesSchema(
  services: OutcomeServiceCard[],
  settings: SeoSiteSettings
): Record<string, unknown>[] {
  const origin = toBaseOrigin(settings);
  return services
    .filter((s) => s.active !== false)
    .map((service) => ({
      '@type': 'Service',
      '@id': `${origin}/#service-${service.id}`,
      name: service.title,
      serviceType: service.outcomeGroup,
      description: service.summary,
      provider: { '@id': `${origin}/#organization` },
      availableChannel: {
        '@type': 'ServiceChannel',
        serviceLocation: {
          '@type': 'Place',
          name:
            service.deliveryScope === 'Remote (Global)'
              ? 'Global Remote Delivery'
              : service.deliveryScope === 'Hybrid (Kenya & Remote)'
              ? 'On-Site (Kenya) & Remote (Global)'
              : 'On-Site (Kisumu & Kenya)',
        },
        availableLanguage: ['English', 'Swahili'],
      },
      areaServed:
        service.deliveryScope === 'Remote (Global)'
          ? 'Worldwide'
          : service.deliveryScope === 'Hybrid (Kenya & Remote)'
          ? ['Kenya', 'Worldwide']
          : settings.areaServedKenya,
      offers: {
        '@type': 'Offer',
        priceSpecification: {
          '@type': 'PriceSpecification',
          description: service.startingPrice,
          priceCurrency: 'KES',
        },
      },
    }));
}

export function buildFaqSchema(
  faqs: { question: string; answer: string }[]
): Record<string, unknown> | null {
  const valid = (faqs || []).filter((f) => f.question?.trim() && f.answer?.trim());
  if (valid.length === 0) return null;
  return {
    '@type': 'FAQPage',
    mainEntity: valid.map((f) => ({
      '@type': 'Question',
      name: f.question.trim(),
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer.trim(),
      },
    })),
  };
}

export function buildTechArticleSchema(
  article: ManagedKnowledgeItem,
  settings: SeoSiteSettings
): Record<string, unknown> {
  const origin = toBaseOrigin(settings);
  return {
    '@type': 'TechArticle',
    '@id': `${origin}/insights/#${article.slug || article.id}`,
    headline: article.title,
    description: article.metaDescription || article.summary,
    articleSection: article.category,
    author: {
      '@type': 'Person',
      name: article.author || 'Demi Tech Engineering Desk',
    },
    publisher: { '@id': `${origin}/#organization` },
    datePublished: article.datePublished,
    dateModified: article.dateModified || article.datePublished,
    abstract: article.directAnswer || article.summary,
    mainEntityOfPage: `${origin}/insights/`,
  };
}

export function buildBreadcrumbSchema(
  page: PageView,
  path: string,
  breadcrumbName: string,
  settings?: SeoSiteSettings
): Record<string, unknown> {
  const origin = toBaseOrigin(settings);
  const fullUrl = path === '/' ? `${origin}/` : `${origin}${path}`;

  if (page === 'home') {
    return {
      '@type': 'BreadcrumbList',
      itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` }],
    };
  }

  const isServiceOrSolution =
    page.startsWith('service-') || page === 'solution-rescue' || page === 'solution-new-deploy';

  const items: Record<string, unknown>[] = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
  ];

  if (isServiceOrSolution) {
    items.push({
      '@type': 'ListItem',
      position: 2,
      name: 'Solutions',
      item: `${origin}/solutions/`,
    });
    items.push({
      '@type': 'ListItem',
      position: 3,
      name: breadcrumbName,
      item: fullUrl,
    });
  } else {
    items.push({
      '@type': 'ListItem',
      position: 2,
      name: breadcrumbName,
      item: fullUrl,
    });
  }

  return {
    '@type': 'BreadcrumbList',
    itemListElement: items,
  };
}

export function buildSeoLandingPageSchemaGraph(
  config: SeoLandingPageConfig,
  settings: SeoSiteSettings,
  path: string
): Record<string, unknown> {
  const origin = toBaseOrigin(settings);
  const canonicalUrl = `${origin}${path}`;
  const graph: Record<string, unknown>[] = [
    buildOrganizationLocalBusinessSchema(settings),
    buildBreadcrumbSchema(config.page, path, config.h1, settings),
    {
      '@type': 'Service',
      '@id': `${canonicalUrl}#service`,
      name: config.h1,
      serviceType: config.serviceType,
      description: config.metaDescription,
      url: canonicalUrl,
      provider: { '@id': `${origin}/#organization` },
      areaServed:
        config.deliveryScope === 'Remote (Global)'
          ? 'Worldwide'
          : config.deliveryScope === 'Hybrid (Kenya & Remote)'
          ? ['Kenya', 'Worldwide']
          : settings.areaServedKenya,
      availableChannel: {
        '@type': 'ServiceChannel',
        serviceLocation: {
          '@type': 'Place',
          name: config.deliveryScope,
        },
      },
      offers: {
        '@type': 'Offer',
        priceSpecification: {
          '@type': 'PriceSpecification',
          description: config.startingPriceLabel,
          priceCurrency: config.deliveryScope === 'Remote (Global)' ? 'USD' : 'KES',
        },
      },
    },
  ];

  const faqNode = buildFaqSchema(config.faqs);
  if (faqNode) graph.push(faqNode);

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function injectJsonLdScript(id: string, payload: Record<string, unknown>): void {
  if (typeof document === 'undefined') return;
  const existing = document.getElementById(id);
  if (existing) existing.remove();
  const script = document.createElement('script');
  script.id = id;
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(payload);
  document.head.appendChild(script);
}

export interface SeoGeoAuditResult {
  metaTitleLength: number;
  metaTitleOk: boolean;
  metaDescriptionLength: number;
  metaDescriptionOk: boolean;
  hasDirectAnswer: boolean;
  directAnswerWordCount: number;
  directAnswerOk: boolean;
  faqCount: number;
  faqOk: boolean;
  dateModified: string;
  hasDateModified: boolean;
  jsonLdValid: boolean;
  score: number;
}

export function computeSeoGeoAudit(input: {
  metaTitle: string;
  metaDescription: string;
  directAnswer: string;
  faqs: { question: string; answer: string }[];
  dateModified: string;
  schemaObject?: Record<string, unknown>;
}): SeoGeoAuditResult {
  const titleLen = (input.metaTitle || '').trim().length;
  const descLen = (input.metaDescription || '').trim().length;
  const words = (input.directAnswer || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const hasDirectAnswer = words >= 10;
  const directAnswerOk = words >= 40 && words <= 65;
  const faqCount = (input.faqs || []).filter((f) => f.question?.trim() && f.answer?.trim()).length;
  const hasDateModified = /^\d{4}-\d{2}-\d{2}/.test((input.dateModified || '').trim());

  let jsonLdValid = false;
  if (input.schemaObject) {
    try {
      const parsed = JSON.parse(JSON.stringify(input.schemaObject));
      jsonLdValid = Boolean(parsed['@context'] && (parsed['@graph'] || parsed['@type']));
    } catch {
      jsonLdValid = false;
    }
  }

  const checks = [
    titleLen >= 30 && titleLen <= 65,
    descLen >= 115 && descLen <= 165,
    directAnswerOk,
    faqCount >= 2,
    hasDateModified,
    jsonLdValid,
  ];
  const score = Math.round((checks.filter(Boolean).length / checks.length) * 100);

  return {
    metaTitleLength: titleLen,
    metaTitleOk: titleLen >= 30 && titleLen <= 65,
    metaDescriptionLength: descLen,
    metaDescriptionOk: descLen >= 115 && descLen <= 165,
    hasDirectAnswer,
    directAnswerWordCount: words,
    directAnswerOk,
    faqCount,
    faqOk: faqCount >= 2,
    dateModified: input.dateModified || 'Unset',
    hasDateModified,
    jsonLdValid,
    score,
  };
}

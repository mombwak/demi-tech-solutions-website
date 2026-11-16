/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { IntegratedSolutionPackage, MaintenanceTier } from '../types.ts';

export const INTEGRATED_SOLUTIONS: IntegratedSolutionPackage[] = [
  {
    id: 'intelligent-residence',
    code: 'SOLUTION A',
    title: 'The Intelligent Residence',
    audience: 'Private Homes · Luxury Villas · Gated Estates',
    headline: 'Comfort, Security & Uninterrupted Power Working as One Home Ecosystem.',
    description:
      'Designed for homeowners and residential developers seeking dependable hybrid solar backup, intuitive lighting and curtain automation, whole-home Wi-Fi, automated gates, and integrated perimeter security—without juggling separate contractors.',
    includedCapabilities: [
      {
        divisionTitle: 'Intelligent Solar & Energy Management',
        divisionPage: 'service-solar',
        scope: 'Hybrid solar inverter, LiFePO4 storage & critical-load continuity monitoring.',
      },
      {
        divisionTitle: 'Smart Homes & Building Automation',
        divisionPage: 'service-smart-homes',
        scope: 'Smart lighting scenes, automated curtains, wall control panel & keyless access.',
      },
      {
        divisionTitle: 'Advanced Security & Surveillance',
        divisionPage: 'service-security',
        scope: 'Perimeter IP CCTV, video gate intercom, smart door lock & boundary detection.',
      },
      {
        divisionTitle: 'Electrical & Property Technology',
        divisionPage: 'service-electrical',
        scope: 'Surge protection, gate motor automation, security lighting & water pump control.',
      },
    ],
    configurableNote:
      'This is a configurable project architecture, not a fixed rigid package. Every component is tailored to your house plan, family routines, and budget after an engineering assessment.',
    ctaLabel: 'Design My Smart Home',
    image: '/assets/images/division_smart_home_1794513113218.jpg',
    imageAlt: 'Modern smart residence interior with cove lighting and wall touch panel',
    recommendedServices: [
      'Smart Homes & Building Automation',
      'Intelligent Solar & Energy Management',
      'Advanced Security & Surveillance',
      'Electrical & Property Technology',
    ],
  },
  {
    id: 'smart-hotel',
    code: 'SOLUTION B',
    title: 'The Smart Hotel',
    audience: 'Hotels · Lakefront Resorts · Boutique Lodges · Conference Venues',
    headline: 'Seamless Guest Experience Paired with Disciplined Back-of-House Control.',
    description:
      'Unites high-density guest Wi-Fi across rooms and gardens, unified restaurant/bar POS and room billing, smart guest-room lighting and access controls, IP surveillance, and uninterrupted hybrid solar power.',
    includedCapabilities: [
      {
        divisionTitle: 'Enterprise Networks & Digital Infrastructure',
        divisionPage: 'service-networking',
        scope: 'Campus fiber links, seamless roaming UniFi Wi-Fi, guest portal & isolated staff VLANs.',
      },
      {
        divisionTitle: 'Business Systems & Automation',
        divisionPage: 'service-business-systems',
        scope: 'Restaurant POS, kitchen printing, inventory depletion, M-Pesa & KRA eTIMS billing.',
      },
      {
        divisionTitle: 'Smart Homes & Building Automation',
        divisionPage: 'service-smart-homes',
        scope: 'Occupancy energy management, smart room scenes & keyless room access readiness.',
      },
      {
        divisionTitle: 'Advanced Security & Surveillance',
        divisionPage: 'service-security',
        scope: 'Entry/parking CCTV, reception intercoms & perimeter protection.',
      },
    ],
    configurableNote:
      'Configurable by room count, outdoor chalet layout, dining outlets, and existing cabling infrastructure.',
    ctaLabel: 'Plan My Hotel Infrastructure',
    image: '/assets/images/hero_smart_estate_1794513112817.jpg',
    imageAlt: 'Contemporary hotel and commercial hospitality property with rooftop solar and outdoor lighting',
    recommendedServices: [
      'Enterprise Networks & Digital Infrastructure',
      'Business Systems & Automation',
      'Smart Homes & Building Automation',
      'Advanced Security & Surveillance',
    ],
  },
  {
    id: 'intelligent-commercial',
    code: 'SOLUTION C',
    title: 'The Intelligent Commercial Facility',
    audience: 'Office Plazas · Supermarkets · Warehouses · Retail Chains',
    headline: 'Operational Visibility, Compliance & Physical Security in One Architecture.',
    description:
      'Built for commercial operators who need fast POS and ERP accountability, protected stockrooms, biometric staff access, documented structured cabling, and surge-protected backup power.',
    includedCapabilities: [
      {
        divisionTitle: 'Business Systems & Automation',
        divisionPage: 'service-business-systems',
        scope: 'Multi-branch ERPNext/Dolibarr, high-speed POS, M-Pesa & KRA eTIMS automation.',
      },
      {
        divisionTitle: 'Advanced Security & Surveillance',
        divisionPage: 'service-security',
        scope: 'POS checkout & warehouse CCTV, biometric staff attendance & perimeter deterrence.',
      },
      {
        divisionTitle: 'Enterprise Networks & Digital Infrastructure',
        divisionPage: 'service-networking',
        scope: 'Certified Cat6A structured cabling, MikroTik multi-ISP failover & branch VPNs.',
      },
      {
        divisionTitle: 'Electrical & Property Technology',
        divisionPage: 'service-electrical',
        scope: 'Commercial DB surge protection, UPS conditioning & automated exterior lighting.',
      },
    ],
    configurableNote:
      'Tailored for single flagship stores, multi-branch retail networks, or multi-tenant commercial developments.',
    ctaLabel: 'Discuss My Commercial Project',
    image: '/assets/images/pos_retail_automation_1793582465220.jpg',
    imageAlt: 'Modern commercial retail Point of Sale counter and management station',
    recommendedServices: [
      'Business Systems & Automation',
      'Enterprise Networks & Digital Infrastructure',
      'Advanced Security & Surveillance',
      'Electrical & Property Technology',
    ],
  },
  {
    id: 'connected-institution',
    code: 'SOLUTION D',
    title: 'The Connected Institution',
    audience: 'Hospitals · Clinics · Schools · Colleges · NGOs',
    headline: 'Dependable Networks, Access Governance & Continuity for Essential Services.',
    description:
      'Engineered for healthcare facilities, academic campuses, and NGOs where patient/student records, reliable campus Wi-Fi, clean equipment power, and controlled entry gates cannot afford uncoordinated shortcuts.',
    includedCapabilities: [
      {
        divisionTitle: 'Enterprise Networks & Digital Infrastructure',
        divisionPage: 'service-networking',
        scope: 'Campus fiber backbones, medical/academic VLANs, server racks & bandwidth control.',
      },
      {
        divisionTitle: 'Business Systems & Automation',
        divisionPage: 'service-business-systems',
        scope: 'Clinic & hospital management workflows (HMIS), pharmacy/lab billing & reporting.',
      },
      {
        divisionTitle: 'Advanced Security & Surveillance',
        divisionPage: 'service-security',
        scope: 'Access-controlled wards/gates, visitor verification & perimeter CCTV.',
      },
      {
        divisionTitle: 'Intelligent Solar & Energy Management',
        divisionPage: 'service-solar',
        scope: 'Online UPS protection and solar backup keeping diagnostic tools and servers online.',
      },
    ],
    configurableNote:
      'Designed around institutional governance, compliance requirements, and phased tender schedules.',
    ctaLabel: 'Request an Institutional Assessment',
    image: '/assets/images/network_datacenter_racks_1793582464826.jpg',
    imageAlt: 'Clean enterprise network rack infrastructure for clinics and campuses',
    recommendedServices: [
      'Enterprise Networks & Digital Infrastructure',
      'Business Systems & Automation',
      'Advanced Security & Surveillance',
      'Intelligent Solar & Energy Management',
    ],
  },
  {
    id: 'energy-independent-business',
    code: 'SOLUTION E',
    title: 'The Energy-Independent Business',
    audience: 'Clinics · Agro-Processing · Cold Storage · Petrol Stations · SMEs',
    headline: 'Protect Revenue From Grid Outages & Uncontrolled Power Costs.',
    description:
      'Focused on combining properly sized hybrid solar generation, lithium storage, distribution board load-segregation, and surge/lightning protection so essential operations keep running cleanly.',
    includedCapabilities: [
      {
        divisionTitle: 'Intelligent Solar & Energy Management',
        divisionPage: 'service-solar',
        scope: 'Commercial hybrid inverters, LiFePO4 battery storage & remote yield/load telemetry.',
      },
      {
        divisionTitle: 'Electrical & Property Technology',
        divisionPage: 'service-electrical',
        scope: 'Critical-load DB splitting, generator changeover, earthing & Type 1+2 surge arresters.',
      },
      {
        divisionTitle: 'Enterprise Networks & Digital Infrastructure',
        divisionPage: 'service-networking',
        scope: 'Dual-WAN failover and Starlink Business backup keeping payment systems connected.',
      },
    ],
    configurableNote:
      'Capacity, autonomy hours, and return expectations are determined strictly after a site electrical load evaluation.',
    ctaLabel: 'Assess My Energy Requirements',
    image: '/assets/images/division_solar_energy_1794513113608.jpg',
    imageAlt: 'Hybrid solar inverter and LiFePO4 lithium battery bank for commercial energy resilience',
    recommendedServices: [
      'Intelligent Solar & Energy Management',
      'Electrical & Property Technology',
      'Enterprise Networks & Digital Infrastructure',
    ],
  },
];

export const MAINTENANCE_TIERS: MaintenanceTier[] = [
  {
    id: 'essential',
    code: 'TIER 01',
    name: 'Essential Maintenance',
    positioning: 'Scheduled Preventative Care',
    description:
      'Routine preventative inspections designed to catch physical wear, dust accumulation, loose terminations, and storage warnings before they cause unexpected failure.',
    deliverables: [
      'Scheduled physical inspection of CCTV cameras, NVR storage health & enclosure seals',
      'Solar inverter error-log checks, battery terminal inspection & panel cleaning assessment',
      'Network rack dust clearance, cable check & configuration backup snapshot',
      'Structured inspection summary report with recommended corrective items',
    ],
    suitableFor: 'Residential estates, standalone offices, and small retail premises',
  },
  {
    id: 'priority',
    code: 'TIER 02',
    name: 'Priority Technical Support',
    positioning: 'Faster Response & Remote Diagnostics',
    description:
      'Combines scheduled preventative servicing with priority remote troubleshooting and faster on-site callout scheduling for revenue-critical commercial operations.',
    deliverables: [
      'All Essential Maintenance preventative inspection routines',
      'Priority remote diagnostics for POS, ERPNext/Dolibarr, MikroTik, and NVR platforms',
      'Controlled firmware and security-patch updates across network & surveillance hardware',
      'Priority engineer dispatch scheduling across covered Kenyan corridors',
    ],
    suitableFor: 'Supermarkets, restaurants, hotels, clinics, and active commercial branches',
  },
  {
    id: 'managed',
    code: 'TIER 03',
    name: 'Managed Infrastructure Support',
    positioning: 'Comprehensive Lifecycle Stewardship',
    description:
      'End-to-end technical stewardship for multi-system sites requiring proactive health visibility, quarterly audits, change management, and dedicated SLA alignment.',
    deliverables: [
      'Continuous telemetry monitoring thresholds for critical network & solar health parameters',
      'Quarterly cross-division engineering audits (power, network, security, software backups)',
      'Structured SLA escalation workflows and spare-part readiness planning',
      'Dedicated technical account review and capacity-expansion advisory',
    ],
    suitableFor: 'Hospitals, multi-branch groups, campuses, industrial facilities & large estates',
  },
];

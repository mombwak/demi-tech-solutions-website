/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { IntegratedSolutionPackage, MaintenanceTier } from '../types.ts';

export const INTEGRATED_SOLUTIONS: IntegratedSolutionPackage[] = [
  {
    id: 'modern-smart-home',
    code: 'SOLUTION 01',
    title: 'Modern Smart Home',
    audience: 'Private Residences · Modern Villas · Gated Estates',
    headline: 'Comfort, Security & Uninterrupted Power Working as One Home Ecosystem.',
    description:
      'Combines practical smart switches, architectural lighting, keyless entry, whole-home Wi-Fi, automated gates, and reliable solar backup so you can start small or automate the entire residence.',
    includedCapabilities: [
      {
        divisionTitle: 'Smart Homes & Building Automation',
        divisionPage: 'service-smart-homes',
        scope: 'Smart switches, lighting scenes, motorised curtains, door locks & wall panels.',
      },
      {
        divisionTitle: 'Intelligent Solar & Energy Management',
        divisionPage: 'service-solar',
        scope: 'Hybrid solar inverter, LiFePO4 battery backup & essential circuit separation.',
      },
      {
        divisionTitle: 'Advanced Security & Surveillance',
        divisionPage: 'service-security',
        scope: 'Perimeter IP CCTV, video gate intercom & boundary intrusion detection.',
      },
      {
        divisionTitle: 'Electrical & Property Technology',
        divisionPage: 'service-electrical',
        scope: 'Surge protection, gate automation, security lighting & water pump control.',
      },
    ],
    configurableNote:
      'Configurable project architecture—tailored around new-build wiring or retrofit readiness following consultation.',
    ctaLabel: 'Explore Smart Home Stack',
    image: '/assets/images/division_smart_home_1794513113218.jpg',
    imageAlt: 'Modern Kenyan smart home interior with automated cove lighting and wall control panel',
    recommendedServices: [
      'Smart Homes & Building Automation',
      'Intelligent Solar & Energy Management',
      'Advanced Security & Surveillance',
      'Electrical & Property Technology',
    ],
  },
  {
    id: 'commercial-security',
    code: 'SOLUTION 02',
    title: 'Commercial Security',
    audience: 'Office Plazas · Warehouses · Yards · Schools · Clinics',
    headline: 'Layered Perimeter, Access & Video Evidence Infrastructure.',
    description:
      'Integrates commercial Hikvision/Dahua/Uniview IP CCTV, conduit protection, biometric door control, electric perimeter fencing, floodlighting, and UPS-backed NVR storage without blind spots.',
    includedCapabilities: [
      {
        divisionTitle: 'Advanced Security & Surveillance',
        divisionPage: 'service-security',
        scope: 'High-definition IP CCTV, RAID NVR storage, access control & fleet GPS monitoring.',
      },
      {
        divisionTitle: 'Electrical & Property Technology',
        divisionPage: 'service-electrical',
        scope: 'Automated entry gates, perimeter security lighting & surge-protected backup circuits.',
      },
      {
        divisionTitle: 'Enterprise Networks & Digital Infrastructure',
        divisionPage: 'service-networking',
        scope: 'Dedicated PoE switching, isolated security VLANs & encrypted remote viewing.',
      },
      {
        divisionTitle: 'Technology Sourcing & Procurement',
        divisionPage: 'service-sourcing',
        scope: 'Verified original cameras, NVR drives, electric fence energizers & gate kits.',
      },
    ],
    configurableNote:
      'Configured per perimeter risk lines, nighttime illumination zones, and retention day requirements.',
    ctaLabel: 'Explore Security Architecture',
    image: '/assets/images/security_cctv_deployment_1793582463628.jpg',
    imageAlt: 'Commercial IP CCTV installation with galvanized metallic conduit protection',
    recommendedServices: [
      'Advanced Security & Surveillance',
      'Electrical & Property Technology',
      'Enterprise Networks & Digital Infrastructure',
    ],
  },
  {
    id: 'intelligent-solar-backup',
    code: 'SOLUTION 03',
    title: 'Intelligent Solar Backup',
    audience: 'Homes · Clinics · Petrol Stations · SMEs · Cold Storage',
    headline: 'Engineered Hybrid Power & Critical-Load Resilience.',
    description:
      'Pairs measured load profiling and distribution board segregation with dependable hybrid inverters, BMS-compatible LiFePO4 batteries, surge arresters, and remote generation telemetry.',
    includedCapabilities: [
      {
        divisionTitle: 'Intelligent Solar & Energy Management',
        divisionPage: 'service-solar',
        scope: 'Load-assessed hybrid inverter, lithium storage bank & real-time energy monitoring.',
      },
      {
        divisionTitle: 'Electrical & Property Technology',
        divisionPage: 'service-electrical',
        scope: 'Critical-circuit splitting, earthing upgrades, ATS changeover & Type 1+2 SPDs.',
      },
      {
        divisionTitle: 'Enterprise Networks & Digital Infrastructure',
        divisionPage: 'service-networking',
        scope: 'Keep servers, Starlink, POS tills & NVR cameras powered cleanly through outages.',
      },
      {
        divisionTitle: 'Technology Sourcing & Procurement',
        divisionPage: 'service-sourcing',
        scope: 'Direct comparison of Essential, Recommended & Premium inverter/battery hardware.',
      },
    ],
    configurableNote:
      'Final inverter kVA, battery kWh, and expected grid savings are sized strictly after site load assessment.',
    ctaLabel: 'Assess Solar Requirements',
    image: '/assets/images/division_solar_energy_1794513113608.jpg',
    imageAlt: 'Hybrid solar inverter and rack-mounted LiFePO4 battery bank installation',
    recommendedServices: [
      'Intelligent Solar & Energy Management',
      'Electrical & Property Technology',
      'Technology Sourcing & Procurement',
    ],
  },
  {
    id: 'enterprise-networking',
    code: 'SOLUTION 04',
    title: 'Enterprise Networking',
    audience: 'Offices · Schools · Clinics · Multi-Tenant Commercial Plazas',
    headline: 'Structured Cabling, Segmented VLANs & Failover Internet Continuity.',
    description:
      'Eliminates dropped calls, POS freezes, and Wi-Fi dead zones by uniting TIA/EIA Cat6A cabling, fiber inter-floor links, MikroTik dual-WAN failover (Fiber + Starlink), and organized server racks.',
    includedCapabilities: [
      {
        divisionTitle: 'Enterprise Networks & Digital Infrastructure',
        divisionPage: 'service-networking',
        scope: 'Cat6A/Fiber cabling, MikroTik routing, managed UniFi Wi-Fi & 19-inch racks.',
      },
      {
        divisionTitle: 'Technology Sourcing & Procurement',
        divisionPage: 'service-sourcing',
        scope: 'Genuine switches, routers, Starlink kits, enterprise servers & online UPS backup.',
      },
      {
        divisionTitle: 'Advanced Security & Surveillance',
        divisionPage: 'service-security',
        scope: 'Isolated VLAN segmentation for cameras, staff laptops, medical devices & guests.',
      },
      {
        divisionTitle: 'Business Systems & Automation',
        divisionPage: 'service-business-systems',
        scope: 'Quality-of-Service prioritisation keeping cloud ERP, M-Pesa & eTIMS responsive.',
      },
    ],
    configurableNote:
      'Delivered with labeled patch ports, network maps, and optional Managed IT SLA support.',
    ctaLabel: 'Plan Network Architecture',
    image: '/assets/images/network_datacenter_racks_1793582464826.jpg',
    imageAlt: 'Structured 19-inch enterprise server cabinet with labeled patch cables and switches',
    recommendedServices: [
      'Enterprise Networks & Digital Infrastructure',
      'Technology Sourcing & Procurement',
      'Business Systems & Automation',
    ],
  },
  {
    id: 'business-automation',
    code: 'SOLUTION 05',
    title: 'Business Automation',
    audience: 'Supermarkets · Pharmacies · Restaurants · Clinics · Wholesalers',
    headline: 'POS, Inventory, M-Pesa, KRA eTIMS & ERP Workflows in One Ledger.',
    description:
      'Replaces fragmented spreadsheets with cohesive POS terminals, ERPNext or Dolibarr accounting, hospital workflows, automated M-Pesa reconciliation, eTIMS invoicing, and cashier training.',
    includedCapabilities: [
      {
        divisionTitle: 'Business Systems & Automation',
        divisionPage: 'service-business-systems',
        scope: 'ERPNext/Dolibarr setup, POS, KRA eTIMS, M-Pesa APIs & clinic/hospital systems.',
      },
      {
        divisionTitle: 'Technology Sourcing & Procurement',
        divisionPage: 'service-sourcing',
        scope: 'Touchscreen POS terminals, thermal receipt printers, scanners & backup UPS units.',
      },
      {
        divisionTitle: 'Enterprise Networks & Digital Infrastructure',
        divisionPage: 'service-networking',
        scope: 'Stable wired POS counters & multi-ISP failover preventing checkout downtime.',
      },
      {
        divisionTitle: 'Advanced Security & Surveillance',
        divisionPage: 'service-security',
        scope: 'High-definition cameras aligned cleanly over cash drawers and storeroom doors.',
      },
    ],
    configurableNote:
      'Scope covers workflow assessment, third-party platform configuration, hardware, training, and ongoing support.',
    ctaLabel: 'Book Business Systems Review',
    image: '/assets/images/pos_retail_automation_1793582465220.jpg',
    imageAlt: 'Modern Kenyan commercial POS workstation and thermal printing setup',
    recommendedServices: [
      'Business Systems & Automation',
      'Technology Sourcing & Procurement',
      'Enterprise Networks & Digital Infrastructure',
    ],
  },
  {
    id: 'hospitality-technology',
    code: 'SOLUTION 06',
    title: 'Hospitality Technology',
    audience: 'Hotels · Lakefront Resorts · Boutique Lodges · Conference Venues',
    headline: 'Seamless Guest Experience Paired with Tight Back-of-House Accountability.',
    description:
      'Brings fast multi-zone guest Wi-Fi, restaurant & bar POS with kitchen order printing, room access readiness, perimeter CCTV, and quiet hybrid solar backup into one coordinated hospitality stack.',
    includedCapabilities: [
      {
        divisionTitle: 'Enterprise Networks & Digital Infrastructure',
        divisionPage: 'service-networking',
        scope: 'Seamless campus Wi-Fi across rooms and gardens, guest portals & staff VLANs.',
      },
      {
        divisionTitle: 'Business Systems & Automation',
        divisionPage: 'service-business-systems',
        scope: 'Restaurant POS, kitchen printing, stock depletion, M-Pesa & KRA eTIMS workflows.',
      },
      {
        divisionTitle: 'Smart Homes & Building Automation',
        divisionPage: 'service-smart-homes',
        scope: 'Energy-conscious room lighting, corridor automation & smart keyless guest entry.',
      },
      {
        divisionTitle: 'Intelligent Solar & Energy Management',
        divisionPage: 'service-solar',
        scope: 'Silent solar hybrid backup replacing noisy night generator hours across lodges.',
      },
    ],
    configurableNote:
      'Configurable by room count, chalet spread, dining outlets, and existing cabling infrastructure.',
    ctaLabel: 'Plan Hospitality Infrastructure',
    image: '/assets/images/hero_smart_estate_1794513112817.jpg',
    imageAlt: 'Contemporary hotel and hospitality property with solar arrays and architectural exterior lighting',
    recommendedServices: [
      'Enterprise Networks & Digital Infrastructure',
      'Business Systems & Automation',
      'Smart Homes & Building Automation',
      'Intelligent Solar & Energy Management',
    ],
  },
];

export const MAINTENANCE_TIERS: MaintenanceTier[] = [
  {
    id: 'essential',
    code: 'RETAINER 01',
    name: 'Essential Preventative Care',
    positioning: 'Quarterly Physical Health Checks',
    startingMonthlyPrice: 'Starting from KES 7,500 / month',
    responseWindow: 'Next-Business-Day Remote Desk · Quarterly On-Site Visit',
    description:
      'Catch dust buildup, overheating inverters, failing CCTV hard drives, and loose electrical terminals before they shut down your premises or lose vital evidence.',
    deliverables: [
      'Quarterly on-site inspection of CCTV cameras, NVR/DVR recording retention & weatherproof conduit seals',
      'Solar hybrid inverter fault-log review, battery terminal torque checks & PV panel clean-readiness inspection',
      'Network rack dust clearance, UPS battery runtime check & router configuration backup snapshot',
      'Written engineering health report flagging worn parts before failure',
    ],
    suitableFor: 'Residential estates, pharmacies, standalone retail shops & offices',
  },
  {
    id: 'priority',
    code: 'RETAINER 02',
    name: 'Business Continuity & Monitoring SLA',
    positioning: 'Most Popular · Monthly + Remote Alerts',
    startingMonthlyPrice: 'Starting from KES 18,500 / month',
    responseWindow: 'Priority 4-Hour Remote Diagnostics · Scheduled Site Dispatch',
    description:
      'Active monitoring and faster response for revenue-critical SMEs that cannot afford dead checkout tills, offline cameras, or stalled internet during trading hours.',
    deliverables: [
      'Monthly preventative site visits plus automated health alerting on NVR offline, WAN failover & battery thresholds',
      'Priority remote troubleshooting for POS counters, ERPNext/Dolibarr, MikroTik failover & M-Pesa/eTIMS links',
      'Controlled security firmware patches and verified weekly off-site database backups',
      'Priority engineer dispatch across Kisumu, Western Kenya, Nairobi & regional commercial routes',
    ],
    suitableFor: 'Supermarkets, busy restaurants, clinics, hotels & commercial plazas',
  },
  {
    id: 'managed',
    code: 'RETAINER 03',
    name: 'Enterprise Multi-Site Managed Retainer',
    positioning: 'Dedicated Telemetry & Cross-Branch SLA',
    startingMonthlyPrice: 'Starting from KES 45,000 / month',
    responseWindow: 'Direct WhatsApp Engineering Escalation · SLA Credits',
    description:
      'Comprehensive infrastructure stewardship across multiple branches or large facilities uniting security, hybrid solar, networks, ERPNext servers, and SQL/Metabase BI uptime.',
    deliverables: [
      'Continuous telemetry monitoring dashboards across multi-branch routers, solar inverters, servers & NVR arrays',
      'Quarterly full-stack engineering audits (power quality, surge protection, VLAN security & DB backups)',
      'Custom SLA response commitments, loaner/spare readiness planning & priority WhatsApp desk',
      'Quarterly management briefing on capacity, Metabase BI tuning & expansion planning',
    ],
    suitableFor: 'Hospitals, supermarket chains, distributors, schools, hotels & industrial yards',
  },
];

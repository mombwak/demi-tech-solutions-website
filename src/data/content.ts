/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ProjectItem, InsightArticle } from '../types.ts';

export const COMPANY_INFO = {
  name: 'DEMI TECH SOLUTIONS',
  tagline: 'ENGINEERING INTELLIGENT ENVIRONMENTS.',
  subTagline: 'Security · Energy · Smart Automation · Enterprise Networks · Business Systems',
  description:
    'Demi Tech Solutions designs, integrates, deploys, and maintains intelligent technology infrastructure for residential, commercial, hospitality, and institutional environments across Kenya.',
  extendedDescription:
    'Operating remotely with coordinated field engineering teams out of Kisumu, we serve Kisumu and Western Kenya alongside Nairobi and major commercial centres nationwide.',
  location: 'Kisumu, Kenya',
  primaryMarket: 'Kisumu & Western Kenya (Kakamega, Bungoma, Busia, Siaya, Homa Bay, Vihiga, Migori)',
  secondaryMarket: 'Nairobi & Major Kenyan Commercial Centres',
  phone: '+254 703 293201',
  phoneRaw: '254703293201',
  email: 'info@demitechsolutions.com',
  website: 'www.demitechsolutions.com',
  whatsappPrefilledMessage:
    'Hello Demi Tech Solutions, I would like to discuss a technology infrastructure project or engineering consultation.',
  whatsappUrl:
    'https://wa.me/254703293201?text=Hello%20Demi%20Tech%20Solutions%2C%20I%20would%20like%20to%20discuss%20a%20technology%20infrastructure%20project%20or%20engineering%20consultation.',
  consultationFeeRemote: 2000,
  consultationFeeLocal: 5000,
  consultationFeeRegional: 5000,
  mpesaTillNumber: '5829259',
  operatingModel: 'Remote-First · Field-Dispatched · By Scheduled Appointment',
  operatingNotice:
    'Demi Tech Solutions operates remotely and coordinates deployments via scheduled engineering consultations and field dispatches. We do not maintain a walk-in retail counter or public showroom.',
  serviceCoverageNotice:
    'Serving Kisumu, Western Kenya, Nairobi, and major commercial centres across Kenya subject to project scope and scheduling.',
};

export const WHY_US_REASONS = [
  {
    number: '01',
    title: 'Engineering-Led Approach',
    description:
      'Projects begin with technical assessment—evaluating electrical loads, cabling pathways, network topology, and security sightlines before selecting hardware.',
  },
  {
    number: '02',
    title: 'Integrated Multi-System Design',
    description:
      'Power, smart controls, security, networks, and business software depend on one another. Designing them as one coherent stack eliminates gaps between separate contractors.',
  },
  {
    number: '03',
    title: 'Quality-Focused Equipment Selection',
    description:
      'We specify dependable, field-proven commercial hardware and open-architecture software platforms selected for serviceability and longevity in Kenyan operating environments.',
  },
  {
    number: '04',
    title: 'Clean, Documented Execution',
    description:
      'We prioritise tidy conduit runs, structured rack dressing, port labeling, circuit separation, and handover documentation so every system stays maintainable.',
  },
  {
    number: '05',
    title: 'Scalable Infrastructure',
    description:
      'Architectures are planned with expansion headroom—from extra solar battery capacity and camera zones to additional retail branches or smart rooms.',
  },
  {
    number: '06',
    title: 'Lifecycle Support & Accountability',
    description:
      'Support continues after commissioning through structured maintenance tiers, firmware hygiene, and responsive technical troubleshooting.',
  },
];

export const HOW_WE_WORK_STAGES = [
  {
    stage: '01',
    title: 'Initial Consultation',
    description:
      'Share your property goals, operational challenges, location, and timeline through our structured enquiry desk or scheduled remote consultation.',
  },
  {
    stage: '02',
    title: 'Technical Assessment',
    description:
      'Where site complexity warrants, an engineer conducts an on-site survey assessing cable routes, signal coverage, security perimeter lines, and electrical load conditions.',
  },
  {
    stage: '03',
    title: 'System Design & Proposal',
    description:
      'Receive a transparent architectural specification, Bill of Quantities (BOQ), clear scope boundaries, hardware schedules, and realistic project milestones.',
  },
  {
    stage: '04',
    title: 'Implementation & Commissioning',
    description:
      'Coordinated deployment, tidy cabling and mounting, strict testing, system configuration, staff/owner handover training, and as-built documentation.',
  },
  {
    stage: '05',
    title: 'Ongoing Support',
    description:
      'Optional preventative maintenance and technical SLA coverage to keep energy, security, networks, and business systems dependable over the long term.',
  },
];

/**
 * Honest Demonstration & Capabilities Showcase Framework.
 * Note: Clearly labelled as 'Demonstration Architecture' blueprints—not fabricated completed client contracts.
 * Administrators can publish authorized 'Verified Completed Project' records via the Admin Portal.
 */
export const SHOWCASE_PROJECTS: ProjectItem[] = [
  {
    id: 'arch-solar-res',
    title: 'Hybrid Solar + Critical-Circuit Residence Architecture',
    category: 'Solar & Energy Management',
    recordType: 'Demonstration Architecture',
    location: 'Residential Estates — Kisumu & Western Corridor',
    clientType: 'Private Residence / Gated Estate Blueprint',
    challenge:
      'Frequent voltage sags and extended grid outages interrupt remote work internet, security NVR recording, gate automation, and refrigeration.',
    solution:
      'Hybrid inverter coupled with LiFePO4 lithium battery storage, dedicated critical-load sub-distribution board, Type 1+2 surge protection, and remote battery telemetry.',
    specifications: [
      'Load-profiled hybrid solar inverter architecture',
      'Modular LiFePO4 battery bank with BMS telemetry',
      'Clean DC/AC isolators & Type 1+2 Surge Protection',
      'Segregated essential circuit wiring',
    ],
    outcome:
      'Blueprint capability ready for custom site sizing following residential load assessment.',
    image: '/assets/images/division_solar_energy_1794513113608.jpg',
    year: 'Reference Spec',
  },
  {
    id: 'arch-smart-villa',
    title: 'Whole-Residence Smart Lighting, Access & Control Stack',
    category: 'Smart Homes & Automation',
    recordType: 'Demonstration Architecture',
    location: 'Modern Residential & Serviced Villa Builds',
    clientType: 'Smart Home Reference Configuration',
    challenge:
      'Disconnected Wi-Fi bulbs and fragmented mobile apps stop functioning reliably when internet fluctuates or switches are operated by guests and domestic staff.',
    solution:
      'Local-first smart wall switching, motorised curtain integration, sleek wall control touch panels, and automated gate/intercom arrival coordination.',
    specifications: [
      'Centralised wall touch panel + unified mobile app',
      'Hardwired local switching resilience',
      'Dusk-to-dawn exterior security lighting automation',
      'Dedicated smart-device VLAN on enterprise Wi-Fi',
    ],
    outcome:
      'Configurable into Essentials, Premium, or Complete Smart Residence scopes upon architectural plan review.',
    image: '/assets/images/division_smart_home_1794513113218.jpg',
    year: 'Reference Spec',
  },
  {
    id: 'arch-comm-sec',
    title: 'Multi-Zone Commercial IP Surveillance & Access Governance',
    category: 'Security & Surveillance',
    recordType: 'Demonstration Architecture',
    location: 'Commercial Plazas, Yards & Hospitality Facilities',
    clientType: 'Commercial Property Security Blueprint',
    challenge:
      'Standard analog cameras installed without conduit protection or UPS backup create blind spots, tamper vulnerabilities, and lost footage during blackouts.',
    solution:
      'Conduit-protected PoE IP cameras across entries and perimeters, segregated security VLAN, RAID NVR storage with UPS power, and biometric/RFID door governance.',
    specifications: [
      'Conduit-protected outdoor IP67 surveillance runs',
      'Segregated security switching & UPS protection',
      'Biometric / card access & gate intercom workflows',
      'Configurable retention & remote encrypted viewing',
    ],
    outcome:
      'Engineered per facility risk layout without unrealistic automation claims.',
    image: '/assets/images/security_cctv_deployment_1793582463628.jpg',
    year: 'Reference Spec',
  },
  {
    id: 'arch-hosp-net',
    title: 'Campus Wi-Fi, Fiber Backbone & Clinic Network Segmentation',
    category: 'Enterprise Networks',
    recordType: 'Demonstration Architecture',
    location: 'Clinics, Hotels & Office Buildings Nationwide',
    clientType: 'Hospitality & Institutional Infrastructure Blueprint',
    challenge:
      'Consumer routers and unlabelled cable tangles drop clinic records, delay hospitality checkouts, and expose business devices on shared guest Wi-Fi.',
    solution:
      'TIA/EIA structured Cat6A cabling and fiber links terminating in labeled 19-inch racks, MikroTik multi-WAN failover (Fiber + Starlink), and isolated guest/operations Wi-Fi VLANs.',
    specifications: [
      'Combed, tested & port-labeled structured cabling',
      'Isolated Staff, Guest, POS & Security VLANs',
      'Multi-WAN automatic internet failover',
      'Rackmount online UPS conditioning',
    ],
    outcome:
      'Delivers traceable, maintainable network infrastructure documented at commissioning.',
    image: '/assets/images/network_datacenter_racks_1793582464826.jpg',
    year: 'Reference Spec',
  },
  {
    id: 'arch-retail-erp',
    title: 'Integrated POS, KRA eTIMS, M-Pesa & ERPNext Retail Stack',
    category: 'Business Systems & Automation',
    recordType: 'Demonstration Architecture',
    location: 'Retail Stores, Pharmacies, Restaurants & Distributors',
    clientType: 'Commercial Operations Blueprint',
    challenge:
      'Manual cashbooks and disconnected tills lead to inventory leakage, slow M-Pesa confirmation, and compliance friction under eTIMS mandates.',
    solution:
      'Implementation and training around ERPNext or Dolibarr coupled with fast POS stations, M-Pesa reconciliation workflows, and automated eTIMS invoicing.',
    specifications: [
      'Configured POS terminals & thermal printing stations',
      'ERPNext / Dolibarr inventory & multi-branch accounting',
      'KRA eTIMS API & M-Pesa reconciliation workflows',
      'Role-based cashier audit logs & staff training',
    ],
    outcome:
      'Implemented cleanly with clear third-party licensing transparency and ongoing support options.',
    image: '/assets/images/pos_retail_automation_1793582465220.jpg',
    year: 'Reference Spec',
  },
  {
    id: 'arch-elec-db',
    title: 'Clean Distribution Board, Surge & Gate Automation Bay',
    category: 'Electrical & Property Tech',
    recordType: 'Demonstration Architecture',
    location: 'Commercial & High-Value Residential Builds',
    clientType: 'Electrical & Property Technology Blueprint',
    challenge:
      'Unlabelled circuits, inadequate earthing, and missing surge arresters repeatedly damage inverters, automated gates, and IT equipment during storms.',
    solution:
      'Licensed electrical execution separating essential backup circuits, fitting Type 1+2 surge protection, verified earthing, generator changeover, and automated gate/water controls.',
    specifications: [
      'Clean DIN-rail distribution board & circuit legend',
      'Layered Type 1+2 surge & lightning protection',
      'Distinct LV control vs mains power separation',
      'Automated gate motor & tank level integration',
    ],
    outcome:
      'Regulated mains electrical stages coordinated through appropriately licensed electrical personnel.',
    image: '/assets/images/division_electrical_tech_1794513114834.jpg',
    year: 'Reference Spec',
  },
];

export const INSIGHTS_ARTICLES: InsightArticle[] = [
  {
    id: 'article-solar-sizing',
    title: 'Why Proper Load Profiling Matters Before Buying a Solar Backup System in Kenya',
    category: 'Solar & Energy',
    readTime: '6 min read',
    date: 'Technical Advisory',
    summary:
      'An engineering explanation of why guessing inverter wattage without measuring surge currents, nighttime autonomy, and essential circuit separation causes premature battery stress.',
    author: 'Demi Tech Energy Engineering',
    content: [
      'Many property owners purchase solar inverters based on rough bedroom counts or headline wattage numbers rather than actual load profiles. In practice, inductive loads such as borehole pumps, compressors, and hair dryers create high startup surge currents that trip undersized inverters or drain batteries unexpectedly.',
      'Before specifying inverter size or LiFePO4 battery capacity, an engineering assessment separates essential backup loads (lighting, Wi-Fi routers, NVR security, refrigeration, POS) from non-essential heavy heating loads via clean distribution board partitioning.',
      'Combining accurate load profiling with remote inverter telemetry lets homeowners and business managers view real generation and consumption patterns instead of guessing autonomy during overcast days.',
    ],
    keyTakeaways: [
      'Start with measured wattage and runtime requirements—never generic package guesswork',
      'Segregate critical loads in the distribution board for predictable battery backup hours',
      'Pair DC/AC isolators, earthing, and surge protection with every hybrid inverter installation',
    ],
  },
  {
    id: 'article-smart-home-wiring',
    title: 'Wiring a Smart-Ready Home in Kenya: First-Fix Considerations for Architects & Owners',
    category: 'Smart Buildings',
    readTime: '7 min read',
    date: 'Technical Advisory',
    summary:
      'Planning neutral conductors, deep back-boxes, curtain motor power points, and Cat6A runs during construction prevents costly chasing and fragile Wi-Fi workarounds later.',
    author: 'Demi Tech Automation Systems',
    content: [
      'Reliable home automation is decided long before wall switches are mounted. Deep mounting boxes, neutral conductors at switch drops, power points near window pelmets for motorised curtains, and wired ethernet runs for wall touch panels and ceiling access points dramatically improve stability.',
      'Rather than forcing dozens of smart switches onto overloaded consumer Wi-Fi routers, clean residential architecture dedicates an isolated network VLAN and ceiling-mounted access points while preserving local physical switch operation even when internet drops.',
    ],
    keyTakeaways: [
      'Include automation and network planning during architectural MEP and first-fix stages',
      'Prioritise local switching resilience over cloud-only smart gadgets',
      'Keep structured Cat6A runs behind walls for cameras, intercoms, gates, and Wi-Fi access points',
    ],
  },
  {
    id: 'article-etims-erp',
    title: 'Implementing POS, M-Pesa & KRA eTIMS Integration in Kenyan Retail & Hospitality',
    category: 'Business Automation',
    readTime: '6 min read',
    date: 'Technical Advisory',
    summary:
      'Architectural considerations for linking Point of Sale workstations, open-standard ERPs like ERPNext or Dolibarr, M-Pesa verification, and KRA eTIMS invoice signing.',
    author: 'Demi Tech Business Systems',
    content: [
      'Manual duplicate entry between cash tills, mobile money statements, and statutory tax portals creates reconciliation gaps and slow customer queues. Integrating Point of Sale workflows directly with inventory ledgers and tax signing pipelines streamlines daily closing.',
      'Equally important is local continuity: retail and restaurant systems should queue transactions gracefully during brief connectivity dips and restore synchronization automatically without stalling checkout counters.',
    ],
    keyTakeaways: [
      'Align cashier workflows, M-Pesa reconciliation, and stock deductions inside one database',
      'Clarify software licensing and data ownership clearly before deployment',
      'Plan staff training and UPS/network backup alongside software installation',
    ],
  },
  {
    id: 'article-surge-protection',
    title: 'Separating Low-Voltage Technology & Mains Electrical Safety in Commercial Buildings',
    category: 'Electrical Engineering',
    readTime: '5 min read',
    date: 'Technical Advisory',
    summary:
      'Why separating extra-low-voltage data/CCTV paths from mains electrical circuits, backed by licensed electrical execution and surge protection, protects sensitive electronics.',
    author: 'Demi Tech Infrastructure Team',
    content: [
      'Installing data cables inside shared mains conduits or bypassing proper Type 1 + Type 2 surge protection exposes PoE switches, surveillance NVRs, and hybrid inverters to induced noise and lightning transients.',
      'Regulated mains electrical distribution, earthing improvements, and changeover panels should always be performed by appropriately licensed electrical personnel cleanly coordinated with low-voltage technology integrators.',
    ],
    keyTakeaways: [
      'Keep data/CCTV pathways physically isolated from high-voltage power conductors',
      'Protect server racks, inverters, and gates with properly earthed surge arresters',
      'Verify regulated electrical scopes are carried out by appropriately licensed personnel',
    ],
  },
];

export const KENYA_COUNTIES = [
  'Kisumu',
  'Kakamega',
  'Bungoma',
  'Busia',
  'Siaya',
  'Homa Bay',
  'Vihiga',
  'Migori',
  'Kisii',
  'Nyamira',
  'Uasin Gishu (Eldoret)',
  'Nairobi',
  'Mombasa',
  'Nakuru',
  'Kiambu',
  'Kericho',
  'Bomet',
  'Nandi',
  'Trans Nzoia',
  'Nyeri',
  'Machakos',
  'Kajiado',
  'Other Kenyan County',
];

export const TECHNICIAN_SPECIALISATIONS = [
  'Solar Hybrid & Battery Storage Installation',
  'Smart Home & Building Automation',
  'CCTV, IP Surveillance & Access Control',
  'Electric Fencing & Automated Gate Systems',
  'Structured Cabling, Fiber & MikroTik / UniFi',
  'POS Hardware & Business Systems Support',
  'Licensed Electrical Distribution & Surge Protection',
  'GPS Vehicle Tracking & Telematics',
];

export const COMMON_BRANDS = [
  'Hikvision',
  'Dahua',
  'Nemtek',
  'Deye / Sunsynk',
  'Dyness / Pylontech',
  'MikroTik',
  'Ubiquiti UniFi',
  'Centurion / BFT Gates',
  'ERPNext / Dolibarr',
  'APC / Schneider Electric',
];

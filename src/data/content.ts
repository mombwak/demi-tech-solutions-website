/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ProjectItem, InsightArticle, DigitalFieldGuide } from '../types.ts';

export const COMPANY_INFO = {
  name: 'DEMI TECH SOLUTIONS',
  tagline: 'ENGINEERING INTELLIGENT ENVIRONMENTS',
  primarySlogan:
    'Technology That Protects. Systems That Perform. Solutions That Grow With You.',
  subTagline:
    'Security & Surveillance · Solar Energy · Smart Automation · Enterprise Networks · Business Systems · Electrical Tech',
  description:
    'Demi Tech Solutions designs, integrates and supports intelligent security, energy, networking and business automation systems for homes and businesses across Kenya.',
  extendedDescription:
    'Operating remotely with coordinated field engineering teams out of Kisumu, we serve Kisumu, Siaya, Busia, Vihiga, Homa Bay, Oyugis, and Western Kenya alongside Nairobi and major commercial centres nationwide.',
  location: 'Kisumu, Kenya',
  primaryMarket: 'Kisumu, Siaya, Busia, Vihiga, Homa Bay, Oyugis & Western Kenya',
  secondaryMarket: 'Nairobi & Major Commercial Centres Across Kenya',
  phone: '+254 703 293 201',
  phoneRaw: '254703293201',
  email: 'info@demitechsolutions.com',
  website: 'https://demitechsolutions.com',
  whatsappPrefilledMessage:
    'Hello Demi Tech Solutions. I would like to discuss a technology solution for my home or business.',
  whatsappUrl:
    'https://wa.me/254703293201?text=Hello%20Demi%20Tech%20Solutions.%20I%20would%20like%20to%20discuss%20a%20technology%20solution%20for%20my%20home%20or%20business.',
  consultationFeeRemote: 2000,
  consultationFeeLocal: 5000,
  consultationFeeRegional: 5000,
  mpesaTillNumber: '5829259',
  operatingModel: 'Remote-First · Field-Dispatched · By Scheduled Appointment',
  operatingNotice:
    'Demi Tech Solutions operates remotely, coordinates consultations, and dispatches technical personnel for scheduled site assessments and installations. We do not operate a walk-in office or showroom.',
  serviceCoverageNotice:
    'Serving Kisumu, Siaya, Busia, Vihiga, Homa Bay, Oyugis, Western Kenya, Nairobi, and clients across Kenya.',
};

export const SERVICE_WHATSAPP_MESSAGES = {
  cctv: 'Hello Demi Tech Solutions. I am interested in CCTV installation. Kindly assist me with a consultation and quotation.',
  solar: 'Hello Demi Tech Solutions. I am interested in a solar installation. I would like to discuss my requirements.',
  erp: 'Hello Demi Tech Solutions. I am interested in implementing a business management system for my company.',
  networking: 'Hello Demi Tech Solutions. I need assistance with network infrastructure and connectivity.',
  smartHomes: 'Hello Demi Tech Solutions. I am interested in smart home or building automation solutions. Kindly assist me with a consultation.',
  electrical: 'Hello Demi Tech Solutions. I need assistance with electrical infrastructure, surge protection, or property technology integration.',
  sourcing: 'Hello Demi Tech Solutions. I need help sourcing genuine technology equipment and comparing options.',
};

export function buildWhatsappUrl(message: string): string {
  return `https://wa.me/${COMPANY_INFO.phoneRaw}?text=${encodeURIComponent(message)}`;
}

export function getDivisionWhatsappUrl(divisionId: string, fallbackTitle?: string): string {
  switch (divisionId) {
    case 'advanced-security':
      return buildWhatsappUrl(SERVICE_WHATSAPP_MESSAGES.cctv);
    case 'solar-energy-management':
      return buildWhatsappUrl(SERVICE_WHATSAPP_MESSAGES.solar);
    case 'business-systems-automation':
    case 'erpnext-configuration-support':
    case 'sql-database-metabase-bi':
      return buildWhatsappUrl(SERVICE_WHATSAPP_MESSAGES.erp);
    case 'enterprise-networking':
      return buildWhatsappUrl(SERVICE_WHATSAPP_MESSAGES.networking);
    case 'smart-homes-automation':
      return buildWhatsappUrl(SERVICE_WHATSAPP_MESSAGES.smartHomes);
    case 'electrical-property-technology':
      return buildWhatsappUrl(SERVICE_WHATSAPP_MESSAGES.electrical);
    case 'technology-sourcing':
      return buildWhatsappUrl(SERVICE_WHATSAPP_MESSAGES.sourcing);
    default:
      return buildWhatsappUrl(
        `Hello Demi Tech Solutions. I would like to discuss ${fallbackTitle || 'a technology project'}.`
      );
  }
}

export const COMPANY_MISSION_VISION = {
  mission: {
    code: '01 / OUR MISSION',
    title: 'Practical Engineering. Reliable Execution.',
    statement:
      'To deliver reliable, well-engineered POS systems, CCTV surveillance, security installations, solar energy, smart automation, enterprise networks, and equipment sourcing solutions that help homes and organisations across Kenya operate securely, efficiently, and without unnecessary guesswork.',
    detail:
      'From accurate technical consultations and authentic hardware specification to clean installation and responsive after-sales support, we make dependable infrastructure accessible for every client environment.',
  },
  vision: {
    code: '02 / OUR VISION',
    title: 'Integrated Environments Built to Endure.',
    statement:
      'To be a trusted benchmark across Kenya and East Africa for unified intelligent environments—where POS business systems, CCTV surveillance, security installations, power, connectivity, and smart automation work together cleanly as one resilient system.',
    detail:
      'Growing sustainably from Kisumu and Western Kenya into Nairobi and regional commercial centres through engineering integrity, open standards, and lasting client partnerships.',
  },
};

export const DIRECTORS_STATEMENT = {
  eyebrow: "Director's Statement",
  headline: 'BUILDING TECHNOLOGY SYSTEMS THAT OUTLAST SHORTCUTS.',
  leadQuote:
    '“Too many property owners and growing businesses invest heavily in technology only to be let down by fragmented contractors, mismatched components, unverified hardware, and installations with no long-term support.”',
  paragraphs: [
    'Demi Tech Solutions was founded to replace guesswork and short-term fixes with disciplined systems engineering. Whether deploying retail and restaurant POS systems with M-Pesa and KRA eTIMS, installing commercial CCTV surveillance and complete security installations—from biometric access control and electric perimeter fencing to alarms and video intercoms—sizing hybrid solar backup banks, or architecting enterprise networks and hardware sourcing, every recommendation begins with your operational reality.',
    'Our commitment to every client is direct: honest engineering guidance before any spend, clear written quotations separated from hidden markups, neat installation standards aligned safely with licensed electrical execution where regulated works apply, and responsive support long after project handover.',
    'As homes, hospitality developments, medical clinics, schools, and enterprises across Kenya adopt smarter infrastructure, our focus remains clear—bringing together the right technology, the right engineering, and the right support so critical systems run smoothly day after day.',
  ],
  pillars: [
    {
      label: 'Engineering Before Sales',
      note: 'Needs analysis, load math, and compatibility verification precede equipment recommendations.',
    },
    {
      label: 'Authenticity & Clarity',
      note: 'Genuine manufacturer-backed hardware specs and transparent project Bills of Quantities.',
    },
    {
      label: 'Single-Point Accountability',
      note: 'Coordinated commissioning documentation, staff orientation, and structured support.',
    },
  ],
  signOffName: 'Michael Ombwak',
  signOffTitle: 'Founder & Director',
  signOffOrganization: 'Demi Tech Solutions · Kisumu, Kenya',
};

export const WHY_US_REASONS = [
  {
    number: '01',
    title: 'Integrated Technology',
    description:
      'We connect security, infrastructure, energy and business systems into practical solutions that operate cohesively instead of fragmented vendor silos.',
  },
  {
    number: '02',
    title: 'Engineering-Led Approach',
    description:
      'Our recommendations are based on operational requirements and technical suitability—starting from load profiles, network topology, and security sightlines.',
  },
  {
    number: '03',
    title: 'Professional Implementation',
    description:
      'We coordinate assessment, supply, installation, configuration and handover with tidy conduit runs, labeled cabling, and transparent written quotations.',
  },
  {
    number: '04',
    title: 'Ongoing Technical Support',
    description:
      'We help maintain, troubleshoot and improve deployed systems through clear documentation, user training, and structured maintenance agreements.',
  },
];

export const HOW_WE_WORK_STAGES = [
  {
    stage: '01',
    title: 'Understand your requirements',
    description:
      'Share your property goals, operational bottlenecks, equipment needs, location, and budget through our consultation desk or WhatsApp without needing technical jargon.',
  },
  {
    stage: '02',
    title: 'Evaluate the technical options',
    description:
      'Our team reviews compatibility, site conditions, backup autonomy, or network capacity—and compares suitable hardware/software options before recommending a direction.',
  },
  {
    stage: '03',
    title: 'Recommend and implement the right solution',
    description:
      'You receive a clear written specification and transparent quotation covering authentic hardware, clean installation, configuration, and practical staff training.',
  },
  {
    stage: '04',
    title: 'Support and maintain the system',
    description:
      'After commissioning or procurement delivery, we provide structured technical support, firmware hygiene, warranty assistance, and optional ongoing maintenance.',
  },
];

export interface CustomerNeedScenario {
  id: string;
  statement: string;
  context: string;
  targetPage:
    | 'service-security'
    | 'service-solar'
    | 'service-smart-homes'
    | 'service-business-systems'
    | 'service-networking'
    | 'service-sourcing';
  actionLabel: string;
  preselectedCategory?: string;
}

export const TELL_US_WHAT_YOU_NEED: CustomerNeedScenario[] = [
  {
    id: 'need-cctv',
    statement: '“I need CCTV surveillance or security installations for my premises.”',
    context: 'We assess gate angles, night visibility, access control, electric fencing, alarms, and NVR storage before recommending hardware.',
    targetPage: 'service-security',
    actionLabel: 'Explore CCTV & Security Installations',
  },
  {
    id: 'need-backup-power',
    statement: '“I need reliable backup power for my home or business.”',
    context: 'We measure essential loads and blackout duration to size the right hybrid inverter and lithium battery bank.',
    targetPage: 'service-solar',
    actionLabel: 'Explore Solar & Power Backup',
  },
  {
    id: 'need-smart-home',
    statement: '“I want to automate my home.”',
    context: 'Start with smart switches, keyless locks, and exterior lighting today and expand gradually at your own pace.',
    targetPage: 'service-smart-homes',
    actionLabel: 'Explore Smart Homes',
  },
  {
    id: 'need-pos-erp',
    statement: '“My business needs a reliable POS system, stock control & M-Pesa.”',
    context: 'Deploy retail & restaurant POS systems, thermal hardware, M-Pesa reconciliation, KRA eTIMS invoicing, and ERPNext/Dolibarr workflows.',
    targetPage: 'service-business-systems',
    actionLabel: 'Explore POS & Business Systems',
  },
  {
    id: 'need-computers',
    statement: '“I need reliable office computers.”',
    context: 'We specify and source genuine laptops, business desktops, workstations, and UPS protection matched to workload.',
    targetPage: 'service-sourcing',
    actionLabel: 'Source Office Computers',
    preselectedCategory: 'Laptops and desktop computers',
  },
  {
    id: 'need-internet',
    statement: '“I need better internet coverage across my property.”',
    context: 'Eliminate dead zones with Starlink failover, MikroTik routing, structured Cat6A cabling, and enterprise Wi-Fi.',
    targetPage: 'service-networking',
    actionLabel: 'Explore Networking & IT',
  },
  {
    id: 'need-sourcing',
    statement: '“I want someone to source the right equipment for me.”',
    context: 'Compare Essential, Recommended, and Premium authentic hardware quotes transparently without supplier guesswork.',
    targetPage: 'service-sourcing',
    actionLabel: 'Go to Technology Sourcing',
  },
];

export interface SourcingEquipmentCategory {
  id: string;
  number: string;
  title: string;
  summary: string;
  examples: string;
}

export const SOURCING_EQUIPMENT_CATEGORIES: SourcingEquipmentCategory[] = [
  {
    id: 'src-cctv',
    number: '01',
    title: 'CCTV cameras and surveillance systems',
    summary: 'IP & analogue turret, bullet, PTZ cameras, PoE NVR/DVR units, and surveillance hard drives.',
    examples: 'Hikvision, Dahua, Uniview, WD Purple storage',
  },
  {
    id: 'src-computers',
    number: '02',
    title: 'Laptops and desktop computers',
    summary: 'Durable commercial laptops, all-in-one counters, and reliable office desktops sized for real software workloads.',
    examples: 'Accounting, design, reception, retail & remote work fleet',
  },
  {
    id: 'src-servers',
    number: '03',
    title: 'Workstations and servers',
    summary: 'High-memory engineering workstations, ERP hosts, clinic servers, RAID storage, and cabinet mounts.',
    examples: 'CAD/BIM workstations, local ERPNext & HMIS servers',
  },
  {
    id: 'src-inverters',
    number: '04',
    title: 'Solar inverters',
    summary: 'Single-phase and three-phase pure sine-wave hybrid and off-grid solar inverters matched cleanly to your loads.',
    examples: 'Residential backup, clinic, lodge & commercial hybrid',
  },
  {
    id: 'src-batteries',
    number: '05',
    title: 'Lithium batteries',
    summary: 'Wall-mount and rack-mount LiFePO4 battery modules verified for inverter BMS compatibility and cycle longevity.',
    examples: 'Low-voltage & high-voltage lithium energy storage banks',
  },
  {
    id: 'src-networking',
    number: '06',
    title: 'Networking equipment',
    summary: 'Managed PoE switches, Cat6/Cat6A boxes, patch panels, fiber transceivers, and 19-inch cabinets.',
    examples: 'Structured campus, office & hospitality LAN backbones',
  },
  {
    id: 'src-wifi',
    number: '07',
    title: 'Routers and enterprise Wi-Fi',
    summary: 'MikroTik business gateways, Starlink kits/mounts, dual-WAN routers, and ceiling/outdoor access points.',
    examples: 'Multi-ISP failover & seamless whole-property Wi-Fi',
  },
  {
    id: 'src-printers',
    number: '08',
    title: 'Printers and office equipment',
    summary: 'Heavy-duty mono/colour laser printers, eco-tank MFPs, network scanners, and conference room peripherals.',
    examples: 'Clinics, schools, law offices & branch back-offices',
  },
  {
    id: 'src-smart-home',
    number: '09',
    title: 'Smart home devices',
    summary: 'Smart wall switches (neutral/no-neutral options), biometric door locks, intercoms, curtain motors & sensors.',
    examples: 'Modular expansion & clean new-build smart readiness',
  },
  {
    id: 'src-ups',
    number: '10',
    title: 'UPS and power protection equipment',
    summary: 'Line-interactive and online double-conversion UPS units, voltage stabilizers, and Type 1+2 surge arresters.',
    examples: 'POS counters, lab analysers, CCTV & server racks',
  },
  {
    id: 'src-pos',
    number: '11',
    title: 'POS hardware',
    summary: 'Touchscreen POS terminals, 80mm thermal receipt printers, barcode scanners, scales, and steel cash drawers.',
    examples: 'Supermarkets, pharmacies, restaurants & hardwares',
  },
  {
    id: 'src-electrical',
    number: '12',
    title: 'Electrical and automation equipment',
    summary: 'Sliding/swing gate motors, electric fence energizers, MCB/RCCB breakers, ATS panels & floodlights.',
    examples: 'Perimeter security lighting & gated property access',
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
  'ZKTeco',
  'Nemtek',
  'MikroTik',
  'Ubiquiti UniFi',
  'Deye / Sunsynk',
  'Dyness / Pylontech',
  'ERPNext / Dolibarr',
  'APC / Schneider Electric',
];

export const KENYAN_OPERATING_CONDITIONS = [
  {
    code: '01 · POWER RESILIENCE',
    title: 'Built for KPLC Surges & Blackouts',
    detail:
      'Every inverter, NVR recorder, POS till, and server rack ships with Type 1+2 surge arresters, copper earthing checks, and UPS/LiFePO4 autonomy so blackouts do not burn motherboards or drop checkout sales.',
  },
  {
    code: '02 · PHYSICAL SECURITY',
    title: 'Conduit-Protected & Tamper-Hardened',
    detail:
      'Exposed cables invite vandalism and tropical rain failure. Outdoor CCTV, gate feeds, and roof fiber drops are routed inside rigid weatherproof conduit with sealed junction boxes and isolated security VLANs.',
  },
  {
    code: '03 · CONNECTIVITY UPTIME',
    title: 'Dual-WAN Failover (Fiber + Starlink)',
    detail:
      'Concrete walls and single-ISP cuts kill M-Pesa callbacks and eTIMS syncing. We engineer MikroTik dual-WAN failover and ceiling AP roaming so checkout counters and clinics stay online automatically.',
  },
  {
    code: '04 · REDEEMABLE SURVEY',
    title: '100% Credited Toward Installation',
    detail:
      'Your site survey (KES 2,000 Remote / From KES 5,000 On-Site) funds physical measurements, blind-spot mapping, and a line-by-line BOQ—and is deducted 100% when you commission the project within 30 days.',
  },
];

export const DIGITAL_FIELD_GUIDES: DigitalFieldGuide[] = [
  {
    id: 'guide-solar-sizing',
    code: 'PLAYBOOK 01',
    category: 'Solar & Energy',
    format: 'PDF Guide + Excel Load Workbook',
    title: 'Kenya Hybrid Solar & LiFePO4 Sizing Playbook',
    summary:
      'Stop buying undersized inverters. Includes our field load-profiling spreadsheet, pump/freezer surge multipliers, DC/AC breaker sizing table, and Type 1+2 SPD schematic checklist.',
    priceKes: 2500,
    audience: 'Homeowners, Clinic Directors & Site Electricians',
    includedAssets: [
      'Automated kW & kWh Battery Autonomy Excel Calculator',
      'KPLC Critical-Load DB Partitioning Checklist',
      'BMS & Hybrid Inverter Compatibility Verification Sheet',
    ],
  },
  {
    id: 'guide-pos-etims',
    code: 'PLAYBOOK 02',
    category: 'POS & ERPNext',
    format: 'Implementation SOP + Cashier Templates',
    title: 'Retail POS, M-Pesa & KRA eTIMS Rollout Blueprint',
    summary:
      'Step-by-step SOP used to launch error-free supermarket, pharmacy, and restaurant counters—covering SKU cleanup, Till reconciliation, offline failover, and shift cash-up forms.',
    priceKes: 2000,
    audience: 'Shop Owners, Pharmacists, Restaurant Managers & Accountants',
    includedAssets: [
      'Clean SKU / Barcode Import Spreadsheet Template',
      'Cashier Shift Handover & M-Pesa Till Audit Sheet',
      'Counter Hardware & UPS Sizing Specification Checklist',
    ],
  },
  {
    id: 'guide-cctv-hardening',
    code: 'PLAYBOOK 03',
    category: 'CCTV & Security',
    format: 'Placement Blueprint + HDD Calculator',
    title: 'Zero-Blind-Spot IP CCTV & Hardening Field Manual',
    summary:
      'Practical Kenyan site manual explaining camera heights, gate WDR glare angles, H.265+ storage day sizing, metal conduit standards, and locking down remote mobile viewing safely.',
    priceKes: 1800,
    audience: 'Property Owners, Warehouse Supervisors & Security Teams',
    includedAssets: [
      '30 / 60 / 90-Day NVR Storage & Bandwidth Calculator',
      'Entry Gate, Perimeter & Cash-Till Angle Matrix',
      'UPnP Removal & Camera VLAN Security Hardening Steps',
    ],
  },
  {
    id: 'guide-mikrotik-failover',
    code: 'PLAYBOOK 04',
    category: 'Networking & MikroTik',
    format: 'RouterOS Config Kit + Video Walkthrough',
    title: 'MikroTik Dual-WAN (Fiber + Starlink) & POS VLAN Kit',
    summary:
      'Production-tested MikroTik failover script and step-by-step guide separating Guest Wi-Fi, IP CCTV, and POS/eTIMS traffic so guest downloads never freeze your tills.',
    priceKes: 3500,
    audience: 'IT Officers, Hotel Managers, Cyber/Office Admins',
    includedAssets: [
      'Annotated MikroTik RouterOS Dual-WAN Failover Script',
      '3-VLAN Isolation Template (Staff / POS / Guest Captive)',
      'Firewall Drop Rules & Backup Automation Setup Guide',
    ],
  },
];

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { EngineeringDivisionDetail } from '../types.ts';

export const ENGINEERING_DIVISIONS: EngineeringDivisionDetail[] = [
  {
    id: 'solar-energy-management',
    page: 'service-solar',
    number: '01',
    shortTitle: 'Solar & Energy',
    title: 'Solar & Energy Management',
    headline: 'Your Energy. Under Control.',
    subheadline:
      'Residential and commercial solar installations, hybrid inverters, lithium battery storage, critical equipment backup, and intelligent energy monitoring across Kenya.',
    summary:
      'We design and deploy clean power backup, hybrid inverters, lithium energy storage, and load-monitoring systems tailored to your actual consumption profile rather than guesswork sizing.',
    image: '/assets/images/division_solar_energy_1794513113608.jpg',
    imageWebp: '/assets/images/division_solar_energy_1794513113608.webp',
    imageMobile: '/assets/images/division_solar_energy_1794513113608-mobile.webp',
    imageAlt:
      'Cleanly installed hybrid solar inverter and rack-mounted LiFePO4 lithium battery bank with metallic conduit piping',
    scopeNote:
      'Final system capacity, inverter architecture, and realistic savings expectations depend strictly on a property load assessment and site solar exposure review.',
    benefits: [
      {
        title: 'Load-Engineered Sizing',
        description:
          'Every solar and storage specification begins with actual wattage, surge current, and required outage autonomy calculations.',
      },
      {
        title: 'Clean Safety Protection',
        description:
          'Dedicated DC/AC isolators, verified earthing, and layered surge protection protect home appliances, servers, and commercial equipment.',
      },
      {
        title: 'LiFePO4 Storage Architecture',
        description:
          'Modern lithium iron phosphate storage paired with compatible hybrid inverters provides long cycle life and silent automatic changeover.',
      },
      {
        title: 'Remote Energy Visibility',
        description:
          'Monitor PV generation, battery state of charge, grid availability, and load consumption remotely through unified dashboards.',
      },
    ],
    categories: [
      {
        title: 'Residential Solar & Power Backup',
        summary:
          'Quiet, automatic backup and hybrid solar generation sized for family homes, apartments, and modern estates.',
        items: [
          'Hybrid solar inverters with silent automatic grid-to-battery changeover',
          'LiFePO4 lithium battery storage sized for essential or whole-home autonomy',
          'Critical-circuit separation (lighting, security, internet, gate motors, refrigeration)',
          'Weatherproof solar array mounting and neat conduit cable management',
        ],
      },
      {
        title: 'Commercial Solar & Critical Equipment Backup',
        summary:
          'Single-phase and three-phase solar hybrid power engineered to keep retail stores, clinics, lodges, and offices online.',
        items: [
          'Commercial three-phase hybrid and parallel inverter configurations',
          'Critical equipment backup for clinic diagnostics, servers, POS counters & cold chains',
          'Generator synchronisation and automated priority source management',
          'Sub-metered load segregation separating heavy machinery from vital circuits',
        ],
      },
      {
        title: 'Energy Monitoring & Smart Load Control',
        summary:
          'Real-time visibility and intelligent scheduling that prevent battery drain and expose energy waste.',
        items: [
          'Real-time remote monitoring of solar yield, grid input, and battery health',
          'Smart breaker telemetry and non-essential load shedding schedules',
          'Automated alerts for grid outage, low-reserve thresholds, or fault conditions',
          'Historical consumption logs to guide battery expansion decisions accurately',
        ],
      },
      {
        title: 'Balance-of-System Protection',
        summary:
          'Foundational electrical safety and earthing built for resilient Kenyan operating conditions.',
        items: [
          'DC and AC surge protective devices (SPD) and lightning mitigation',
          'Properly rated copper cabling, MC4 terminations, and DC circuit breakers',
          'Integration with existing backup generators and automatic transfer switches',
          'Clean utility-room racking, ventilation clearance, and circuit legend labeling',
        ],
      },
    ],
    technicalConsiderations: {
      title: 'How We Engineer Reliable Solar & Backup Systems',
      summary:
        'Undersized inverters, incompatible BMS communications, and missing critical-load separation are the leading causes of premature backup failures in Kenya.',
      points: [
        {
          heading: '1. Load Assessment & Surge Profiling',
          detail:
            'We audit continuous running loads alongside inductive startup surges (borehole pumps, freezers, laser printers, dental compressors) before choosing capacity.',
        },
        {
          heading: '2. Battery Sizing & BMS Matching',
          detail:
            'Storage kWh is calculated from evening/blackout hours, allowable depth of discharge, and closed-loop BMS compatibility between inverter and lithium modules.',
        },
        {
          heading: '3. Inverter Selection & Protection',
          detail:
            'Inverter topology (single-phase vs three-phase, MPPT voltage window, generator port) is matched alongside DC/AC isolators, earthing, and Type 1+2 SPDs.',
        },
      ],
    },
    applications: [
      'Private residences & modern villas',
      'Boutique hotels & lakefront lodges',
      'Private clinics, pharmacies & laboratories',
      'Supermarkets, retail branches & offices',
      'Agro-processing & commercial cold-room sites',
      'Educational & faith institutions',
    ],
    relatedSolutions: [
      {
        title: 'Electrical & Property Technology',
        summary: 'Distribution boards, earthing, lightning protection, and generator changeover integration.',
        page: 'service-electrical',
      },
      {
        title: 'Technology Sourcing & Procurement',
        summary: 'Compare authentic hybrid inverters and LiFePO4 battery options across Essential to Premium tiers.',
        page: 'service-sourcing',
      },
    ],
    faqItems: [
      {
        question: 'Can you guarantee exact monthly KPLC bill savings before visiting a site?',
        answer:
          'No. Responsible solar engineering requires reviewing daytime versus nighttime consumption, tariff bands, roof pitch, and shading first. We model realistic expectations only after evaluating your property.',
      },
      {
        question: 'Can my system expand later if my home or business energy demands grow?',
        answer:
          'Yes. When specifying inverter architecture and battery racks, we plan modular expansion capacity where suitable so extra LiFePO4 modules or PV panels integrate cleanly later.',
      },
    ],
    ctaLabel: 'Request a Solar Assessment',
    preselectedService: 'Intelligent Solar & Energy Management',
  },
  {
    id: 'smart-homes-automation',
    page: 'service-smart-homes',
    number: '02',
    shortTitle: 'Smart Homes',
    title: 'Smart Homes & Building Automation',
    headline: 'Your Home Should Work as Intelligently as You Do.',
    subheadline:
      'Smart switches, architectural lighting, smart locks, automated curtains, video doorbells, intercoms, sensors, gate automation, and integrated building control.',
    summary:
      'Start small with a few smart switches or keyless entry, or deploy whole-home scene control. We build dependable automation around solid wiring and stable local networks—without fragile gadget clutter.',
    image: '/assets/images/division_smart_home_1794513113218.jpg',
    imageWebp: '/assets/images/division_smart_home_1794513113218.webp',
    imageMobile: '/assets/images/division_smart_home_1794513113218-mobile.webp',
    imageAlt:
      'Minimalist luxury smart residence living space with warm cove lighting, matte wall control touch panel, and motorized curtains',
    scopeNote:
      'Every automation configuration is engineered around building wiring readiness (new construction or retrofit) so homeowners can start modestly and expand room by room.',
    benefits: [
      {
        title: 'Start Small & Expand Gradually',
        description:
          'Begin with main living-area lighting, gate entry, or door security and add curtain motors, climate rules, or touch panels later.',
      },
      {
        title: 'Local-First Switch Reliability',
        description:
          'Physical wall switches and core automation scenes continue responding inside your property even when external internet drops.',
      },
      {
        title: 'Unified Single App & Wall Panels',
        description:
          'Avoid juggling ten incompatible vendor apps through cohesive wall touch controllers and unified mobile access.',
      },
      {
        title: 'Coordinated Safety & Arrival Scenes',
        description:
          'Link automated gates, perimeter lights, smart locks, water/gas leak sensors, and away-mode deterrence cleanly.',
      },
    ],
    categories: [
      {
        title: 'SMART HOME ESSENTIALS',
        subtitle: 'Start Small Foundation',
        summary:
          'Entry automation targeting everyday switches, exterior lighting schedules, front-door security, and whole-home Wi-Fi readiness.',
        items: [
          'Smart switches and dimming control for living rooms, kitchens & outdoor security lighting',
          'Biometric/PIN smart door locks integrated with Wi-Fi video doorbells & intercoms',
          'Automated exterior dusk-to-dawn security lighting schedules',
          'Structured Wi-Fi backbone engineered for stable home device communication',
        ],
        tagNote: 'Modular entry scope tailored to immediate priorities',
      },
      {
        title: 'SMART HOME PREMIUM',
        subtitle: 'Multi-Zone Comfort & Sensing',
        summary:
          'Expanded automation incorporating motorised shading, climate control, occupancy sensors, and room touch controllers.',
        items: [
          'Motorised curtains & roller blinds synchronised with daylight or evening scenes',
          'Smart sensors (motion, door/window state, temperature, smoke, water leak)',
          'AC and ceiling fan schedules paired with room presence awareness',
          'Integrated gate automation trigger from wall consoles or mobile app',
        ],
        tagNote: 'Configurable for multi-bedroom villas & hospitality suites',
      },
      {
        title: 'COMPLETE BUILDING AUTOMATION',
        subtitle: 'Whole-Property Orchestration',
        summary:
          'Comprehensive new-build or renovation architecture uniting lighting, shading, intercoms, solar telemetry, gates, and security.',
        items: [
          'Centralised flush wall touch panels managing rooms, intercoms, gates & energy status',
          'Coordinated Arrival, Evening, and Lockdown automation scenes',
          'Dedicated smart-device VLANs and local automation hubs for privacy and uptime',
          'Full electrical MEP first-fix coordination with your project architect & electrician',
        ],
        tagNote: 'Custom engineered following house plan or site review',
      },
    ],
    technicalConsiderations: {
      title: 'Phased Expansion & First-Fix Engineering Readiness',
      summary:
        'Great smart homes do not force an all-or-nothing budget on day one—they rely on compatible protocols and clean wiring decisions.',
      points: [
        {
          heading: 'Starting Small Without Lock-In',
          detail:
            'We select extensible Zigbee, Matter, or wired local control ecosystems so your first smart locks and living-room switches work cleanly with rooms added months later.',
        },
        {
          heading: 'New Build vs Retrofit Wiring',
          detail:
            'For homes under construction, we guide electricians on deep back-boxes, neutral lines, and curtain power points. For finished homes, we use compatible retrofit switch modules.',
        },
        {
          heading: 'Network Foundation First',
          detail:
            'We isolate smart hardware onto dedicated wireless networks so cameras, guests, and automation gear never interfere with one another.',
        },
      ],
    },
    applications: [
      'New-build luxury residences & gated villas',
      'Finished family homes expanding room by room',
      'Boutique hotels & serviced apartments',
      'Executive suites & commercial reception spaces',
    ],
    relatedSolutions: [
      {
        title: 'Enterprise Networks & Digital Infrastructure',
        summary: 'Reliable multi-zone Wi-Fi 6 and wired backbones essential for dependable automation.',
        page: 'service-networking',
      },
      {
        title: 'Electrical & Property Technology',
        summary: 'Gate motors, neutral-ready distribution circuits, and clean surge protection.',
        page: 'service-electrical',
      },
    ],
    faqItems: [
      {
        question: 'Can I start with lighting and smart locks now, and add curtains or gates later?',
        answer:
          'Yes. We specifically structure device hubs and network readiness around modular growth so you can begin with priority rooms or security entries and expand in phases.',
      },
      {
        question: 'When is the ideal stage to engage Demi Tech Solutions on a new house?',
        answer:
          'During electrical first-fix (chasing/conduiting) so neutral conductors, deep mounting boxes, gate intercom cables, and ceiling Wi-Fi drops are placed neatly inside walls before plastering.',
      },
    ],
    ctaLabel: 'Design Your Smart Residence',
    preselectedService: 'Smart Homes & Building Automation',
  },
  {
    id: 'advanced-security',
    page: 'service-security',
    number: '03',
    shortTitle: 'Security & Surveillance',
    title: 'Security & Surveillance Systems',
    headline: 'Engineered Protection Across Perimeters, Entries & Assets.',
    subheadline:
      'Analogue and IP CCTV systems, Hikvision, Dahua & Uniview architectures, NVR/DVR storage, access control, electric fencing, intrusion detection, video intercoms, and vehicle tracking.',
    summary:
      'Whether upgrading an existing coax setup or deploying full high-definition IP surveillance, we plan camera placement, night visibility, storage retention, and remote viewing carefully.',
    image: '/assets/images/security_cctv_deployment_1793582463628.jpg',
    imageWebp: '/assets/images/security_cctv_deployment_1793582463628.webp',
    imageMobile: '/assets/images/security_cctv_deployment_1793582463628-mobile.webp',
    imageAlt:
      'Commercial IP surveillance camera mounted with weatherproof rigid metallic conduit along a modern building perimeter',
    scopeNote:
      'We implement commercial hardware from established lines such as Hikvision, Dahua, and Uniview alongside ONVIF-compatible systems, keeping client credentials private upon handover.',
    benefits: [
      {
        title: 'Blind-Spot Free Placement',
        description:
          'Focal lengths, mounting heights, and entry angles are matched to gates, cash points, corridors, and perimeter sightlines.',
      },
      {
        title: 'Conduit-Protected Cabling',
        description:
          'External power and data runs sit inside weatherproof conduit or trunking to deter tampering and UV/rain degradation.',
      },
      {
        title: 'Hardened Remote Viewing',
        description:
          'Unique device credentials, segregated camera VLANs, and encrypted mobile/desktop viewing keep footage private to owners.',
      },
      {
        title: 'UPS-Backed Evidence Retention',
        description:
          'Surveillance-grade hard drives inside NVR/DVR recorders connected to dedicated UPS/solar power keep recording during blackouts.',
      },
    ],
    categories: [
      {
        title: 'IP & Analogue CCTV (NVR / DVR Systems)',
        summary:
          'Clean installations and structured upgrades using dependable Hikvision, Dahua, and Uniview camera lines.',
        items: [
          'High-resolution IP PoE turret, bullet & PTZ cameras with dedicated NVR storage',
          'Cost-effective Analogue HD (TVI/CVI) DVR upgrades reusing verified coaxial runs where sound',
          'Low-light night vision & full-color perimeter optics for gates and dark driveways',
          'Surveillance hard drive storage sizing tailored to 30, 60, or 90+ days retention',
        ],
      },
      {
        title: 'Access Control & Video Intercoms',
        summary:
          'Verify visitors before opening gates and enforce staff access permissions across sensitive areas.',
        items: [
          'IP video doorbells and multi-unit gate intercoms linking gates to reception or phones',
          'Biometric, PIN, and RFID card access readers for server rooms, pharmacies & stores',
          'Time-and-attendance staff logging and electromagnetic door lock release controls',
          'Pedestrian turnstiles and fail-safe emergency door exit hardware',
        ],
      },
      {
        title: 'Electric Fencing & Intrusion Detection',
        summary:
          'Early-warning perimeter deterrence coordinated with alarm panels and security lighting.',
        items: [
          'High-voltage perimeter electric fence energizers with compliant safety signage & earthing',
          'Infrared perimeter beams, glass-break sensors, door contacts, and indoor PIR detectors',
          'Smart alarm panels with GSM/app intrusion notifications and loud siren deterrent',
          'Perimeter floodlight triggers tied to boundary motion alarms',
        ],
      },
      {
        title: 'GPS Vehicle Tracking & Fleet Monitoring',
        summary:
          'Operational visibility over company vehicles, delivery trucks, and field service fleets.',
        items: [
          'Real-time GPS tracking, ignition cut alerts & historical route playback',
          'Geofence arrival/exit alerts for depots, branches, and customer delivery sites',
          'Driver behaviour metrics (overspeeding, harsh braking, extended idle reporting)',
          'Consolidated web and mobile management access for fleet supervisors',
        ],
      },
    ],
    technicalConsiderations: {
      title: 'Technical Considerations: Placement, Night Vision & System Compatibility',
      summary:
        'Buying expensive cameras fails if placement washes out license plates at night or incompatible NVRs drop streams.',
      points: [
        {
          heading: 'Camera Placement & Night Vision',
          detail:
            'Cameras mounted too high miss faces; pointed directly into headlights or glare wash out number plates. We balance mounting heights, WDR backlight handling, and IR/white-light range.',
        },
        {
          heading: 'Storage & Bitrate Sizing',
          detail:
            'We calculate H.265+ bitrates across resolution, frame rate, and motion recording windows so your NVR/DVR achieves the target number of days without overwriting too early.',
        },
        {
          heading: 'IP vs Analogue & Brand Compatibility',
          detail:
            'IP PoE delivers superior scalability over Cat6 cabling; analogue HD can rescue healthy existing coax infrastructure. We align Hikvision, Dahua, Uniview, and ONVIF standards cleanly.',
        },
      ],
    },
    applications: [
      'Gated estates & private residences',
      'Supermarkets, retail shops & POS counters',
      'Warehouses, workshops & logistics yards',
      'Hospitals, clinics & pharmacies',
      'Schools, colleges & campus boundaries',
      'Hotels, resorts & conference venues',
    ],
    relatedSolutions: [
      {
        title: 'Technology Sourcing & Procurement',
        summary: 'Source verified genuine Hikvision, Dahua, or Uniview cameras and drives with clear warranty.',
        page: 'service-sourcing',
      },
      {
        title: 'Electrical & Property Technology',
        summary: 'Automated gate motors, security lighting circuits, and backup power for continuous deterrence.',
        page: 'service-electrical',
      },
    ],
    faqItems: [
      {
        question: 'I do not know whether to buy Analogue HD or IP cameras—can you inspect first?',
        answer:
          'Yes. During an assessment we inspect existing cabling (if any), distance between buildings, lighting levels, and expansion goals before recommending IP PoE or an upgrade path.',
      },
      {
        question: 'How do you protect remote mobile CCTV viewing against unauthorised access?',
        answer:
          'Every NVR/DVR is handed over with unique strong passwords, disabled UPnP/unsafe ports, segregated camera VLANs, and client-owned cloud viewing accounts.',
      },
    ],
    ctaLabel: 'Get a CCTV Assessment',
    preselectedService: 'Advanced Security & Surveillance',
  },
  {
    id: 'enterprise-networking',
    page: 'service-networking',
    number: '04',
    shortTitle: 'Networking & IT',
    title: 'Networking & IT Infrastructure',
    headline: 'Resilient Connectivity Built for Critical Operations.',
    subheadline:
      'Starlink installation, MikroTik routing, enterprise Wi-Fi, structured cabling, fibre networking, servers, network racks, network security, and managed IT support across Kenya.',
    summary:
      'We build organized, fast, and documented networks for hotels, offices, schools, clinics, residences, and multi-branch businesses—eliminating dropped calls, dead zones, and messy cable tangles.',
    image: '/assets/images/network_datacenter_racks_1793582464826.jpg',
    imageWebp: '/assets/images/network_datacenter_racks_1793582464826.webp',
    imageMobile: '/assets/images/network_datacenter_racks_1793582464826-mobile.webp',
    imageAlt:
      'Structured enterprise server cabinet with tidy labeled patch panels, switching hardware, and organized cable management',
    scopeNote:
      'Every deployment includes structured port labeling, VLAN architecture documentation, and router configuration backups so IT teams can maintain systems confidently.',
    benefits: [
      {
        title: 'Multi-ISP & Starlink Continuity',
        description:
          'Pair primary local fiber with Starlink or LTE failover on MikroTik gateways so operations never halt when one ISP drops.',
      },
      {
        title: 'Cleanly Segmented Security',
        description:
          'Keep guest Wi-Fi, POS/financial terminals, IP cameras, and internal staff devices on isolated VLANs with firewall rules.',
      },
      {
        title: 'Documented Structured Racks',
        description:
          'Pure-copper Cat6A runs, combed patch panels, fiber uplinks, and online UPS units inside neat lockable server cabinets.',
      },
      {
        title: 'Managed IT Support Continuity',
        description:
          'Ongoing proactive firmware hygiene, VPN upkeep, bandwidth shaping, and remote diagnostics keep networks dependable.',
      },
    ],
    categories: [
      {
        title: 'STARLINK, MIKROTIK & ENTERPRISE WI-FI',
        subtitle: 'Seamless Whole-Property Coverage',
        summary:
          'Dependable wireless and dual-WAN connectivity built for concrete buildings, hotels, campuses, and homes.',
        items: [
          'Professional Starlink roof/pole mounting, weatherproof cabling & bypass integration',
          'MikroTik core routing, firewall policies, captive hotspots & multi-WAN failover',
          'Enterprise multi-AP seamless roaming Wi-Fi for thick masonry homes, hotels & offices',
          'Bandwidth prioritisation (QoS) protecting VoIP calls, POS tills, eTIMS & cloud ERP',
        ],
      },
      {
        title: 'STRUCTURED CABLING, FIBRE & RACKS',
        subtitle: 'Physical Layer Infrastructure',
        summary:
          'Tidy copper and fiber backbone infrastructure engineered for multi-floor offices, schools, and hospitals.',
        items: [
          'TIA/EIA pure-copper Cat6 / Cat6A data outlets, trunking, and patch termination',
          'Fibre optic inter-floor and inter-building links bypassing 100m copper limits',
          '19-inch wall and floor-standing server racks with cooling and online UPS power',
          'Clear faceplate numbering and patch-panel test documentation at commissioning',
        ],
      },
      {
        title: 'SERVERS, NETWORK SECURITY & MANAGED IT',
        subtitle: 'Resilient Operations & Support',
        summary:
          'Protect business data, link remote branches securely, and maintain consistent day-to-day IT uptime.',
        items: [
          'Local file, ERP, and clinic server deployment with automated backup routines',
          'Encrypted WireGuard / IPSec site-to-site VPNs uniting Kenyan branch offices',
          'VLAN isolation separating guest portals, CCTV PoE networks & finance terminals',
          'Scheduled Managed IT support, remote monitoring, firmware hygiene & SLA desk',
        ],
      },
    ],
    technicalConsiderations: {
      title: 'Tailored Network Design Across Property Sectors',
      summary:
        'A hotel guest courtyard, a concrete multi-floor school, a busy clinic, and a 5-bedroom home each need fundamentally different RF planning and firewall isolation.',
      points: [
        {
          heading: 'Hotels, Schools & Campuses',
          detail:
            'High client density demands ceiling/wall access points connected by fiber or Cat6A backbones rather than wireless extenders that halve throughput.',
        },
        {
          heading: 'Offices, Clinics & Commercial Shops',
          detail:
            'Isolated staff, guest, and POS/HMIS VLANs combined with dual-ISP failover prevent customer Wi-Fi downloads from stalling cashier checkouts or patient records.',
        },
        {
          heading: 'Smart Residences',
          detail:
            'Reliable multi-AP coverage ensures security cameras, video intercoms, and smart switches stay continuously responsive inside reinforced concrete homes.',
        },
      ],
    },
    applications: [
      'Hotels, resorts & conference venues',
      'Corporate offices & branch networks',
      'Schools, colleges & campus facilities',
      'Hospitals, clinics & diagnostic centres',
      'Multi-bedroom modern homes & estates',
      'Retail supermarkets & busy commercial shops',
    ],
    relatedSolutions: [
      {
        title: 'Business Systems & Automation',
        summary: 'Reliable LAN/WAN connectivity keeps KRA eTIMS, M-Pesa callbacks, and cloud ERP responsive.',
        page: 'service-business-systems',
      },
      {
        title: 'Technology Sourcing & Procurement',
        summary: 'Source authentic MikroTik, UniFi, Starlink accessories, racks, and Cat6A copper supplies.',
        page: 'service-sourcing',
      },
    ],
    faqItems: [
      {
        question: 'Can you integrate Starlink with our local fiber provider for automatic backup?',
        answer:
          'Yes. We route Starlink in bypass/bridge mode alongside local fiber into a configured MikroTik router with instant failover and load balancing.',
      },
      {
        question: 'Can you fix an existing messy office network rack without weekday downtime?',
        answer:
          'Yes. We map every live port first and schedule physical re-patching, clean cable dressing, and labeling outside operating hours or over weekends.',
      },
    ],
    ctaLabel: 'Discuss Your Network Requirements',
    preselectedService: 'Enterprise Networks & Digital Infrastructure',
  },
  {
    id: 'business-systems-automation',
    page: 'service-business-systems',
    number: '05',
    shortTitle: 'Business Systems',
    title: 'Business Systems & Automation',
    headline: 'Integrated Software Workflows Built for Kenyan Commerce.',
    subheadline:
      'Business process assessment, implementation, configuration, training, and support for POS systems, Restaurant Management, ERPNext, Dolibarr ERP, Inventory, M-Pesa, KRA eTIMS, and Hospital Systems.',
    summary:
      'We help Kenyan businesses move beyond disconnected cashbooks and spreadsheets by implementing clean, practical software uniting sales, inventory, accounting, mobile money, and statutory tax compliance.',
    image: '/assets/images/pos_retail_automation_1793582465220.jpg',
    imageWebp: '/assets/images/pos_retail_automation_1793582465220.webp',
    imageMobile: '/assets/images/pos_retail_automation_1793582465220-mobile.webp',
    imageAlt:
      'Modern commercial Point of Sale touchscreen workstation and thermal receipt printing station in retail counter',
    scopeNote:
      'Demi Tech Solutions delivers business process assessment, implementation, workflow integration, hardware setup, staff training, and ongoing support. Platforms such as ERPNext and Dolibarr remain governed by their respective licenses and trademarks.',
    benefits: [
      {
        title: 'Workflow-First Assessment',
        description:
          'We map receiving, pricing, cashier shift closing, M-Pesa reconciliation, and stock audits before configuring software.',
      },
      {
        title: 'KRA eTIMS & M-Pesa Readiness',
        description:
          'Streamline digital M-Pesa verification and KRA eTIMS compliant invoicing workflows right inside daily sales screens.',
      },
      {
        title: 'Strict Stock & Cash Accountability',
        description:
          'Close gaps between warehouse stock movement, branch transfers, supplier bills, and front-counter sales totals.',
      },
      {
        title: 'Structured Staff Training & Support',
        description:
          'Practical hands-on onboarding for cashiers, storekeepers, waitstaff, and managers ensures smooth daily adoption.',
      },
    ],
    categories: [
      {
        title: 'Retail & Restaurant POS Systems',
        summary:
          'Fast, easy-to-learn checkout and hospitality service software paired with dependable counter hardware.',
        items: [
          'Retail POS for supermarkets, mini-marts, pharmacies, electronics & hardware stores',
          'Restaurant management with floor tables, kitchen order tickets (KOT) & split bills',
          'Touchscreen POS terminals, 80mm thermal printers, barcode scanners & cash drawers',
          'Shift balancing, barcode generation, expiry alerts & offline-resilient checkout',
        ],
      },
      {
        title: 'ERPNext & Dolibarr ERP Implementation',
        summary:
          'End-to-end open-standard ERP setup for accounting, multi-warehouse inventory, purchasing, HR, and management visibility.',
        items: [
          'ERPNext and Dolibarr installation, cloud/on-premise hosting & chart of accounts setup',
          'Multi-branch stock transfers, reorder levels, supplier quotations & GRNs',
          'Role-based permissions, approval hierarchies & audit trails for owner control',
          'Customer aging balances, profit margins, and consolidated executive reports',
        ],
      },
      {
        title: 'M-Pesa & KRA eTIMS Workflow Integration',
        summary:
          'Automating Kenyan mobile money reconciliation and electronic tax invoicing directly at billing.',
        items: [
          'Safaricom M-Pesa Paybill, Buy Goods Till, and STK Push transaction verification setup',
          'KRA eTIMS invoice signing workflows, QR verification & compliance formatting',
          'Automated daily settlement logs tying cash, card & M-Pesa receipts to accounting',
          'Clear operational fallbacks when telecom gateways experience transient timeouts',
        ],
      },
      {
        title: 'Hospital, Hospitality & Sector Systems',
        summary:
          'Structured multi-department operational platforms configured around healthcare and lodging workflows.',
        items: [
          'Hospital & clinic workflows (patient registration, triage, consultation, lab & pharmacy)',
          'Hospitality front-desk reservation, housekeeping status & linked dining room charges',
          'Scheduled database backups, security hardening & legacy spreadsheet migration',
          'Ongoing SLA technical support and staff refresher training',
        ],
      },
    ],
    technicalConsiderations: {
      title: 'Five-Stage Software Implementation Discipline',
      summary:
        'Good software fails when installed without staff training or clean power/network foundations.',
      points: [
        {
          heading: '1. Business Process Assessment',
          detail:
            'We shadow your existing sales, stock-taking, and tax workflow before writing configurations so the system fits your business rather than adding friction.',
        },
        {
          heading: '2. Implementation, Data & Integration',
          detail:
            'Clean master item lists, opening stock balances, pricing tiers, M-Pesa APIs, and KRA eTIMS compliance configured and tested before go-live.',
        },
        {
          heading: '3. Training, UPS Power & Support',
          detail:
            'Every till and server is paired with UPS backup, staff hands-on practice, and accessible post-launch support.',
        },
      ],
    },
    applications: [
      'Supermarkets, mini-marts & hardware outlets',
      'Hotels, restaurants, lounges & cafés',
      'Clinics, hospitals, pharmacies & labs',
      'Wholesale distributors & agro-vet suppliers',
      'Manufacturing & professional services SMEs',
    ],
    relatedSolutions: [
      {
        title: 'Technology Sourcing & Procurement',
        summary: 'Source compatible POS terminals, thermal printers, barcode scanners, and counter UPS backup.',
        page: 'service-sourcing',
      },
      {
        title: 'Enterprise Networks & Digital Infrastructure',
        summary: 'Stable wired counters and dual-ISP failover that keep billing and eTIMS continuously responsive.',
        page: 'service-networking',
      },
    ],
    faqItems: [
      {
        question: 'Do you lock clients into closed proprietary software databases?',
        answer:
          'No. With platforms like ERPNext and Dolibarr, your organisation retains transparent administrative ownership over your operational records and database exports.',
      },
      {
        question: 'Can you supply both POS hardware and configure the software together?',
        answer:
          'Yes. We align terminals, receipt printers, barcode scanners, network cabling, UPS backup, and staff training under one coordinated handover.',
      },
    ],
    ctaLabel: 'Book a Business Systems Consultation',
    preselectedService: 'Business Systems & Automation',
  },
  {
    id: 'electrical-property-technology',
    page: 'service-electrical',
    number: '06',
    shortTitle: 'Electrical & Property Tech',
    title: 'Electrical & Property Technology',
    headline: 'Safe Power Distribution & Automated Property Engineering.',
    subheadline:
      'Electrical installations, distribution boards, surge & lightning protection, automated gates, security lighting, pump automation, and generator/UPS integration.',
    summary:
      'Technology systems depend on clean power, verified earthing, and protected distribution circuits. We engineer organized property automation and electrical protection with crystal-clear discipline boundaries.',
    image: '/assets/images/division_electrical_tech_1794513114834.jpg',
    imageWebp: '/assets/images/division_electrical_tech_1794513114834.webp',
    imageMobile: '/assets/images/division_electrical_tech_1794513114834-mobile.webp',
    imageAlt:
      'Organized commercial electrical distribution board with Type 1+2 surge protection devices and labeled circuit breakers',
    scopeNote:
      'Low-voltage technology integration (ELV data, CCTV, gates, sensors) is executed directly by our integration team, while regulated mains electrical wiring, distribution boards, and statutory earthing requiring licensing are delivered or certified through appropriately licensed electrical specialists.',
    benefits: [
      {
        title: 'Transparent Scope Separation',
        description:
          'We explicitly distinguish direct low-voltage property tech integration from regulated mains work executed by licensed electrical specialists.',
      },
      {
        title: 'Surge & Lightning Defense',
        description:
          'Coordinated Type 1+2 surge arresters and verified copper earthing shield inverters, gate boards, TVs, and servers from storms.',
      },
      {
        title: 'Clean Distribution Partitioning',
        description:
          'Split critical backup circuits cleanly from heavy water-heating/pump loads inside labeled distribution boards.',
      },
      {
        title: 'Effortless Gate & Utility Control',
        description:
          'Combine battery-backed gate motors, automatic water tank pumping, and photocell compound lighting smoothly.',
      },
    ],
    categories: [
      {
        title: 'Electrical Installations & Distribution Boards',
        summary:
          'Clean circuit architecture, DB upgrades, load balancing, and earthing coordinated through licensed electrical specialists.',
        items: [
          'Residential & commercial distribution board layout, breaker sizing, and clear circuit legends',
          'Critical-circuit segregation preparing homes & clinics cleanly for solar/UPS backup',
          'Dedicated equipment outlets, clean trunking, and fault diagnosis',
          'Copper earth-electrode testing and corrective grounding improvements',
        ],
      },
      {
        title: 'Surge, Lightning Protection & Backup Integration',
        summary:
          'Multi-stage defense safeguarding sensitive digital infrastructure and managing power transfers smoothly.',
        items: [
          'Type 1 + Type 2 Surge Protective Devices (SPD) and voltage protection relays',
          'Lightning arresters and structural earthing bonding coordination',
          'Generator automatic transfer switches (ATS) and hybrid inverter changeover panels',
          'Online double-conversion UPS wiring for clinics, labs, and server rooms',
        ],
      },
      {
        title: 'Automated Gates & Security Lighting',
        summary:
          'Dependable perimeter convenience and dusk-to-dawn compound illumination integrated with home/site controls.',
        items: [
          'Sliding and swing automated gate motors with battery backup & mobile/intercom triggers',
          'Garage door automation and commercial boom barrier control installations',
          'Photocell, timer, and motion-triggered LED security floodlights and pathways',
          'Electric perimeter fence power supplies and caution signage installation',
        ],
      },
      {
        title: 'Pump & Property Utility Automation',
        summary:
          'Eliminate dry-run pump burnouts and manual borehole switching with dependable level sensors.',
        items: [
          'Overhead and underground water tank float/electrode pump controllers',
          'Dry-run pump protection and booster pump scheduling for estates & lodges',
          'Three-phase motor protection against voltage sags and phase loss',
        ],
      },
    ],
    technicalConsiderations: {
      title: 'Clear Responsibility Between ELV Technology & Regulated Mains Works',
      summary:
        'Kenya’s electrical regulations exist to protect life and property. We keep engineering scopes transparent and accountable.',
      points: [
        {
          heading: 'Direct Low-Voltage Integration',
          detail:
            'Demi Tech Solutions directly engineers and deploys low-voltage gate control links, intercom automation, smart lighting control integration, pump sensing triggers, and equipment UPS setups.',
        },
        {
          heading: 'Licensed Specialist Mains Execution',
          detail:
            'Mains distribution boards, high-voltage cabling, KPLC meter interfaces, earthing systems, and statutory lightning protection are delivered or signed off via appropriately licensed electrical specialists.',
        },
        {
          heading: 'Segregated Pathways',
          detail:
            'High-voltage mains conductors are physically separated from data/CCTV conduits to preserve signal integrity and safety compliance.',
        },
      ],
    },
    applications: [
      'Residential villas & gated housing estates',
      'Commercial complexes & office blocks',
      'Hotels, resorts & apartment developments',
      'Medical clinics, workshops & light industrial plants',
    ],
    relatedSolutions: [
      {
        title: 'Solar & Energy Management',
        summary: 'Coordinating distribution boards directly with hybrid solar inverters and LiFePO4 battery banks.',
        page: 'service-solar',
      },
      {
        title: 'Smart Homes & Building Automation',
        summary: 'Neutral-ready lighting circuits and automated gate arrival scenes.',
        page: 'service-smart-homes',
      },
    ],
    faqItems: [
      {
        question: 'Which works do you execute directly versus with licensed electrical specialists?',
        answer:
          'Low-voltage property technology (gate automation controls, security lighting triggers, smart controls, equipment UPS/data) is integrated directly by our engineers, while regulated mains installations, distribution board commissioning, and earthing certification are executed or supervised by licensed electrical specialists.',
      },
      {
        question: 'Can you audit and protect our building against recurring storm damage to equipment?',
        answer:
          'Yes. We assess incoming earthing, distribution boards, and exposed outdoor cable runs to fit layered surge protection and isolation.',
      },
    ],
    ctaLabel: 'Book Electrical & Property Assessment',
    preselectedService: 'Electrical & Property Technology',
  },
  {
    id: 'technology-sourcing',
    page: 'service-sourcing',
    number: '07',
    shortTitle: 'Tech Sourcing',
    title: 'Technology Sourcing & Procurement',
    headline: 'THE RIGHT TECHNOLOGY. WITHOUT THE GUESSWORK.',
    subheadline:
      'CCTV cameras, computers, solar inverters, lithium batteries, networking hardware, POS equipment, printers, smart home devices, and power protection sourced cleanly in Kenya.',
    summary:
      'Tell us what you want to achieve, your budget, and where the equipment will be used. We assess compatibility, compare Essential, Recommended, and Premium options transparently, and deliver verified quotations—no counterfeits, no mismatches, and no hidden fees.',
    image: '/assets/images/division_tech_sourcing_1794818033827.jpg',
    imageWebp: '/assets/images/division_tech_sourcing_1794818033827.webp',
    imageMobile: '/assets/images/division_tech_sourcing_1794818033827-mobile.webp',
    imageAlt:
      'Clean enterprise hardware engineering bench displaying boxed IP CCTV cameras, managed rack switches, solar inverter, and commercial workstation laptop',
    scopeNote:
      'We verify equipment availability, pricing, exact models, and manufacturer warranty terms against live distributors before issuing confirmed written quotations—never claiming fake warehouse stock or unverified discounts.',
    benefits: [
      {
        title: 'Zero Technical Jargon Required',
        description:
          'Simply tell us what you want to do, your location, and indicative budget—our engineers specify the exact compatible models.',
      },
      {
        title: 'Protection From Counterfeits',
        description:
          'Avoid grey-market cameras, mislabeled lithium cells, and refurbished laptops sold as new through vetted sourcing channels.',
      },
      {
        title: 'Three Clear Option Levels',
        description:
          'Compare Essential, Recommended, and Premium equipment options side by side with unit prices, specs, and warranties itemized.',
      },
      {
        title: 'Optional Installation & Support',
        description:
          'Receive hardware delivered ready for your team, or add full Demi Tech installation, network configuration, and after-sales support.',
      },
    ],
    categories: [],
    applications: [
      'SMEs & corporate office IT refreshes',
      'Property owners buying inverters, CCTV or gate kits',
      'Schools, NGOs & clinics preparing transparent procurement quotes',
      'Retailers & restaurants needing turnkey POS & UPS hardware',
    ],
    relatedSolutions: [
      {
        title: 'Solar & Energy Management',
        summary: 'Need installation alongside inverter or lithium battery procurement?',
        page: 'service-solar',
      },
      {
        title: 'Security & Surveillance Systems',
        summary: 'Need blind-spot camera planning alongside CCTV equipment sourcing?',
        page: 'service-security',
      },
    ],
    faqItems: [
      {
        question: 'Do I have to know model numbers or technical specifications before asking?',
        answer:
          'No. You can tick "I am not sure what equipment I need" in our procurement form, describe the task (e.g., accounting laptops, backup for 2 freezers, or 4 gate cameras), and our engineers will recommend suitable options.',
      },
      {
        question: 'Do you display fixed equipment prices online?',
        answer:
          'No. Because Kenyan hardware pricing and exchange rates move frequently across models, we verify live stock, exact warranty coverage, and delivery logistics before sending an itemized written quote.',
      },
    ],
    ctaLabel: 'Source Equipment For Me',
    preselectedService: 'Technology Sourcing & Procurement',
  },
];

export const getDivisionByPage = (page: string): EngineeringDivisionDetail | undefined =>
  ENGINEERING_DIVISIONS.find((d) => d.page === page);

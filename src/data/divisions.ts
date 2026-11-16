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
    title: 'Intelligent Solar & Energy Management',
    headline: 'Your Energy. Under Control.',
    subheadline:
      'Engineered hybrid solar power, battery storage, and intelligent energy monitoring for residential estates and commercial operations across Kenya.',
    summary:
      'We design and deploy clean solar backup, hybrid inverters, lithium energy storage, and load-monitoring systems tailored to your property consumption profile rather than guesswork sizing.',
    image: '/assets/images/division_solar_energy_1794513113608.jpg',
    imageWebp: '/assets/images/division_solar_energy_1794513113608.webp',
    imageMobile: '/assets/images/division_solar_energy_1794513113608-mobile.webp',
    imageAlt:
      'Cleanly installed hybrid solar inverter and rack-mounted LiFePO4 lithium battery bank with metallic conduit piping',
    scopeNote:
      'Final system capacity, inverter architecture, and payback expectations depend on a property load assessment and site solar exposure audit.',
    benefits: [
      {
        title: 'Load-Engineered Sizing',
        description:
          'Every solar and storage specification starts from actual consumption measurements, surge loads, and required autonomy hours.',
      },
      {
        title: 'Remote System Visibility',
        description:
          'Monitor PV generation, battery state of charge, grid availability, and load consumption remotely through unified telemetry dashboards.',
      },
      {
        title: 'LiFePO4 Storage Architecture',
        description:
          'Modern lithium iron phosphate storage paired with compatible hybrid inverters provides long cycle life and fast automatic changeover.',
      },
      {
        title: 'Clean Safety Protection',
        description:
          'Dedicated DC/AC isolators, earthing, and surge protection protect sensitive home appliances, servers, and commercial loads.',
      },
    ],
    categories: [
      {
        title: 'Residential Solar Systems',
        summary:
          'Quiet, automatic backup and hybrid solar generation sized for family homes, gated residences, and rural estates.',
        items: [
          'Hybrid solar inverters with automatic grid-to-battery changeover',
          'LiFePO4 lithium battery storage sized for essential or full-home loads',
          'Critical-circuit separation (lighting, security, internet, refrigeration)',
          'Solar array mounting and weatherproof rooftop cable management',
        ],
      },
      {
        title: 'Commercial Solar Solutions',
        summary:
          'Three-phase and single-phase solar hybrid power engineered to keep retail stores, clinics, lodges, and offices productive.',
        items: [
          'Commercial three-phase hybrid and parallel inverter banks',
          'Uninterrupted daytime solar self-consumption for refrigeration and IT racks',
          'Generator synchronisation and automated priority source management',
          'Sub-metered load segregation for essential POS, laboratory, and security circuits',
        ],
      },
      {
        title: 'Smart Energy Management',
        summary:
          'Real-time visibility and intelligent scheduling that keep energy generation, storage, and critical loads transparent.',
        items: [
          'Real-time remote monitoring of solar yield, grid input, and battery health',
          'Smart breaker telemetry and non-essential load shedding schedules',
          'Automated alerts for grid outage, battery low-reserve thresholds, or fault conditions',
          'Historical consumption logs to inform future expansion decisions',
        ],
      },
      {
        title: 'Supporting Power Infrastructure',
        summary:
          'Foundational electrical balance-of-system components built for reliable Kenyan operating conditions.',
        items: [
          'DC and AC surge protective devices (SPD) and lightning mitigation',
          'Properly rated copper cabling, MC4 terminations, and DC circuit breakers',
          'Integration with existing backup generators and automatic transfer switches',
          'Clean utility-room racking, ventilation clearance, and schematic labeling',
        ],
      },
    ],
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
      },
      {
        title: 'Smart Homes & Building Automation',
        summary: 'Automated HVAC, lighting schedules, and energy-conscious scene orchestration.',
      },
    ],
    faqItems: [
      {
        question: 'Can you guarantee exact monthly KPLC savings before visiting a site?',
        answer:
          'No. Responsible solar engineering requires reviewing actual daytime versus nighttime energy consumption, tariff band, roof orientation, and shading first. We model realistic expectations only after evaluating your property.',
      },
      {
        question: 'Can my system expand later if energy demands increase?',
        answer:
          'Yes. When designing battery racks and inverter architecture, we configure modular expansion capacity where suitable so additional LiFePO4 modules or PV strings can be integrated cleanly later.',
      },
    ],
    ctaLabel: 'Book Solar & Energy Assessment',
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
      'Unified architectural lighting, climate control, keyless access, and centralised building management engineered for comfort, efficiency, and security.',
    summary:
      'We bring lighting, curtains, access control, safety sensors, and energy controls together under one clean, dependable control experience without fragile gadget clutter.',
    image: '/assets/images/division_smart_home_1794513113218.jpg',
    imageWebp: '/assets/images/division_smart_home_1794513113218.webp',
    imageMobile: '/assets/images/division_smart_home_1794513113218-mobile.webp',
    imageAlt:
      'Minimalist luxury smart residence living space with warm cove lighting, matte wall control touch panel, and motorized curtains',
    scopeNote:
      'Every automation configuration is engineered around building wiring readiness (new build or structured retrofit) and stable local network coverage.',
    benefits: [
      {
        title: 'Local-First Reliability',
        description:
          'Critical wall switches, lighting scenes, and door access keep working inside your home even when external internet drops.',
      },
      {
        title: 'Unified Single App & Wall Panels',
        description:
          'Replace mismatched vendor apps with intuitive wall touch controllers and clean mobile access across all rooms.',
      },
      {
        title: 'Occupancy & Energy Awareness',
        description:
          'Presence-driven lighting and climate schedules reduce wasted power in corridors, guest suites, and unoccupied areas.',
      },
      {
        title: 'Integrated Safety & Arrival Scenes',
        description:
          'Arrival, night-lockdown, and away modes coordinate gate entry, exterior illumination, curtains, and security status seamlessly.',
      },
    ],
    categories: [
      {
        title: 'SMART HOME ESSENTIALS',
        subtitle: 'Foundational Automation',
        summary:
          'Practical everyday automation focused on lighting zones, keyless entry, safety alerts, and strong whole-home connectivity.',
        items: [
          'Smart lighting control for living areas, hallways, and exterior security zones',
          'Smart main-door lock and video intercom integration',
          'Scheduled exterior dusk-to-dawn security illumination',
          'Mesh Wi-Fi backbone engineered for stable smart device communication',
        ],
        tagNote: 'Configurable to property size via consultation',
      },
      {
        title: 'SMART HOME PREMIUM',
        subtitle: 'Multi-Zone Intelligence',
        summary:
          'Expanded automation adding motorised shading, climate control, presence automation, and wall-mounted room touch panels.',
        items: [
          'Multi-room dimming and architectural scene switches (Dining, Evening, Away)',
          'Motorised curtain & roller-blind integration with scheduled daylight scenes',
          'Smart air-conditioning and ceiling fan automation linked to room occupancy',
          'Leak, smoke, and gas safety sensors with immediate mobile notifications',
        ],
        tagNote: 'Configurable for multi-bedroom villas & apartments',
      },
      {
        title: 'COMPLETE SMART RESIDENCE',
        subtitle: 'Whole-Property Orchestration',
        summary:
          'Full-property engineering uniting smart automation, solar energy visibility, gate automation, surveillance, and central control panels.',
        items: [
          'Wall-mounted centralised home touch consoles for unified room & gate management',
          'Coordinated arrival/departure scenes linking automated gate, garage lighting, and indoor comfort',
          'Integration with hybrid solar inverter telemetry and smart load priorities',
          'Dedicated network VLANs and local automation controllers for privacy and resilience',
        ],
        tagNote: 'Custom architectural specification following site or plan review',
      },
    ],
    applications: [
      'New-build luxury residences & gated villas',
      'Boutique hotels & serviced apartments',
      'Executive suites & commercial reception spaces',
      'Refurbished apartments & modern townhouses',
    ],
    relatedSolutions: [
      {
        title: 'Enterprise Networks & Digital Infrastructure',
        summary: 'Reliable multi-zone Wi-Fi 6 and wired backbones required for dependable automation.',
      },
      {
        title: 'Advanced Security & Surveillance',
        summary: 'Keyless access, video intercoms, and perimeter monitoring unified with smart scenes.',
      },
    ],
    faqItems: [
      {
        question: 'When is the best time to involve Demi Tech Solutions for a smart home build?',
        answer:
          'Ideally during architectural MEP/first-fix wiring design so neutral wires, deep back-boxes, curtain power spurs, and Cat6A control points are built cleanly into the walls. Retrofit options are also possible depending on existing wiring.',
      },
      {
        question: 'Do your smart home categories come with fixed standard prices?',
        answer:
          'No. Lighting circuits, wall construction, room count, curtain spans, and retrofit conditions vary widely per building, so each tier is quoted specifically after reviewing architectural plans or conducting an assessment.',
      },
    ],
    ctaLabel: 'Design Your Smart Residence',
    preselectedService: 'Smart Homes & Building Automation',
  },
  {
    id: 'advanced-security',
    page: 'service-security',
    number: '03',
    shortTitle: 'Advanced Security',
    title: 'Advanced Security & Surveillance',
    headline: 'Engineered Protection Across Perimeters, Entries & Assets.',
    subheadline:
      'High-definition IP video surveillance, biometric access control, perimeter intrusion deterrence, and central monitoring designed for clear accountability.',
    summary:
      'We engineer structured physical security systems using dependable IP cameras, isolated network storage, perimeter sensors, access control, and vehicle telematics—without inflated hype.',
    image: '/assets/images/security_cctv_deployment_1793582463628.jpg',
    imageWebp: '/assets/images/security_cctv_deployment_1793582463628.webp',
    imageMobile: '/assets/images/security_cctv_deployment_1793582463628-mobile.webp',
    imageAlt:
      'Commercial IP surveillance camera mounted with weatherproof rigid metallic conduit along a modern building perimeter',
    scopeNote:
      'Security engineering enhances situational awareness, deterrence, and incident evidence capture; camera angles and retention duration are engineered to each site layout.',
    benefits: [
      {
        title: 'Elimination of Critical Blind Spots',
        description:
          'Camera focal lengths, mounting heights, and night-illumination ranges are planned against site entry routes and perimeter geometry.',
      },
      {
        title: 'Conduit-Protected Reliability',
        description:
          'External cabling is enclosed in galvanized rigid conduit or armored trunking to prevent weather degradation and tampering.',
      },
      {
        title: 'Segregated Security Networks',
        description:
          'Surveillance traffic sits on dedicated PoE switches and isolated VLANs so camera feeds remain private and never congest office networks.',
      },
      {
        title: 'Audit-Ready Retention',
        description:
          'Surveillance-grade RAID NVR storage and UPS backup preserve continuous event footage during unexpected grid interruptions.',
      },
    ],
    categories: [
      {
        title: 'Commercial & Institutional IP Surveillance',
        summary:
          'Hikvision and Dahua IP camera systems with dedicated NVR storage, motion zone configuration, and secure remote viewing.',
        items: [
          'Weatherproof IP67 outdoor perimeter and entry cameras',
          'Low-light night color optics for courtyards, gates, and loading bays',
          'Network Video Recorders (NVR) sized for 30 to 90+ days retention requirements',
          'Dedicated guard-house or control-room display consoles',
        ],
      },
      {
        title: 'Access Control & Visitor Management',
        summary:
          'Biometric, PIN, RFID card, and intercom access solutions that enforce structured entry governance across rooms and staff zones.',
        items: [
          'Fingerprint, PIN, and proximity card door controllers',
          'Time-and-attendance logging with configurable access schedules',
          'IP video intercoms linking main gates and reception desks with mobile unlock',
          'Pedestrian turnstiles, magnetic door locks, and fail-safe emergency release integration',
        ],
      },
      {
        title: 'Perimeter Protection & Intruder Alarms',
        summary:
          'Early-warning boundary security connecting perimeter beams, electric fencing integration, and alarm panels.',
        items: [
          'Multi-zone electric perimeter fencing coordinated with site safety signage',
          'Infrared perimeter beams, door/window magnetic contacts, and PIR motion sensors',
          'Audible siren alerts and GSM/mobile alarm event notifications',
          'Automated floodlight triggers paired with boundary motion zones',
        ],
      },
      {
        title: 'GPS Fleet Tracking & Asset Telematics',
        summary:
          'Visibility over commercial vehicles, delivery vans, and operational fleet routing.',
        items: [
          'Real-time GPS vehicle location, ignition status, and route history',
          'Geofence arrival/departure notifications for depots and client drop zones',
          'Driver behaviour metrics (overspeeding, harsh braking, idle alerts)',
          'Fleet dashboard access for operations and logistics supervisors',
        ],
      },
    ],
    applications: [
      'Gated estates & private residences',
      'Commercial office plazas & retail stores',
      'Warehouses, workshops & logistics yards',
      'Hospitals, clinics & pharmacies',
      'Schools, colleges & campus boundaries',
      'Hotels, resorts & conference venues',
    ],
    relatedSolutions: [
      {
        title: 'Electrical & Property Technology',
        summary: 'Automated gate motors, security lighting circuits, and backup power for continuous deterrence.',
      },
      {
        title: 'Enterprise Networks & Digital Infrastructure',
        summary: 'PoE switching, fiber links between buildings, and secure remote VPN camera access.',
      },
    ],
    faqItems: [
      {
        question: 'How do you keep remote CCTV viewing secure from unauthorised access?',
        answer:
          'We enforce unique per-device administrative credentials, disable insecure default ports, isolate cameras onto private VLANs, and configure encrypted remote access rather than exposing raw NVR ports publicly.',
      },
      {
        question: 'Do your systems integrate multiple brands or stay locked to one manufacturer?',
        answer:
          'We primarily work with proven commercial lines like Hikvision and Dahua alongside ONVIF-compatible hardware so existing functional cameras can often be consolidated cleanly where compatible.',
      },
    ],
    ctaLabel: 'Request Security Site Assessment',
    preselectedService: 'Advanced Security & Surveillance',
  },
  {
    id: 'enterprise-networking',
    page: 'service-networking',
    number: '04',
    shortTitle: 'Enterprise Networks',
    title: 'Enterprise Networks & Digital Infrastructure',
    headline: 'Resilient Connectivity Built for Critical Operations.',
    subheadline:
      'Structured Cat6A cabling, fiber optic backbones, MikroTik routing, managed multi-zone Wi-Fi, and redundant internet architecture across single and multi-building sites.',
    summary:
      'Slow Wi-Fi, unlabelled patch cables, and single-ISP downtime disrupt daily operations. We design tidy, segmented, and documented network backbones built to scale.',
    image: '/assets/images/network_datacenter_racks_1793582464826.jpg',
    imageWebp: '/assets/images/network_datacenter_racks_1793582464826.webp',
    imageMobile: '/assets/images/network_datacenter_racks_1793582464826-mobile.webp',
    imageAlt:
      'Structured enterprise server cabinet with tidy labeled patch panels, switching hardware, and organized cable management',
    scopeNote:
      'Every network rollout concludes with port mapping, VLAN documentation, and rack labeling so future IT staff can maintain the environment effortlessly.',
    benefits: [
      {
        title: 'Zero Cable Clutter',
        description:
          'Combed, velcro-bundled, tested, and clearly labeled horizontal runs, patch panels, and equipment cabinets.',
      },
      {
        title: 'Strict Traffic Segmentation',
        description:
          'Separate guest Wi-Fi, POS/financial terminals, IP cameras, and internal staff systems onto isolated VLANs.',
      },
      {
        title: 'Multi-ISP Failover Continuity',
        description:
          'Combine fiber primary links with Starlink or 4G/5G secondary links so critical sales and cloud apps keep operating.',
      },
      {
        title: 'Consistent Whole-Building Coverage',
        description:
          'Planned access-point placement eliminates dead zones in thick concrete buildings, hotels, and campuses.',
      },
    ],
    categories: [
      {
        title: 'BUSINESS CONNECTIVITY',
        subtitle: 'Reliable Office & Branch Networking',
        summary:
          'Clean connectivity foundations for growing offices, clinics, restaurants, and retail premises.',
        items: [
          'High-speed MikroTik and UniFi business routers with firewall protection',
          'Multi-WAN automatic failover (Fiber + Starlink / LTE backup)',
          'Seamless ceiling-mounted business Wi-Fi with captive guest portals',
          'Dedicated wired data points for POS terminals, printers, and workstations',
        ],
      },
      {
        title: 'ENTERPRISE INFRASTRUCTURE',
        subtitle: 'Structured Cabling & Multi-Floor Backbones',
        summary:
          'Full physical network layer engineering for commercial buildings, hospitals, campuses, and hospitality properties.',
        items: [
          'TIA/EIA structured Cat6 / Cat6A copper horizontal cabling and wall outlets',
          'Single-mode and multi-mode fiber optic inter-floor and inter-building links',
          'Wall-mount and floor-standing 19-inch server racks with online UPS power',
          'Layer 2/3 managed PoE switches, VLAN architecture, and encrypted branch VPNs',
        ],
      },
      {
        title: 'MANAGED NETWORK SERVICES',
        subtitle: 'Ongoing Visibility & Uptime Support',
        summary:
          'Proactive network monitoring, firmware hygiene, bandwidth policies, and rapid technical troubleshooting.',
        items: [
          'Centralized controller visibility for access points, switches, and gateways',
          'Scheduled router backup snapshots and controlled firmware updates',
          'Quality-of-Service (QoS) prioritization for voice calls, POS, and cloud ERP traffic',
          'Quarterly health reviews and priority SLA response under maintenance agreements',
        ],
      },
    ],
    applications: [
      'Corporate offices & financial firms',
      'Hotels, resorts & conference centers',
      'Hospitals & medical diagnostics clinics',
      'Schools, colleges & training centers',
      'Multi-tenant commercial developments',
      'Connected smart villas & residential compounds',
    ],
    relatedSolutions: [
      {
        title: 'Business Systems & Automation',
        summary: 'Reliable LAN/WAN connectivity keeps KRA eTIMS, M-Pesa callbacks, and cloud ERP responsive.',
      },
      {
        title: 'Intelligent Solar & Energy Management',
        summary: 'Keep switches, fiber ONTs, and Starlink online uninterrupted during grid blackouts.',
      },
    ],
    faqItems: [
      {
        question: 'Can you clean up an existing messy server rack without interrupting weekday work?',
        answer:
          'Yes. We audit existing active ports first, prepare a complete patch map, and schedule physical rack re-termination and labeling during off-peak hours or weekends to minimize operational disruption.',
      },
      {
        question: 'Do you configure Starlink together with local fiber providers?',
        answer:
          'Yes. We integrate Starlink into MikroTik or enterprise dual-WAN gateways configured for load balancing or automatic failover whenever primary fiber drops.',
      },
    ],
    ctaLabel: 'Request Network Infrastructure Audit',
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
      'Implementation, configuration, and ongoing support for POS, restaurant and retail operations, ERPNext, Dolibarr, M-Pesa workflows, KRA eTIMS compliance, and hospital systems.',
    summary:
      'We help businesses replace disconnected spreadsheets and manual receipts with unified operational software connecting inventory, sales, payments, tax compliance, and executive reporting.',
    image: '/assets/images/pos_retail_automation_1793582465220.jpg',
    imageWebp: '/assets/images/pos_retail_automation_1793582465220.webp',
    imageMobile: '/assets/images/pos_retail_automation_1793582465220-mobile.webp',
    imageAlt:
      'Modern commercial Point of Sale touchscreen workstation and thermal receipt printing station in retail counter',
    scopeNote:
      'Demi Tech Solutions provides professional implementation, configuration, workflow integration, hardware setup, staff training, and ongoing technical support. Third-party platforms such as ERPNext and Dolibarr remain governed by their respective licenses and trademarks.',
    benefits: [
      {
        title: 'Reduced Manual Reconciliation',
        description:
          'Align cashier shifts, M-Pesa settlements, stock deductions, and supplier invoices inside one auditable ledger.',
      },
      {
        title: 'Streamlined Tax & Payment Readiness',
        description:
          'Configure compliant KRA eTIMS fiscal workflows and Safaricom M-Pesa Till / Paybill verification tailored to your sales environment.',
      },
      {
        title: 'Real-Time Multi-Branch Visibility',
        description:
          'Track stock movements, sales margins, reorder alerts, and branch performance without waiting for end-of-month paperwork.',
      },
      {
        title: 'Practical Staff Onboarding',
        description:
          'Hands-on training for cashiers, storekeepers, clinicians, and managers ensures systems are actually adopted on day one.',
      },
    ],
    categories: [
      {
        title: 'ERP & Business Management (ERPNext & Dolibarr)',
        summary:
          'End-to-end ERP implementation, chart-of-accounts configuration, inventory workflows, procurement, HR, and management dashboards.',
        items: [
          'ERPNext and Dolibarr implementation, hosting configuration, and workflow tailoring',
          'Multi-warehouse stock tracking, purchase orders, and supplier billing',
          'Role-based staff permissions, audit trails, and approval hierarchies',
          'Executive financial summaries, aging receivables, and inventory valuation reports',
        ],
      },
      {
        title: 'Retail & Hospitality POS Systems',
        summary:
          'Fast, dependable front-of-house Point of Sale hardware and software configured for supermarkets, shops, pharmacies, bars, and restaurants.',
        items: [
          'Touchscreen POS terminals, thermal receipt printers, cash drawers & barcode scanners',
          'Restaurant table management, kitchen order printing (KDS), and split billing',
          'Offline-tolerant checkout workflows with shift-closing cash accountability',
          'Multi-branch price lists, batch/expiry tracking, and barcode label printing',
        ],
      },
      {
        title: 'M-Pesa & KRA eTIMS Integration',
        summary:
          'Automating Kenyan statutory invoicing and digital mobile money confirmation directly at checkout.',
        items: [
          'KRA eTIMS invoice signing and QR verification integration workflows',
          'Safaricom M-Pesa Till, Paybill, and STK Push transaction reconciliation setup',
          'Receipt formatting with statutory details and instant digital audit records',
          'Exception handling protocols for temporary internet interruptions',
        ],
      },
      {
        title: 'Hospital, Clinic & Custom Workflow Systems',
        summary:
          'Structured digital records and billing systems designed for private medical centers and specialized service operators.',
        items: [
          'Patient registration, triage queues, consultation notes, lab, and pharmacy billing',
          'Controlled user permissions aligned with medical confidentiality obligations',
          'Custom operational reporting, automated alerts, and legacy data migration',
          'Ongoing SLA support, scheduled backups, and software maintenance',
        ],
      },
    ],
    applications: [
      'Supermarkets, mini-marts & hardware outlets',
      'Hotels, restaurants, lounges & cafés',
      'Clinics, pharmacies & diagnostic centers',
      'Wholesale distributors & agro-vet suppliers',
      'Manufacturing & service enterprises',
    ],
    relatedSolutions: [
      {
        title: 'Enterprise Networks & Digital Infrastructure',
        summary: 'Stable local networks, dual-ISP failover, and server backups that keep software online.',
      },
      {
        title: 'Advanced Security & Surveillance',
        summary: 'High-definition cameras aligned cleanly over POS checkout counters for cashier verification.',
      },
    ],
    faqItems: [
      {
        question: 'Do you own or sell ERPNext or Dolibarr as proprietary software?',
        answer:
          'No. ERPNext and Dolibarr are established open/third-party enterprise platforms governed by their respective licenses. Demi Tech Solutions provides expert implementation, configuration, Kenyan integration (M-Pesa/eTIMS), hosting architecture, training, and ongoing support.',
      },
      {
        question: 'Can you deploy both the POS hardware and software together?',
        answer:
          'Yes. We supply compatible POS terminals, thermal printers, scanners, and cash drawers pre-tested with the software environment, network, and UPS backup.',
      },
    ],
    ctaLabel: 'Discuss Business Systems Project',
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
      'Distribution board upgrades, surge & lightning protection, gate automation, security lighting, generator integration, and water automation—built cleanly.',
    summary:
      'Smart technology fails fast when underlying electrical wiring, earthing, and protection are neglected. We engineer clean electrical distribution and property automation coordinated alongside our low-voltage technology stack.',
    image: '/assets/images/division_electrical_tech_1794513114834.jpg',
    imageWebp: '/assets/images/division_electrical_tech_1794513114834.webp',
    imageMobile: '/assets/images/division_electrical_tech_1794513114834-mobile.webp',
    imageAlt:
      'Organized commercial electrical distribution board with Type 1+2 surge protection devices and labeled circuit breakers',
    scopeNote:
      'Low-voltage technology integration and regulated electrical installation work are distinct engineering disciplines. Where regulated electrical installation or certification is required, work is undertaken or supervised by appropriately licensed electrical personnel in compliance with applicable Kenyan safety standards.',
    benefits: [
      {
        title: 'Distinguished Discipline Execution',
        description:
          'Low-voltage data/security runs are properly segregated from high-voltage power circuits for safety and zero interference.',
      },
      {
        title: 'Surge & Lightning Resilience',
        description:
          'Layered surge protection and verified earthing reduce expensive damage to inverters, NVR units, TVs, and POS equipment.',
      },
      {
        title: 'Automated Property Convenience',
        description:
          'Motorised gates, automated water pumping, and dusk-to-dawn security lighting elevate daily property management.',
      },
      {
        title: 'Backup Changeover Coordination',
        description:
          'Clean sub-distribution separates essential backup loads from heavy machinery for predictable generator and UPS runtime.',
      },
    ],
    categories: [
      {
        title: 'Residential & Commercial Electrical Works',
        summary:
          'Structured wiring, distribution board refurbishment, circuit balancing, and clean labeling executed with licensed electrical personnel.',
        items: [
          'New distribution board installations, breaker sizing, and neat circuit labeling',
          'Fault-finding, phase load balancing, and essential-vs-non-essential circuit splitting',
          'Socket, lighting, and dedicated appliance/equipment power point installation',
          'Earthing testing and corrective copper earth-electrode grounding upgrades',
        ],
      },
      {
        title: 'Surge, Lightning Protection & Backup Integration',
        summary:
          'Critical infrastructure safeguarding delicate property electronics and managing power source transitions cleanly.',
        items: [
          'Type 1 + Type 2 Surge Protective Devices (SPD) across main and sub-distribution panels',
          'Generator automatic transfer switch (ATS) and inverter changeover coordination',
          'Online double-conversion UPS wiring for diagnostic rooms and server racks',
          'Voltage protection relays for three-phase motors and cold-storage compressors',
        ],
      },
      {
        title: 'Perimeter & Property Automation',
        summary:
          'Everyday electromechanical systems integrated neatly with property access and security controls.',
        items: [
          'Sliding and swing automated gate motors with battery backup & remote/app release',
          'Electric perimeter fence energizer coordination and safety warning signage',
          'Photocell & timer-controlled outdoor floodlights and compound pathway lighting',
          'Garage door automation and barrier boom arms for commercial parking entries',
        ],
      },
      {
        title: 'Water & Utility Control Automation',
        summary:
          'Prevent pump burnouts and tank overflows with automated fluid level and pressure sensing.',
        items: [
          'Overhead and underground water tank float/level controller automation',
          'Dry-run pump protection and booster pump scheduling',
          'Smart water pump monitoring for estates, lodges, and commercial premises',
        ],
      },
    ],
    applications: [
      'Residential villas & gated housing estates',
      'Commercial complexes & office blocks',
      'Hotels, resorts & apartment developments',
      'Medical clinics, workshops & light industrial plants',
    ],
    relatedSolutions: [
      {
        title: 'Intelligent Solar & Energy Management',
        summary: 'Coordinating distribution boards directly with hybrid solar inverters and LiFePO4 battery banks.',
      },
      {
        title: 'Smart Homes & Building Automation',
        summary: 'Neutral-ready lighting circuits and automated gate scenes for whole-home convenience.',
      },
    ],
    faqItems: [
      {
        question: 'How do you handle electrical licensing and statutory safety requirements?',
        answer:
          'We explicitly separate low-voltage ELV integration (CCTV, data, smart controls) from regulated mains electrical installation. Mains electrical design, distribution boards, and earthing work requiring statutory licensing are executed by appropriately licensed electrical personnel.',
      },
      {
        question: 'Can you upgrade an older distribution board before we install solar or smart systems?',
        answer:
          'Yes, and we strongly encourage it. Auditing breakers, earthing resistance, and essential-circuit separation before installing inverters or smart switches prevents nuisance trips and safety hazards.',
      },
    ],
    ctaLabel: 'Book Electrical & Property Assessment',
    preselectedService: 'Electrical & Property Technology',
  },
];

export const getDivisionByPage = (page: string): EngineeringDivisionDetail | undefined =>
  ENGINEERING_DIVISIONS.find((d) => d.page === page);

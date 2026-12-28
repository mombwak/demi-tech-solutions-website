import html
import json
import os
import re
import shutil
import zipfile

dist_dir = 'dist'
output_zip = 'public_html_deployment.zip'
SITE_BASE = 'https://www.demitechsolutions.com'

if not os.path.exists(dist_dir):
    print(f"Error: {dist_dir} does not exist.")
    exit(1)

# Remove any existing zip in dist to prevent recursion
dist_zip_path = os.path.join(dist_dir, output_zip)
if os.path.exists(dist_zip_path):
    os.remove(dist_zip_path)

# Mirror image assets into both /assets/images and /src/assets/images in dist for path compatibility
if os.path.exists('public/assets/images'):
    os.makedirs(os.path.join(dist_dir, 'assets', 'images'), exist_ok=True)
    os.makedirs(os.path.join(dist_dir, 'src', 'assets', 'images'), exist_ok=True)
    for img_file in os.listdir('public/assets/images'):
        src_f = os.path.join('public/assets/images', img_file)
        if os.path.isfile(src_f):
            shutil.copy2(src_f, os.path.join(dist_dir, 'assets', 'images', img_file))
            shutil.copy2(src_f, os.path.join(dist_dir, 'src', 'assets', 'images', img_file))

# Ensure .htaccess, sitemap.xml, llms.txt are fresh in dist
for root_public_file in ['.htaccess', 'sitemap.xml', 'llms.txt']:
    src_public = os.path.join('public', root_public_file)
    if os.path.exists(src_public):
        shutil.copy2(src_public, os.path.join(dist_dir, root_public_file))

# Ensure db schema is included in dist
if os.path.exists('db/schema.sql'):
    os.makedirs(os.path.join(dist_dir, 'db'), exist_ok=True)
    shutil.copy2('db/schema.sql', os.path.join(dist_dir, 'db', 'schema.sql'))

# Ensure native PHP API endpoints in public/api are copied to dist/api
if os.path.exists('public/api'):
    shutil.copytree('public/api', os.path.join(dist_dir, 'api'), dirs_exist_ok=True)

# ---------------------------------------------------------------------------
# Generate route-specific prerendered SEO HTML fallbacks in dist/<route>/index.html
# Preserves full Vite JS/CSS bundle while delivering exact route metadata on first byte
# ---------------------------------------------------------------------------
PRERENDER_ROUTES = [
    {
        'slug': 'solutions',
        'title': 'Integrated Technology Solutions | Demi Tech Solutions Kenya',
        'description': 'Configurable multi-system technology architectures for smart residences, hotels, commercial facilities, institutions, and energy-independent businesses in Kenya.',
        'h1': 'INTEGRATED TECHNOLOGY SOLUTIONS.',
        'eyebrow': 'Unified Infrastructure Architectures · Kenya',
        'breadcrumb': 'Integrated Solutions',
        'service_type': 'Integrated Technology Infrastructure',
    },
    {
        'slug': 'maintenance',
        'title': 'Maintenance & Monitoring SLA Contracts | Demi Tech Solutions Kenya',
        'description': 'Preventative maintenance, NVR & solar health checks, daily SQL/ERP backups, and priority SLA engineering retainers for SMEs and estates across Kenya.',
        'h1': 'PREVENT SYSTEM FAILURES BEFORE THEY COST YOU SALES OR EVIDENCE.',
        'eyebrow': 'Recurring Reliability · SLA Retainers Across Kenya',
        'breadcrumb': 'Maintenance & Monitoring Contracts',
        'service_type': 'Preventative Maintenance & Remote System Monitoring SLA',
    },
    {
        'slug': 'services/solar-energy-management',
        'title': 'Solar Backup Systems Kenya | Demi Tech Solutions',
        'description': 'Engineered hybrid solar backup systems Kenya with LiFePO4 battery storage, surge protection & energy monitoring across Kisumu, Western Kenya & Nairobi.',
        'h1': 'INTELLIGENT SOLAR & ENERGY MANAGEMENT.',
        'eyebrow': 'Engineering Division 01 · Power Resilience',
        'breadcrumb': 'Solar & Energy Management',
        'service_type': 'Intelligent Solar & Energy Management',
    },
    {
        'slug': 'services/smart-homes-automation',
        'title': 'Smart Homes & Automation Kenya | Demi Tech Solutions',
        'description': 'Centralised smart lighting, climate control, motorised shading, smart locks & building automation for residences and hospitality properties in Kenya.',
        'h1': 'SMART HOMES & BUILDING AUTOMATION.',
        'eyebrow': 'Engineering Division 02 · Environment Intelligence',
        'breadcrumb': 'Smart Homes & Automation',
        'service_type': 'Smart Homes & Building Automation',
    },
    {
        'slug': 'services/advanced-security',
        'title': 'CCTV Installation Kisumu & Security Systems | Demi Tech',
        'description': 'CCTV installation Kisumu, biometric access control Kenya, electric fence installation Kisumu, intruder alarms & Hikvision/Dahua/ZKTeco systems.',
        'h1': 'CCTV SURVEILLANCE & SECURITY INSTALLATIONS.',
        'eyebrow': 'Engineering Division 03 · Perimeter & Asset Integrity',
        'breadcrumb': 'CCTV Surveillance & Security Installations',
        'service_type': 'CCTV Surveillance & Security Installations',
    },
    {
        'slug': 'services/enterprise-networking',
        'title': 'Network Installation Kisumu & Cabling | Demi Tech',
        'description': 'Network installation Kisumu, structured cabling Kenya, fiber backbones, MikroTik dual-WAN failover & enterprise IT infrastructure services Kenya.',
        'h1': 'ENTERPRISE NETWORKS & DIGITAL INFRASTRUCTURE.',
        'eyebrow': 'Engineering Division 04 · Carrier-Grade Connectivity',
        'breadcrumb': 'Enterprise Networks & Infrastructure',
        'service_type': 'Enterprise Networks & Digital Infrastructure',
    },
    {
        'slug': 'services/business-systems-automation',
        'title': 'POS Systems Kisumu & Business Automation | Demi Tech',
        'description': 'POS systems Kisumu, business automation Kenya, ERPNext & Dolibarr workflows, M-Pesa reconciliation & KRA eTIMS integration for growing SMEs.',
        'h1': 'POS SYSTEMS & BUSINESS AUTOMATION.',
        'eyebrow': 'Engineering Division 05 · Commercial & Institutional Platforms',
        'breadcrumb': 'POS Systems & Business Automation',
        'service_type': 'POS Systems & Business Automation',
    },
    {
        'slug': 'services/electrical-property-technology',
        'title': 'Electrical & Property Technology Kenya | Demi Tech',
        'description': 'Clean distribution boards, surge & lightning protection, automated gates, security lighting & UPS/generator changeover with licensed execution.',
        'h1': 'ELECTRICAL & PROPERTY TECHNOLOGY.',
        'eyebrow': 'Engineering Division 06 · Foundational Site Power',
        'breadcrumb': 'Electrical & Property Technology',
        'service_type': 'Electrical & Property Technology Engineering',
    },
    {
        'slug': 'services/technology-sourcing',
        'title': 'Technology Sourcing & Procurement Kenya | Demi Tech',
        'description': 'Genuine CCTV, solar inverters, LiFePO4 batteries, laptops, servers, networking & POS hardware sourcing and procurement advisory across Kenya.',
        'h1': 'THE RIGHT TECHNOLOGY. WITHOUT THE GUESSWORK.',
        'eyebrow': 'Engineering Division 07 · Technology Sourcing & Procurement',
        'breadcrumb': 'Technology Sourcing & Procurement',
        'service_type': 'Technology Sourcing & Equipment Procurement Advisory',
        'faqs': [
            {
                'q': 'Can I buy hardware through Demi Tech Solutions even if I already have an installer?',
                'a': 'Yes. You can engage us purely for equipment specification and sourcing supply, or bundle procurement with scheduled installation and commissioning.'
            },
            {
                'q': 'Why are equipment prices not listed online?',
                'a': 'Component costs fluctuate with currency movement, exact capacity specs, warranty tiers, and project quantities. We issue tailored, transparent quotations after reviewing your intended application.'
            },
            {
                'q': 'What if I do not know which equipment model I need?',
                'a': 'Use the "I am not sure what equipment I need" toggle on our procurement form or describe what you want to achieve, and an engineer will recommend compatible options.'
            }
        ],
    },
    {
        'slug': 'services/erpnext-implementation',
        'title': 'ERPNext Implementation Kenya | Demi Tech Solutions',
        'description': 'Open-source ERPNext implementation Kenya: deployment, POS configuration, inventory, accounting, data migration & ongoing technical support.',
        'h1': 'ERPNEXT CONFIGURATION, DEPLOYMENT & SUPPORT.',
        'eyebrow': 'Engineering Division 08 · ERPNext Systems',
        'breadcrumb': 'ERPNext Configuration & Support',
        'service_type': 'ERPNext Configuration, Deployment & Support',
        'faqs': [
            {
                'q': 'Does ERPNext require mandatory recurring per-user software license fees?',
                'a': 'No. ERPNext is an open-source business management platform, so it does not require mandatory recurring platform license fees. With Demi Tech Solutions, you pay transparently for technical installation, business configuration, custom integrations, staff training, and ongoing support agreements where needed.'
            },
            {
                'q': 'Can you migrate our current stock items and customer balances into ERPNext?',
                'a': 'Yes. We structure and clean existing Excel spreadsheets or database exports—standardizing SKUs, barcodes, tax brackets, and opening stock valuations prior to launch.'
            },
            {
                'q': 'Can ERPNext integrate with commercial POS hardware, M-Pesa, and existing networks?',
                'a': 'Yes. We configure ERPNext POS profiles alongside barcode scanners, 80mm receipt printers, UPS-backed counter cabling, and local M-Pesa / KRA eTIMS workflows.'
            }
        ],
    },
    {
        'slug': 'services/sql-metabase-bi',
        'title': 'SQL & Metabase BI Dashboards Kenya | Demi Tech',
        'description': 'Read-only SQL Server, MySQL & PostgreSQL integration with Metabase BI dashboards for real-time sales, stock & POS reporting across Kenya.',
        'h1': 'SQL DATABASE INTEGRATION & METABASE BUSINESS INTELLIGENCE.',
        'eyebrow': 'Engineering Division 09 · SQL & Metabase BI',
        'breadcrumb': 'SQL & Metabase Business Intelligence',
        'service_type': 'SQL Database Integration & Metabase Business Intelligence',
        'faqs': [
            {
                'q': 'Do we have to replace our existing POS or accounting software to use Metabase?',
                'a': 'No. As long as your current POS, ERP, or management software stores records in Microsoft SQL Server, MySQL, MariaDB, or PostgreSQL, we connect Metabase cleanly to visualise your existing operational data without replacing your software.'
            },
            {
                'q': 'Could Metabase dashboards modify or delete records in our live database?',
                'a': 'No. We configure dedicated read-only SQL reporting user accounts and secure network tunnels so Metabase can only read approved tables or summary views for dashboards.'
            },
            {
                'q': 'Can we access our Metabase dashboards remotely while away from the shop or office?',
                'a': 'Yes. We configure secure remote HTTPS/VPN access and automated scheduled executive summaries so owners can review daily revenue, stock alerts, and margins safely from anywhere.'
            }
        ],
    },
    {
        'slug': 'projects',
        'title': 'Project Experience & Capabilities Showcase | Demi Tech Solutions',
        'description': 'Explore Demi Tech Solutions reference engineering architectures and authorized project deliverables across residential, hospitality, commercial, and institutional sectors.',
        'h1': 'REFERENCE ARCHITECTURES & PROJECT CAPABILITIES.',
        'eyebrow': 'Deployment Portfolio · Kisumu & Nationwide',
        'breadcrumb': 'Project Experience',
        'service_type': None,
    },
    {
        'slug': 'about',
        'title': 'About Demi Tech Solutions | Mission, Vision & Leadership Statement',
        'description': 'Mission, vision, director statement, and remote-first, field-dispatched engineering philosophy of Demi Tech Solutions across Kisumu, Western Kenya, and Nairobi.',
        'h1': 'ABOUT DEMI TECH SOLUTIONS.',
        'eyebrow': 'Engineering-Led Technology Integrator · Kenya',
        'breadcrumb': 'About Us',
        'service_type': None,
    },
    {
        'slug': 'insights',
        'title': 'Engineering Insights & Technical Guides | Demi Tech Solutions',
        'description': 'Technical articles covering hybrid solar storage design, smart building readiness, KRA eTIMS integration, structured cabling, and electrical surge protection in Kenya.',
        'h1': 'ENGINEERING INSIGHTS & ADVISORIES.',
        'eyebrow': 'Technical Knowledge Base',
        'breadcrumb': 'Engineering Insights',
        'service_type': None,
    },
    {
        'slug': 'proposals',
        'title': 'Request an Engineering Proposal | Demi Tech Solutions Kenya',
        'description': 'Submit structured requirements for residential, hospitality, commercial, or institutional technology infrastructure projects across Kenya.',
        'h1': 'REQUEST AN ENGINEERING PROPOSAL.',
        'eyebrow': 'Structured Scope, BOQ & Tender Desk',
        'breadcrumb': 'Request Proposal',
        'service_type': None,
    },
    {
        'slug': 'investors',
        'title': 'OEM Manufacturers & Strategic Partners | Demi Tech Solutions',
        'description': 'Manufacturer integration partnerships, software implementation alliances, and infrastructure collaboration across Kenya and East Africa.',
        'h1': 'OEM MANUFACTURERS & STRATEGIC PARTNERS.',
        'eyebrow': 'Vendor & Implementation Alliances',
        'breadcrumb': 'Strategic Partners',
        'service_type': None,
    },
    {
        'slug': 'technician-network',
        'title': 'Independent Technician Network | Demi Tech Solutions Kenya',
        'description': 'Apply to collaborate with Demi Tech Solutions as a verified independent field technician or specialist across counties in Kenya.',
        'h1': 'INDEPENDENT TECHNICIAN COLLABORATION.',
        'eyebrow': 'Verified Field Engineering Network · 47 Counties',
        'breadcrumb': 'Technician Network',
        'service_type': None,
    },
    {
        'slug': 'contact',
        'title': 'Contact & Project Enquiry | Demi Tech Solutions Kenya',
        'description': 'Start a project enquiry or schedule a technical consultation with Demi Tech Solutions. Remote-first engineering serving Kisumu, Western Kenya, and Nairobi.',
        'h1': 'CONTACT & PROJECT ENQUIRY DESK.',
        'eyebrow': 'By Advance Appointment · Kisumu & Kenya',
        'breadcrumb': 'Contact & Consultation',
        'service_type': None,
    },
    {
        'slug': 'solutions/rescue-existing-tech',
        'title': 'Rescue & Optimize Existing Tech Systems | Demi Tech Solutions',
        'description': 'Fix orphaned Hikvision/Dahua DVRs, unstable Wi-Fi, slow POS/SQL databases, M-Pesa/eTIMS gaps, and undersized solar backup systems across Kenya and globally remote.',
        'h1': 'Rescue & Optimize Your Existing Tech Systems',
        'eyebrow': 'Track 01 · Rescue & Optimize Existing Tech',
        'breadcrumb': 'Rescue & Optimize Existing Tech',
        'service_type': 'Technology Recovery, Audit & Stabilization',
    },
    {
        'slug': 'solutions/new-deployments',
        'title': 'Turnkey New Build Tech Deployments Kenya | Demi Tech Solutions',
        'description': 'Standardized CCTV, structured cabling, smart locks, hybrid solar + backup, and self-hosted ERPNext/Dolibarr/SambaPOS deployments for new sites in Kenya.',
        'h1': 'Deploy & Standardize New Build Infrastructure',
        'eyebrow': 'Track 02 · New Build Infrastructure',
        'breadcrumb': 'Deploy & Standardize New Builds',
        'service_type': 'Turnkey New Build Infrastructure Deployment',
    },
    {
        'slug': 'services/erpnext-dolibarr-etims',
        'title': 'ERPNext, Dolibarr & KRA eTIMS Integration | Demi Tech Solutions',
        'description': 'Deploy or rescue ERPNext and Dolibarr with KRA eTIMS invoicing readiness, M-Pesa Till/Paybill reconciliation, and multi-branch POS automation. Kenya & Global Remote.',
        'h1': 'ERPNext, Dolibarr & KRA eTIMS Integration',
        'eyebrow': 'Hybrid (Kenya & Remote) · ERP & Compliance',
        'breadcrumb': 'ERPNext, Dolibarr & eTIMS',
        'service_type': 'ERPNext, Dolibarr & KRA eTIMS Workflow Engineering',
    },
    {
        'slug': 'services/metabase-pos-bi-reporting',
        'title': 'Metabase BI & POS SQL Reporting Dashboards | Demi Tech Solutions',
        'description': 'Connect SambaPOS, ERPNext, SQL Server, MySQL or PostgreSQL to real-time Metabase dashboards for margin, void, shrinkage and multi-branch reporting worldwide.',
        'h1': 'Metabase BI & Read-Only POS SQL Reporting',
        'eyebrow': 'Remote (Global) · Business Intelligence',
        'breadcrumb': 'Metabase POS BI Reporting',
        'service_type': 'Metabase BI & Read-Only POS SQL Reporting',
    },
    {
        'slug': 'services/cctv-network-stabilization',
        'title': 'CCTV & Network Stabilization Kenya | Demi Tech Solutions',
        'description': 'Recover orphaned Hikvision/Dahua DVRs, eliminate Wi-Fi dead zones, fix MikroTik failover, and map blind-spot cameras over tills and stores across Kenya.',
        'h1': 'CCTV Recovery & Network Stabilization',
        'eyebrow': 'On-Site (Kenya) · Security & Connectivity',
        'breadcrumb': 'CCTV & Network Stabilization',
        'service_type': 'CCTV Recovery & Network Stabilization',
    },
    {
        'slug': 'services/solar-backup-resilience',
        'title': 'Solar Backup Sizing & Power Resilience Kenya | Demi Tech',
        'description': 'Fix undersized solar inverters and frequent power drops. Load-audited hybrid solar, LiFePO4 battery storage, surge protection & UPS backup in Kenya.',
        'h1': 'Solar Backup Sizing & Power Resilience',
        'eyebrow': 'On-Site (Kenya) · Energy Independence',
        'breadcrumb': 'Solar & Backup Resilience',
        'service_type': 'Solar Backup Sizing & Power Resilience Engineering',
    },
    {
        'slug': 'global-remote-engineering',
        'title': 'Global Remote ERP, SQL & BI Engineering | Demi Tech Solutions',
        'description': 'Remote technical engineering worldwide: ERPNext/Dolibarr configuration, Metabase SQL BI dashboards, API/webhook workflows, payment reconciliation & technical audits.',
        'h1': 'Global Remote ERP, SQL BI & Workflow Engineering',
        'eyebrow': 'Remote (Global) · Cross-Border Delivery',
        'breadcrumb': 'Global Remote Engineering',
        'service_type': 'Remote ERP, SQL BI & Workflow Engineering',
    },
    {
        'slug': 'cctv-installation-prices-kenya',
        'title': 'Hikvision CCTV Installation Prices in Kenya | Demi Tech Solutions',
        'description': 'Explore Hikvision CCTV installation prices in Kenya. Compare analogue HD and IP CCTV packages, transparent installation charges, warranty and professional after-sales support.',
        'h1': 'Hikvision CCTV Installation Prices in Kenya',
        'eyebrow': 'Hikvision CCTV Pricing Guide · Kenya',
        'breadcrumb': 'CCTV Installation Prices Kenya',
        'service_type': 'Hikvision CCTV Supply & Installation',
        'faqs': [
            {
                'q': 'How much does CCTV installation cost in Kenya?',
                'a': 'Indicative Hikvision equipment budgets from Demi Tech Solutions start from KES 20,000 for a 2-camera Analogue HD setup and KES 30,000 for a 2-camera IP setup, scaling up to 64-camera systems. Installation labour is calculated separately at 25% of the equipment cost. Additional materials such as extended cabling, conduits, trunking, civil works, or UPS backup are quoted separately after site assessment.'
            },
            {
                'q': 'What is the difference between analogue and IP CCTV?',
                'a': 'Analogue HD (Turbo HD) systems connect cameras to a compatible DVR using coaxial cabling and offer a cost-effective path for homes, shops, and straightforward upgrades. IP CCTV systems connect network cameras to a compatible NVR using structured Ethernet and PoE infrastructure where applicable, making them well suited for higher scalability, multi-zone sites, and network-integrated commercial security.'
            },
            {
                'q': 'How much does installation labour cost?',
                'a': 'Installation labour is charged transparently at 25% of the equipment cost. For example, if your equipment estimate is KES 45,000, the installation labour is KES 11,250, bringing the estimated subtotal (before any extra site materials) to KES 56,250.'
            },
            {
                'q': 'Do you install genuine Hikvision cameras?',
                'a': 'Yes. Demi Tech Solutions supplies and installs genuine Hikvision CCTV equipment, configures compatible DVR or NVR recording systems, and provides professional after-sales technical support for homes, businesses, and industrial sites across Kenya.'
            },
            {
                'q': 'Does Demi Tech provide a warranty?',
                'a': 'Yes. Every installation includes a 12-month installation workmanship warranty covering workmanship defects, installation-related cable termination faults, and configuration issues attributable to our installation. Hardware defects are handled according to applicable manufacturer or supplier warranties. Physical damage, lightning, electrical surges, unauthorised modifications, and third-party interference are excluded unless separately covered.'
            },
            {
                'q': 'Do you provide CCTV maintenance?',
                'a': 'Yes. After the initial 12-month installation workmanship warranty, maintenance, servicing, and technical support may attract additional charges. Clients can opt into DEMI TECH CCTV CARE for camera cleaning, functionality inspection, HDD health checks, recording verification, network connectivity checks, DVR/NVR configuration inspection, and preventive maintenance reporting. Contact us to request a maintenance quote tailored to your system.'
            },
            {
                'q': 'Can I install 6, 12 or 24 cameras?',
                'a': 'Yes. You are not limited to standard 2, 4, 8, 16, 32, or 64 camera counts. We design custom camera layouts for 3, 6, 12, 20, 24, 48, or more than 64 cameras. Non-standard counts shown in our calculator provide a preliminary estimate that is confirmed following technical assessment of recorder channel sizing, camera placement, and cabling routes.'
            },
            {
                'q': 'Can I view my cameras remotely using my phone?',
                'a': 'Yes. When internet connectivity is available at the premises, we configure remote viewing on compatible mobile and desktop applications during handover so you can monitor live feeds and playback securely from anywhere.'
            },
            {
                'q': 'Do you install CCTV outside Kisumu?',
                'a': 'Yes. While our field coordination base is in Kisumu serving Western Kenya (including Siaya, Busia, Vihiga, Homa Bay, Oyugis, Migori, Kisii, Kakamega, and Bungoma), we schedule commercial, residential, and industrial CCTV installations across Kenya subject to project scope and mobilisation.'
            },
            {
                'q': 'Can I upgrade my existing CCTV system?',
                'a': 'Yes. We assess existing coaxial or Cat6 cabling, cameras, DVR/NVR units, hard drives, and network links to advise whether a targeted camera/recorder upgrade, system stabilisation, or phased migration to IP CCTV gives you the best reliability and value.'
            },
        ],
    },
    {
        'slug': 'calculators',
        'title': 'Interactive Quotation Calculators | Demi Tech Solutions Kenya',
        'description': 'Estimate Hikvision CCTV installations, solar backup sizing, office networking, and POS system scope with Demi Tech Solutions free interactive calculators for Kenya.',
        'h1': 'Estimate Your CCTV, Solar, Network & POS Project',
        'eyebrow': 'Interactive Engineering Estimators · Free & No Sign-Up',
        'breadcrumb': 'Quotation Calculators',
        'service_type': 'Technology Quotation & Sizing Estimators',
    },
    {
        'slug': 'services/remote-it-support',
        'title': 'Remote IT Support Kenya | Windows, Network, ERP & POS | Demi Tech Solutions',
        'description': 'Secure remote computer troubleshooting, Windows, Wi-Fi, Outlook, Microsoft 365, POS, ERPNext, SQL, and backup support across Kenya. Explicit approval required; unattended access disabled by default.',
        'h1': 'Secure Remote Computer Troubleshooting & Technical Support Across Kenya',
        'eyebrow': 'Division 10 · Remote IT Support · Kenya',
        'breadcrumb': 'Remote IT Support',
        'service_type': 'Remote IT Support & Technical Troubleshooting',
    },
    {
        'slug': 'support',
        'title': 'Technical Support Portal | Submit or Track Ticket | Demi Tech Solutions',
        'description': 'Submit a technical support ticket, upload error screenshots securely, track DTS-TKT ticket status, view authorised remote session logs, and share satisfaction feedback.',
        'h1': 'Submit a Support Ticket or Track Progress',
        'eyebrow': 'Automated Technical Support Portal',
        'breadcrumb': 'Technical Support Portal',
        'service_type': None,
    },
    {
        'slug': 'solutions/contractors-and-developers',
        'title': 'Contractors & Property Developers Partner Desk | Demi Tech Solutions Kenya',
        'description': 'Technology engineering partner for developers, main contractors, QSs, and architects: CCTV, structured cabling, fibre, access control, solar backup, BOQs, and maintenance contracts.',
        'h1': 'Technology Engineering Partner for Contractors & Property Developers',
        'eyebrow': 'B2B Implementation Partner · Kenya',
        'breadcrumb': 'Contractors & Developers',
        'service_type': 'Contractor & Property Developer Technology Integration',
    },
    {
        'slug': 'partnerships',
        'title': 'Investors & Strategic Partnerships | Demi Tech Solutions Kenya',
        'description': 'Partner with Demi Tech Solutions across OEM technology distribution, managed IT services, solar resilience, enterprise software, and regional technical support in East Africa.',
        'h1': 'Partnering to Scale Integrated Technology Engineering Across Kenya',
        'eyebrow': 'Strategic Partnerships · A Division of Demi Tracking Enterprises',
        'breadcrumb': 'Partnerships & Investors',
        'service_type': None,
    },
    {
        'slug': 'privacy-policy',
        'title': 'Privacy Policy & Data Protection Notice | Demi Tech Solutions Kenya',
        'description': 'How Demi Tech Solutions collects, processes, protects, and retains personal data in alignment with the Constitution of Kenya Article 31 and the Data Protection Act, 2019.',
        'h1': 'Privacy Policy & Data Protection Notice',
        'eyebrow': 'Legal & Data Protection · Kenya',
        'breadcrumb': 'Privacy Policy',
        'service_type': None,
    },
    {
        'slug': 'cookie-policy',
        'title': 'Cookie & Local Storage Policy | Demi Tech Solutions',
        'description': 'Details on strictly necessary storage, optional analytics, and consent preference management on www.demitechsolutions.com.',
        'h1': 'Cookie & Local Storage Policy',
        'eyebrow': 'Legal & Transparency',
        'breadcrumb': 'Cookie Policy',
        'service_type': None,
    },
    {
        'slug': 'terms-of-service',
        'title': 'Terms of Service | Demi Tech Solutions Kenya',
        'description': 'Terms covering indicative calculator estimates, formal quotations, redeemable consultations, M-Pesa Till 5829259 payments, electrical licensing, and workmanship warranties.',
        'h1': 'Terms of Service',
        'eyebrow': 'Commercial Terms',
        'breadcrumb': 'Terms of Service',
        'service_type': None,
    },
    {
        'slug': 'remote-support-policy',
        'title': 'Remote Support Security Policy | Demi Tech Solutions',
        'description': 'Explicit live customer approval, unattended access disabled by default, technician identification, session logging, zero credential storage, and incident escalation.',
        'h1': 'Remote Support Security Policy',
        'eyebrow': 'Remote Access Governance',
        'breadcrumb': 'Remote Support Policy',
        'service_type': None,
    },
    {
        'slug': 'data-processing-policy',
        'title': 'Data Processing Policy (Controller vs. Processor) | Demi Tech Solutions',
        'description': 'Clear Data Controller and Data Processor boundaries for client-owned CCTV, biometric access control, POS, SQL, and ERPNext systems in Kenya.',
        'h1': 'Data Processing Policy (Controller vs. Processor)',
        'eyebrow': 'B2B & Institutional Governance',
        'breadcrumb': 'Data Processing Policy',
        'service_type': None,
    },
]

base_index_path = os.path.join(dist_dir, 'index.html')
if os.path.exists(base_index_path):
    with open(base_index_path, 'r', encoding='utf-8') as f:
        base_html = f.read()

    for route in PRERENDER_ROUTES:
        slug = route['slug']
        canonical = f"{SITE_BASE}/{slug}/"
        safe_title = html.escape(route['title'])
        safe_desc = html.escape(route['description'])
        safe_h1 = html.escape(route['h1'])
        safe_eyebrow = html.escape(route['eyebrow'])

        page_html = base_html
        # Subdirectory HTML routes must resolve bundled assets and metadata from site root /
        page_html = page_html.replace('src="./', 'src="/').replace('href="./', 'href="/')
        page_html = re.sub(r'<title>.*?</title>', f'<title>{safe_title}</title>', page_html, count=1, flags=re.DOTALL)
        page_html = re.sub(
            r'<meta\s+name="description"\s+content="[^"]*"\s*/?>',
            f'<meta name="description" content="{safe_desc}" />',
            page_html,
            count=1,
            flags=re.DOTALL,
        )
        page_html = re.sub(
            r'<link\s+rel="canonical"\s+href="[^"]*"\s*/?>',
            f'<link rel="canonical" href="{canonical}" />',
            page_html,
            count=1,
        )
        page_html = re.sub(
            r'<meta\s+property="og:title"\s+content="[^"]*"\s*/?>',
            f'<meta property="og:title" content="{safe_title}" />',
            page_html,
            count=1,
        )
        page_html = re.sub(
            r'<meta\s+property="og:description"\s+content="[^"]*"\s*/?>',
            f'<meta property="og:description" content="{safe_desc}" />',
            page_html,
            count=1,
            flags=re.DOTALL,
        )
        page_html = re.sub(
            r'<meta\s+property="og:url"\s+content="[^"]*"\s*/?>',
            f'<meta property="og:url" content="{canonical}" />',
            page_html,
            count=1,
        )
        page_html = re.sub(
            r'<meta\s+name="twitter:title"\s+content="[^"]*"\s*/?>',
            f'<meta name="twitter:title" content="{safe_title}" />',
            page_html,
            count=1,
        )
        page_html = re.sub(
            r'<meta\s+name="twitter:description"\s+content="[^"]*"\s*/?>',
            f'<meta name="twitter:description" content="{safe_desc}" />',
            page_html,
            count=1,
            flags=re.DOTALL,
        )

        # Update initial SSR hero copy so crawlers see route-specific H1 & summary immediately
        page_html = page_html.replace(
            'ENGINEERING INTELLIGENT ENVIRONMENTS',
            safe_eyebrow,
            1,
        )
        page_html = page_html.replace(
            'Technology That Protects. Systems That Perform. Solutions That Grow With You.',
            safe_h1,
            1,
        )
        page_html = page_html.replace(
            'Demi Tech Solutions designs, integrates and supports intelligent security, energy, networking and business automation systems for homes and businesses across Kenya.',
            safe_desc,
            1,
        )

        # Inject route-specific BreadcrumbList & Service JSON-LD schema
        if slug.startswith('services/'):
            crumbs = [
                {'@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': f'{SITE_BASE}/'},
                {'@type': 'ListItem', 'position': 2, 'name': 'Solutions', 'item': f'{SITE_BASE}/solutions/'},
                {'@type': 'ListItem', 'position': 3, 'name': route['breadcrumb'], 'item': canonical},
            ]
        else:
            crumbs = [
                {'@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': f'{SITE_BASE}/'},
                {'@type': 'ListItem', 'position': 2, 'name': route['breadcrumb'], 'item': canonical},
            ]

        graph = [{'@type': 'BreadcrumbList', 'itemListElement': crumbs}]
        if route['service_type']:
            graph.append({
                '@type': 'Service',
                'serviceType': route['service_type'],
                'name': route['breadcrumb'],
                'description': route['description'],
                'provider': {'@id': f'{SITE_BASE}/#organization'},
                'areaServed': [
                    {'@type': 'City', 'name': 'Kisumu'},
                    {'@type': 'City', 'name': 'Siaya'},
                    {'@type': 'City', 'name': 'Busia'},
                    {'@type': 'City', 'name': 'Vihiga'},
                    {'@type': 'City', 'name': 'Homa Bay'},
                    {'@type': 'City', 'name': 'Oyugis'},
                    {'@type': 'State', 'name': 'Western Kenya'},
                    {'@type': 'City', 'name': 'Nairobi'},
                    {'@type': 'Country', 'name': 'Kenya'},
                ],
                'url': canonical,
            })

        if route.get('faqs'):
            graph.append({
                '@type': 'FAQPage',
                'mainEntity': [
                    {
                        '@type': 'Question',
                        'name': item['q'],
                        'acceptedAnswer': {
                            '@type': 'Answer',
                            'text': item['a'],
                        },
                    }
                    for item in route['faqs']
                ],
            })

        route_schema = json.dumps({'@context': 'https://schema.org', '@graph': graph}, ensure_ascii=False)
        schema_tag = f'    <script id="dynamic-route-schema" type="application/ld+json">{route_schema}</script>\n  </head>'
        page_html = page_html.replace('  </head>', schema_tag, 1)

        route_dir = os.path.join(dist_dir, *slug.split('/'))
        os.makedirs(route_dir, exist_ok=True)
        with open(os.path.join(route_dir, 'index.html'), 'w', encoding='utf-8') as out_f:
            out_f.write(page_html)

    print(f"Generated {len(PRERENDER_ROUTES)} prerendered SEO fallback pages in {dist_dir}/.")

print(f"Creating fresh archive {output_zip} from {dist_dir}...")

file_count = 0
with zipfile.ZipFile(output_zip, 'w', zipfile.ZIP_DEFLATED) as zipf:
    for root, dirs, files in os.walk(dist_dir):
        dirs[:] = [d for d in dirs if d != 'data']
        for file in files:
            if file.endswith('.zip'):
                continue
            file_path = os.path.join(root, file)
            arcname = os.path.relpath(file_path, dist_dir)
            zipf.write(file_path, arcname)
            file_count += 1

# Copy into public and dist so it's accessible everywhere
if os.path.exists('public'):
    shutil.copy2(output_zip, os.path.join('public', output_zip))
if os.path.exists('dist'):
    shutil.copy2(output_zip, os.path.join('dist', output_zip))

file_size = os.path.getsize(output_zip)
print(f"Successfully generated {output_zip} with {file_count} files ({file_size:,} bytes).")

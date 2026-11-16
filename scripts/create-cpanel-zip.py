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
        'slug': 'services/solar-energy-management',
        'title': 'Intelligent Solar & Energy Management | Demi Tech Solutions Kenya',
        'description': 'Engineered hybrid solar, LiFePO4 battery storage, and smart energy monitoring infrastructure for residential estates and commercial operations across Kenya.',
        'h1': 'INTELLIGENT SOLAR & ENERGY MANAGEMENT.',
        'eyebrow': 'Engineering Division 01 · Power Resilience',
        'breadcrumb': 'Solar & Energy Management',
        'service_type': 'Intelligent Solar & Energy Management',
    },
    {
        'slug': 'services/smart-homes-automation',
        'title': 'Smart Homes & Building Automation | Demi Tech Solutions Kenya',
        'description': 'Centralised smart lighting, climate control, automated shading, keyless access, and building intelligence designed for residences and hospitality developments.',
        'h1': 'SMART HOMES & BUILDING AUTOMATION.',
        'eyebrow': 'Engineering Division 02 · Environment Intelligence',
        'breadcrumb': 'Smart Homes & Automation',
        'service_type': 'Smart Homes & Building Automation',
    },
    {
        'slug': 'services/advanced-security',
        'title': 'Advanced Security & Surveillance | Demi Tech Solutions Kenya',
        'description': 'Commercial IP CCTV, access control, perimeter protection, intruder alarms, and fleet monitoring integrated for resilient property security across Kenya.',
        'h1': 'ADVANCED SECURITY & SURVEILLANCE.',
        'eyebrow': 'Engineering Division 03 · Perimeter & Asset Integrity',
        'breadcrumb': 'Advanced Security & Surveillance',
        'service_type': 'Advanced Security & Surveillance Engineering',
    },
    {
        'slug': 'services/enterprise-networking',
        'title': 'Enterprise Networks & Digital Infrastructure | Demi Tech Solutions Kenya',
        'description': 'Structured Cat6A cabling, fiber backbones, MikroTik routing, managed multi-zone Wi-Fi, Starlink failover, and resilient server infrastructure.',
        'h1': 'ENTERPRISE NETWORKS & DIGITAL INFRASTRUCTURE.',
        'eyebrow': 'Engineering Division 04 · Carrier-Grade Connectivity',
        'breadcrumb': 'Enterprise Networks & Infrastructure',
        'service_type': 'Enterprise Networks & Digital Infrastructure',
    },
    {
        'slug': 'services/business-systems-automation',
        'title': 'Business Systems & Automation (ERP, POS, eTIMS) | Demi Tech Solutions',
        'description': 'Implementation, configuration, and integration of ERPNext, Dolibarr, commercial POS, hospital management systems, M-Pesa APIs, and KRA eTIMS compliance.',
        'h1': 'BUSINESS SYSTEMS & AUTOMATION.',
        'eyebrow': 'Engineering Division 05 · Commercial & Institutional Platforms',
        'breadcrumb': 'Business Systems & Automation',
        'service_type': 'Business Systems & Software Integration',
    },
    {
        'slug': 'services/electrical-property-technology',
        'title': 'Electrical & Property Technology | Demi Tech Solutions Kenya',
        'description': 'Clean distribution boards, surge & lightning protection, automated gates, security lighting, generator/UPS integration, and pump control with licensed execution.',
        'h1': 'ELECTRICAL & PROPERTY TECHNOLOGY.',
        'eyebrow': 'Engineering Division 06 · Foundational Site Power',
        'breadcrumb': 'Electrical & Property Technology',
        'service_type': 'Electrical & Property Technology Engineering',
    },
    {
        'slug': 'services/technology-sourcing',
        'title': 'Technology Sourcing & Procurement | Demi Tech Solutions Kenya',
        'description': 'Engineered technology sourcing and verified hardware procurement across CCTV, solar inverters, LiFePO4 batteries, laptops, servers, networking and POS equipment in Kenya.',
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
            'Kisumu · Western Kenya · Nationwide Infrastructure',
            safe_eyebrow,
            1,
        )
        page_html = page_html.replace(
            'ENGINEERING INTELLIGENT ENVIRONMENTS.',
            safe_h1,
            1,
        )
        page_html = page_html.replace(
            'Architectural solar energy management, smart automation, advanced security, enterprise networking, business systems, and property electrical infrastructure engineered to work together seamlessly.',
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
    for root, _dirs, files in os.walk(dist_dir):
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

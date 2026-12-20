# Demi Tech Solutions — Upgrade Changelog

## Release: Mobile UX, WhatsApp Floating Widget Fix & Divisions 08–09 (v2.2.0)

### 1. Mobile Responsiveness & Navigation Upgrade (`320px`, `375px`, `390px`, `430px`, `768px`)
- Replaced fixed `overflow-x: hidden` with `overflow-x: clip; max-width: 100%;` in `src/index.css` to eliminate horizontal scrolling while keeping sticky headers functional across iOS Safari and Android Chrome.
- Refactored `Header.tsx` mobile header spacing (`gap-2`, responsive logo/wordmark scale down cleanly to `320px`), added a bordered `44×44px` hamburger/close toggle button, converted the mobile drawer to smooth animated slide/opacity using `100dvh` height and `pb-20` bottom clearance, and added `touch-action: manipulation`.
- Upgraded touch targets (`min-h-[44px]`), responsive card padding (`p-5 sm:p-8+`), modal `max-h-[90dvh]`, and iOS auto-zoom prevention (`text-base sm:text-xs` on form controls) across `Hero.tsx`, `HomeSections.tsx`, `ServicePageLayout.tsx`, `ProjectEnquiryForm.tsx`, `ProposalRequestSection.tsx`, `ConsultationModal.tsx`, `TechnicianApplicationModal.tsx`, `TechnologySourcingPage.tsx`, `IntegratedSolutionsPage.tsx`, `ProjectsPortfolio.tsx`, `InsightsSection.tsx`, `MaintenanceSection.tsx`, `WhyUs.tsx`, `AboutSection.tsx`, and `LeadershipMissionSection.tsx`.

### 2. WhatsApp Floating Button Positioning & Layering Fix
- Updated `WhatsAppFloatingButton.tsx` to `z-30` (below sticky header `z-40`, open mobile drawer `z-50`, and modals `z-50`) with safe-area-aware bottom-right offsets (`env(safe-area-inset-bottom/right)`), crisp `48×48px` mobile / `56×56px` desktop touch area, and added extra mobile bottom footer clearance (`pb-24 sm:pb-12` in `Footer.tsx`). Preserved exact destination `https://wa.me/254703293201?...`.

### 3. New Technical Service Divisions 08 & 09
- **Division 08 — ERPNext Configuration, Deployment & Support (`/services/erpnext-implementation/`)**: Added full capability page, FAQs, open-source pricing transparency (no mandatory recurring per-user ERPNext fees), dedicated card on homepage (`HomeSections.tsx`), navigation links, proposal/enquiry/consultation form options, and optimized WebP/mobile WebP imagery.
- **Division 09 — SQL Database Integration & Metabase Business Intelligence (`/services/sql-metabase-bi/`)**: Added full capability page covering SQL Server, MySQL, PostgreSQL, read-only reporting architecture, Metabase dashboards (sales, inventory, employee, financial, automated digests), verbatim operational value proposition, FAQs, homepage placement, navigation, and form options.

### 4. Technical SEO & Deployment
- Updated `navigation.ts`, `index.html` (fixed trailing JSON-LD comma, added ERPNext and SQL/Metabase keywords + `knowsAbout`), `public/sitemap.xml`, `public/llms.txt`, and `scripts/create-cpanel-zip.py` (17 prerendered HTML routes with `BreadcrumbList`, `Service`, and `FAQPage` schemas).
- Snapshot saved at `/public_html_deployment.pre_v22.zip` and refreshed `/public_html_deployment.zip`.

## Release: Commercial, UX/UI, CRO & Technical SEO Upgrade (v2.1.0)

### 1. Preserve-First Baseline & Rollback Protection
- Created full pre-upgrade rollback archive at `/public_html_deployment.pre_upgrade.zip` alongside the preserved initial repository archive `/public_html_deployment.backup.zip`.
- Preserved all existing URLs, M-Pesa Daraja STK Push (`/api/mpesa/*`), Manual Buy Goods Till `5829259` workflow, honeypot & rate-limited enquiry endpoints, and the Admin Portal (`admin_demitech`).
- Updated `/server.ts` port resolution (`resolveServerPort`) so non-production `npm run dev` defaults cleanly to port `3000` without colliding with reverse-proxy `PORT=8080`.

### 2. New Division 07: Technology Sourcing & Procurement (`/services/technology-sourcing/`)
- Added dedicated landing experience (`TechnologySourcingPage.tsx`) featuring:
  - 12 structured equipment categories (from CCTV & NVR kits to solar inverters/batteries, networking, laptops/servers, POS hardware, and cabling/UPS accessories) without fabricated inventory prices or stock claims.
  - 5-step procurement workflow explaining Essential, Recommended, and Premium specification options.
  - Interactive Procurement Request Form supporting `"I am not sure what equipment I need — advise me based on my needs"` toggle, safe reference file metadata hints, and a live contextual WhatsApp message generator.
  - Full persistence via `POST /api/enquiry` (`server.ts` and `public/api/enquiry.php`) and display in the Admin Operations Console (`AdminPortalModal.tsx`).

### 3. Navigation, Homepage CRO & Trust Upgrade
- Updated `Header.tsx` to a 3-zone structure covering all 7 Engineering & Sourcing Divisions, `SOURCING`, `PROJECTS`, `MORE` (Knowledge Centre, About, Contact, Proposals, Partners, Technician Network), and `REQUEST A CONSULTATION`.
- Upgraded `Hero.tsx` with clear positioning (*Engineering Intelligent Environments*), foregrounding core commercial & residential dealings (**POS Systems, CCTV Surveillance & Security Installations** alongside Solar, Smart Automation, Networking & Equipment Sourcing), plus primary consultation and equipment sourcing CTAs.
- Added interactive **Tell Us What You Need** 7-scenario problem matcher (`HomeProblemMatcherSection`) connecting plain-language customer needs directly to matching engineering divisions or sourcing categories.
- Added **Mission, Vision & Director's Statement** executive section (`LeadershipMissionSection.tsx` powered by structured copy in `src/data/content.ts`, attributed to Founder & Director Michael Ombwak), integrated onto both the Homepage and `/about/` profile view and explicitly highlighting POS systems, CCTV surveillance, and security installations.
- Upgraded `EngineeringProcessSection.tsx` to a 4-stage `Our Approach` layout and expanded `HomeSolutionsPreviewSection` to 6 symmetric integrated solutions.

### 4. Engineering Division Pages & Enquiry UX
- Enriched Divisions 01–06 in `src/data/divisions.ts` with unique technical design consideration blocks (`technicalConsiderations`), clickable complementary division links, and direct contextual WhatsApp CTAs (`ServicePageLayout.tsx`).
- Improved `ProjectEnquiryForm.tsx` by making email optional (validated only when supplied), adding `enquiryTypes` checkboxes (*Technical consultation*, *Site inspection*, *Equipment sourcing*, *Installation*, *System upgrade*, *Maintenance*), and propagating non-2xx server validation/rate-limit errors honestly.
- Extended `ProjectsPortfolio.tsx` & `AdminPortalModal.tsx` with verified `equipmentUsed` display and entry fields.

### 5. Technical SEO, Analytics & cPanel Deployment Packaging
- Added environment-driven GA4 loader (`VITE_GA_MEASUREMENT_ID`) in `src/utils/analytics.ts` with `anonymize_ip: true` and privacy-safe conversion events (`page_view`, `enquiry_attempt`, `project_enquiry_submitted`, `procurement_attempt`, `procurement_enquiry_submitted`, `need_selector_click`, `whatsapp_click`, `phone_click`, `email_click`, `project_view`).
- Updated `sitemap.xml`, `llms.txt`, `index.html`, and `scripts/create-cpanel-zip.py` to include `/services/technology-sourcing/` (15 prerendered SEO HTML entry points) with `BreadcrumbList`, `Service`, and `FAQPage` JSON-LD schemas.
- Rebuilt `public_html_deployment.zip` ready for Truehost cPanel extraction.

### 6. Deployment & Rollback Procedure (Truehost cPanel)
1. **Deploy:** Log into Truehost cPanel -> File Manager -> `public_html`. Upload `public_html_deployment.zip`, verify `Show Hidden Files` is enabled so `.htaccess` is included, and extract into `public_html`. Configure server environment variables (`MPESA_*`, `ADMIN_PASSWORD_HASH`) outside public web directories or via cPanel PHP/Node environment settings.
2. **Rollback:** If any issue occurs post-extraction, upload and extract `/public_html_deployment.pre_upgrade.zip` (pre-upgrade baseline) or `/public_html_deployment.backup.zip` (original baseline) into `public_html`.

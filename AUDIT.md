# Eshkon.com — Comprehensive Website Audit (`AUDIT.md`)

**Audit Date:** December 12, 2026  
**Target:** `https://www.eshkon.com` (and `https://eshkon.com`)  
**Auditor Perspective:** Prospective Enterprise Client, Senior Full-Stack Engineer, Product Designer & Conversion Strategist  
**Methodology:** Read-only automated crawl (33 URLs), HTML/CSS static analysis, headless Chromium (`1440×900`, `768×1024`, `390×844`) inspection, and Lighthouse v13.8.0 benchmarks (Mobile & Desktop). No unsolicited form submissions or intrusive security probes were performed.

---

## 1. Executive Summary & Verified Baseline Metrics

Eshkon (`eshkon.com`) is a technology delivery partner headquartered in Ahmedabad, India (`C-1201, Titanium Business Park, Makarba, Ahmedabad, Gujarat 380051`) serving the United States, United Arab Emirates, Europe, United Kingdom, and India across 6 verified services:
1. **IT Staff Augmentation** (`/services/it-staff-augmentation`)
2. **Dedicated Development Teams** (`/services/dedicated-development-teams`)
3. **Delivery Pods** (`/services/delivery-pods`)
4. **Product Engineering** (`/services/product-engineering`)
5. **Web & Application Development** (`/services/web-application-development`)
6. **AI & Technology Enablement** (`/services/ai-technology-enablement`)

While Eshkon's written positioning is mature, disciplined, and anti-hype ("NDA first. Details second.", clear ownership splits), the current production implementation—running on **Vinext** (Vite + Next.js RSC runtime on Cloudflare)—suffers from a **critical above-the-fold hero rendering defect**, **poor Desktop Lighthouse Performance (67/100)** driven by a **573 KB monolithic CSS bundle (95.23% unused on the homepage)**, and **conversion friction** caused by passive navigation, missing interactive model-selection guidance, and a single-step contact form lacking qualification fields.

### Measured Baseline (Lighthouse v13.8.0 — `https://eshkon.com/`)

| Metric | Mobile (Emulated 412×823) | Desktop (1350×940) | Target |
| :--- | :---: | :---: | :---: |
| **Performance Score** | **93 / 100** | **67 / 100** | **95+** |
| **Accessibility Score** | **100 / 100** | **100 / 100** | **95+** |
| **Best Practices Score** | **100 / 100** | **100 / 100** | **95+** |
| **SEO Score** | **100 / 100** | **100 / 100** | **95+** |
| **First Contentful Paint (FCP)** | 2.4 s | 2.7 s | ≤ 1.8 s |
| **Largest Contentful Paint (LCP)** | 2.4 s | 2.7 s | ≤ 2.5 s |
| **Speed Index** | 4.0 s | 4.6 s | ≤ 3.4 s |
| **Total Blocking Time (TBT)** | 20 ms | 30 ms | ≤ 200 ms |
| **Cumulative Layout Shift (CLS)** | 0.000 | 0.002 | ≤ 0.1 |
| **Server Response Time (TTFB)** | 420 ms | 390 ms | ≤ 400 ms |
| **Total Transfer Size** | 434 KiB | 455 KiB | < 400 KiB |

> **Verified vs. Unverified Note:** All scores, byte sizes, CSS rule counts, DOM metrics, and screenshots above were directly measured on December 12, 2026. Server-side behavior of `/api/*` (contact form persistence, spam filtering, rate limiting) was **not tested** to avoid submitting unsolicited enquiries to Eshkon's production endpoint.

---

## 2. Perspective Analysis

### A. Prospective Client Perspective
- **First Impression Confusion:** On initial load (`home_desktop_viewport.png` & `home_mobile_viewport.png`), the homepage hero `<h1>` ("BUILD SCALE DELIVER") is **invisible**, leaving a huge empty dark navy canvas above the subheadline. A busy VP of Engineering cannot immediately tell what Eshkon does in the first 2 seconds.
- **Decision Paralysis Across 6 Services:** All 6 services sound thoughtful, yet a buyer with a specific bottleneck (e.g., "$60k budget, 3-month SaaS MVP, no internal tech lead") has no interactive tool to identify whether they need a *Delivery Pod*, *Product Engineering*, or a *Dedicated Team*.
- **Missing Pre-Call Clarity:** Buyers want to know indicative engagement ranges, onboarding timelines, regional coverage (US/UK/UAE/EU/IN), and what happens immediately after submitting an enquiry before committing to a call.

### B. Senior Software Engineer Perspective
- **CSS Architecture Bloat:** `/assets/index-DLf0uroY.css` is **573,407 bytes uncompressed** (~96 KiB transferred), containing **180 `!important` overrides**, **70 `@keyframes`**, and **352 `@media` queries**, with **95.23% unused CSS** on the homepage (`92,169` bytes wasted). A staging class (`centered-staging-deployed-preview`) is shipped directly in production HTML `<main>`.
- **Broken Text-Clip Hero Effect:** `.hero-aurora .hero-unified .brand-words` combines `background-image`, `-webkit-background-clip: text`, `will-change: background-position`, `filter: drop-shadow(...)`, and child `<span>` elements with `-webkit-text-fill-color: transparent !important`, causing Chromium to paint the `<h1>` completely transparent above the fold.
- **HTML Semantics & Landmarks:** `<main id="main-content">` wraps `<header>` and `<footer>` instead of wrapping only primary page content, and `<a class="skip-link" href="#page-content">` targets an empty `<div id="page-content" tabindex="-1"></div>`.
- **Unoptimized Image Attributes & Duplicate Canonical Host:** Four editorial JPEG photos on `/` lack explicit `width`/`height` attributes, and `https://www.eshkon.com/` serves HTTP `200 OK` instead of issuing a `301` redirect to canonical `https://eshkon.com/`.

### C. Product Designer & Conversion Specialist Perspective
- **Banner Collision:** The floating "Privacy-conscious analytics" toast overlaps the right column of the `/contact` form on desktop (`contact_desktop_viewport.png`) and crowds the primary CTA on mobile (`home_mobile_viewport.png`).
- **Excessive Scroll Length on Homepage:** Desktop scroll height is **9,353 px** (Mobile **10,756 px**) with repetitive alternating dark/light vertical stacks and no quick comparison matrix or interactive solution discovery.
- **High-Friction Static Contact Form:** `/contact` uses a single flat form (`name`, `email`, `company`, `phone`, `service`, `message`, `consent`) with no budget/timeline qualification, no progress guidance, and no structured project brief output.

---

## 3. Detailed Issue Register (P0 / P1 / P2)

### `AUD-01` — Invisible Homepage Hero `<h1>` Above the Fold
- **Page / Component:** Homepage (`/`) — Hero Section (`.centered-staging-deployed-preview.hero-aurora`, `<h1 class="brand-words">`)
- **Description:** The primary headline (`BUILD`, `SCALE`, `DELIVER`) fails to render visibly on initial paint in headless Chromium across desktop, tablet, and mobile viewports, leaving an empty dark background above the subheadline.
- **Screenshot / Measurable Evidence:** [home_desktop_viewport.png](./docs/screenshots/before/home_desktop_viewport.png), [home_mobile_viewport.png](./docs/screenshots/before/home_mobile_viewport.png); CSS inspection confirms `.hero-aurora .hero-unified .brand-words span` forces `color: #0000 !important; -webkit-text-fill-color: transparent !important;` while parent `.brand-words` applies `background-clip: text` with `filter: drop-shadow(...)` and `will-change: background-position`, plus 2.35s–2.5s delayed intro animations.
- **Why It Is a Problem:** The single most important brand and value statement on the entire site is invisible at first impression and delays visual paint metrics (Desktop FCP 2.7s, LCP 2.7s, Speed Index 4.6s).
- **User Impact:** Visitors see a blank dark void and must read small 16px body copy to infer what the page is about.
- **Business Impact:** Severe bounce-rate risk on paid/organic landing traffic and loss of immediate executive credibility.
- **Proposed Solution:** Replace fragile `background-clip: text` + transparent `span` hacks with crisp, immediately rendered editorial typography (`opacity: 1` on initial SSR HTML), supported by restrained Framer Motion entrance only for non-critical decorative accents (`prefers-reduced-motion` compliant).
- **Severity:** Critical | **Implementation Effort:** Low | **Priority:** **P0**
- **Acceptance Criteria:** Hero `<h1>` is 100% visible at `t = 0` SSR paint on Chrome/Safari/Firefox, passes WCAG AA contrast (`≥ 4.5:1`), and Desktop LCP ≤ 2.0s.

---

### `AUD-02` — Desktop Lighthouse Performance Score 67/100 & Monolithic 573 KB CSS
- **Page / Component:** Site-wide stylesheet (`/assets/index-DLf0uroY.css`)
- **Description:** Every route loads a single 573,407-byte CSS file containing 180 `!important` rules, 70 `@keyframes`, and 352 `@media` queries. Lighthouse flags **95.23% unused CSS** (`92,169` compressed bytes wasted on `/`).
- **Screenshot / Measurable Evidence:** Lighthouse Desktop audit (`performance: 67`, `FCP: 2.7s`, `LCP: 2.7s`, `Speed Index: 4.6s`, `unused-css-rules` score `0`).
- **Why It Is a Problem:** Render-blocking CSS delays first paint and forces browsers to parse hundreds of kilobytes of staging/variant styles (`centered-staging-deployed-preview`, `centered-white-*`) unused on the active route.
- **User Impact:** Noticeable blank/slow paint on desktop and throttled connections.
- **Business Impact:** Lower search ranking signals and weakened impression of engineering craft for a software consultancy.
- **Proposed Solution:** Rebuild on Next.js App Router + Tailwind CSS with strict design tokens, zero `!important` overrides, route-level CSS code splitting, and zero dead staging classes.
- **Severity:** High | **Implementation Effort:** Medium | **Priority:** **P0**
- **Acceptance Criteria:** Total CSS < 30 KiB gzipped per route, Desktop & Mobile Lighthouse Performance ≥ 95, Speed Index ≤ 2.0s.

---

### `AUD-03` — No Interactive Service Discovery or Client Qualification Flow
- **Page / Component:** Homepage (`/`) & Services (`/services`)
- **Description:** Prospective buyers face 6 overlapping delivery models (*IT Staff Augmentation*, *Dedicated Teams*, *Delivery Pods*, *Product Engineering*, *Web & Application Development*, *AI & Technology Enablement*) with static text cards and no interactive recommender or structured brief generator.
- **Screenshot / Measurable Evidence:** [services_desktop_viewport.png](./docs/screenshots/before/services_desktop_viewport.png); `/services` contains 540 words of static comparison headings with no interactive selector or advisor.
- **Why It Is a Problem:** Non-technical founders and busy CTOs struggle to map their constraints (budget, timeline, internal leadership capacity, problem certainty) to the right engagement model.
- **User Impact:** High cognitive load; users either leave undecided or pick "Not Sure" in the contact form.
- **Business Impact:** Unqualified discovery calls, longer sales cycles, and missed high-intent leads who leave before emailing.
- **Proposed Solution:** Build an **AI-Powered Technology Solution Advisor** grounded strictly in Eshkon's 6 verified services, gathering problem, budget, timeline, and internal capability to output a structured Project Brief (with deterministic rule-based fallback) and one-click pre-filled enquiry submission.
- **Severity:** High | **Implementation Effort:** High | **Priority:** **P0**
- **Acceptance Criteria:** Prospective clients can complete a guided brief in < 90 seconds, receive a structured recommendation validated by Zod, and convert directly into a persisted enquiry.

---

### `AUD-04` — High-Friction, Under-Qualified Contact Form & No Backend Lead Workflow
- **Page / Component:** Contact Page (`/contact`)
- **Description:** The `/contact` form collects only basic fields (`name`, `email`, `company`, `phone`, `service`, `message`, `consent`) with no budget range, timeline, project objective selector, multi-step progressive disclosure, or post-submission visibility (expected response SLA / next steps).
- **Screenshot / Measurable Evidence:** [contact_desktop_viewport.png](./docs/screenshots/before/contact_desktop_viewport.png), `page_contact.html` form inspection. (Backend persistence/admin workflow is unverified externally, as unsolicited submissions were not sent.)
- **Why It Is a Problem:** Flat 7-field forms increase perceived effort while still failing to capture key sales qualification signals (timeline, budget, existing team capacity).
- **User Impact:** Users don't know what level of detail to provide or what happens after clicking "Submit inquiry".
- **Business Impact:** Lower conversion rate and manual back-and-forth during initial sales triage.
- **Proposed Solution:** Implement a clean 3-step progressive Project Enquiry flow (1. Objective & Service, 2. Scope, Budget & Timeline, 3. Contact & NDA/Privacy Consent) with Zod validation, server-side rate limiting, honeypot spam defense, Postgres persistence, and a protected Admin Lead Management Dashboard.
- **Severity:** High | **Implementation Effort:** Medium | **Priority:** **P0**
- **Acceptance Criteria:** Multi-step form persists leads with status history (`New` → `Contacted` → `Qualified` → `Proposal sent` → `Closed`), validates client + server via shared Zod schemas, and displays clear next steps on confirmation.

---

### `AUD-05` — Cookie/Analytics Banner Obscures Form Inputs & Mobile CTAs
- **Page / Component:** Global Overlay (`.consent-banner` / "Privacy-conscious analytics")
- **Description:** The bottom-right floating analytics consent card sits directly over the "Work email" / "Phone number" fields on `/contact` (desktop) and covers bottom content on mobile viewports.
- **Screenshot / Measurable Evidence:** [contact_desktop_viewport.png](./docs/screenshots/before/contact_desktop_viewport.png), [contact_mobile_viewport.png](./docs/screenshots/before/contact_mobile_viewport.png), [home_mobile_viewport.png](./docs/screenshots/before/home_mobile_viewport.png).
- **Why It Is a Problem:** Floating overlays overlapping interactive form inputs degrade usability and look unpolished.
- **User Impact:** Users must dismiss the banner before comfortably reading/editing obscured fields or tapping mobile CTAs.
- **Business Impact:** Friction right at the highest-intent conversion moment (`/contact`).
- **Proposed Solution:** Use a compact, non-intrusive bottom bar or defer non-essential third-party analytics entirely (zero third-party tracking cookies needed in core flow, or docked non-overlapping footer notice with sufficient bottom padding).
- **Severity:** Medium | **Implementation Effort:** Low | **Priority:** **P1**
- **Acceptance Criteria:** Zero overlap with any form input, button, or sticky CTA across `1440px`, `768px`, and `390px` viewports.

---

### `AUD-06` — Incorrect Semantic Landmark Nesting & Empty Skip-Link Target
- **Page / Component:** Global Layout (`page_contact.html`, `page_home.html`)
- **Description:** `<main id="main-content">` wraps `<header>` and `<footer>`, violating HTML/ARIA landmark isolation, and `<a class="skip-link" href="#page-content">` points to an empty `<div id="page-content" tabindex="-1"></div>`.
- **Screenshot / Measurable Evidence:** Observed directly in `page_contact.html` and `page_home.html` DOM (`HOME LANDMARKS: ['main', 'header', 'nav', ... 'footer']`).
- **Why It Is a Problem:** Screen reader users navigating by landmarks expect `<header>` (`banner`) and `<footer>` (`contentinfo`) to be top-level siblings of `<main>`, not children of `<main>`.
- **User Impact:** Confusing landmark navigation for assistive technology users.
- **Business Impact:** Sub-optimal WCAG 2.1 AA compliance for enterprise procurement reviews.
- **Proposed Solution:** Make `<header>`, `<main id="main-content">`, and `<footer>` direct top-level children of `<body>`, and point Skip to Content directly to `#main-content`.
- **Severity:** Medium | **Implementation Effort:** Low | **Priority:** **P1**
- **Acceptance Criteria:** Exactly one top-level `<header>`, `<main>`, and `<footer>` per page; skip link moves keyboard focus directly to `<main>`.

---

### `AUD-07` — Concatenated `<h1>` Text in Accessibility Tree & Screen Readers
- **Page / Component:** Homepage (`/`) — `<h1 class="brand-words"><span>BUILD</span><span>SCALE</span><span>DELIVER</span></h1>`
- **Description:** Adjacent `<span>` elements inside `<h1>` have no whitespace between them, causing crawlers and DOM text extractors to read `"BUILDSCALEDELIVER"` as a single malformed token.
- **Screenshot / Measurable Evidence:** `audit_summary.json` headings array: `{"tag": "h1", "text": "BUILDSCALEDELIVER"}`.
- **Why It Is a Problem:** Screen readers and search parsers without layout whitespace injection can mispronounce or misindex the primary page heading.
- **User Impact:** Poor screen reader pronunciation of the primary hero statement.
- **Business Impact:** Weakened semantic clarity of the primary `<h1>`.
- **Proposed Solution:** Include proper spaces/punctuation in semantic DOM text (e.g., `Build. Scale. Deliver.` or clear outcome-oriented headline with spaces).
- **Severity:** Medium | **Implementation Effort:** Low | **Priority:** **P1**
- **Acceptance Criteria:** `document.querySelector('h1').textContent` reads naturally with spaces and punctuation.

---

### `AUD-08` — Unoptimized Images Without Explicit Dimensions (`width` / `height`)
- **Page / Component:** Homepage (`/`) Insights section & `/technologies`
- **Description:** Content images (`/late-delivery-team-planning.jpg`, `/black-tech-team.jpg`, `/women-in-tech.jpg`, `/indian-professional.jpg`) are plain `<img>` tags serving JPEGs with `width=null, height=null`, no `srcset`, and no WebP/AVIF negotiation.
- **Screenshot / Measurable Evidence:** `audit_summary.json` & `browser_audit_before.json` (`hasExplicitDims: false` on all 4 homepage article photos).
- **Why It Is a Problem:** Missing intrinsic dimensions risk layout shift when lazy images decode, and unoptimized JPEGs waste mobile bandwidth.
- **User Impact:** Slower visual load and potential jumpiness on scroll.
- **Business Impact:** Lower Core Web Vitals resilience.
- **Proposed Solution:** Use Next.js `<Image>` with explicit aspect ratios/dimensions, `sizes` attributes, AVIF/WebP optimization, or crisp inline SVG technical diagrams where illustrative rather than generic stock photos.
- **Severity:** Medium | **Implementation Effort:** Low | **Priority:** **P1**
- **Acceptance Criteria:** 100% of `<img>` elements have explicit `width`/`height` or `fill` aspect containers and zero CLS (`≤ 0.01`).

---

### `AUD-09` — Excessive Homepage Length (9,353 px Desktop / 10,756 px Mobile) & No FAQ
- **Page / Component:** Homepage (`/`)
- **Description:** The homepage stacks 10 distinct vertical sections reaching 9,353 px on desktop and 10,756 px on mobile, while omitting an executive FAQ, side-by-side engagement comparison, and direct interactive advisor entry point.
- **Screenshot / Measurable Evidence:** `browser_audit_before.json`: `scrollHeight: 9353` (`home_desktop`), `scrollHeight: 10756` (`home_mobile`).
- **Why It Is a Problem:** High vertical sprawl dilutes narrative momentum and forces buyers to hunt across subpages to answer basic procurement questions (NDAs, IP ownership, timezone overlap, team ramp-up).
- **User Impact:** Fatigue before reaching the bottom conversion CTA.
- **Business Impact:** Reduced scroll-through to conversion sections.
- **Proposed Solution:** Tighten homepage information architecture to focused, scannable chapters: Outcome Hero → Interactive Service & Model Matrix → Verified Credibility & Regional Coverage → Engagement Process & Delivery Standards → Technology Stack → AI Solution Advisor Banner → Executive FAQ → Final Conversion CTA.
- **Severity:** Medium | **Implementation Effort:** Medium | **Priority:** **P1**
- **Acceptance Criteria:** Homepage height reduced by ≥ 30% with higher information clarity, scannable comparison table, and interactive FAQ accordion.

---

### `AUD-10` — Duplicate Host Serving (`www` vs Apex) Without Canonical 301 Redirect
- **Page / Component:** Domain Routing (`https://www.eshkon.com/` vs `https://eshkon.com/`)
- **Description:** Both `https://www.eshkon.com/` and `https://eshkon.com/` return HTTP `200 OK` directly (canonical tag points to `https://eshkon.com/`), rather than consolidating `www` to apex via `301`/`308` redirect.
- **Screenshot / Measurable Evidence:** `audit_eshkon.py` crawl log: `[200] https://www.eshkon.com/` and `[200] https://eshkon.com/`.
- **Why It Is a Problem:** Serving duplicate hostnames splits edge cache hit ratios and adds unnecessary redirect ambiguity.
- **User Impact:** Minor cache miss overhead across shared links.
- **Business Impact:** Diluted SEO authority and edge caching efficiency.
- **Proposed Solution:** Configure Next.js / Vercel domain redirect so `www` permanently redirects (`308`) to canonical apex (or vice versa).
- **Severity:** Low | **Implementation Effort:** Low | **Priority:** **P2**
- **Acceptance Criteria:** Single canonical host serves 200; alternate host issues permanent redirect.

---

### `AUD-11` — Missing Visible Trust & Geographic Operations Context Above the Fold
- **Page / Component:** Homepage (`/`) & Header/Hero
- **Description:** Eshkon's JSON-LD schema and Privacy Policy verify operations in Ahmedabad, India serving US, UAE, UK, Europe, and India, plus an "NDA first. Details second." confidentiality policy—yet none of these concrete trust signals appear concisely in the hero/above-the-fold band.
- **Screenshot / Measurable Evidence:** `page_home.html` JSON-LD `areaServed` vs [home_desktop_viewport.png](./docs/screenshots/before/home_desktop_viewport.png) (shows no regional/confidentiality anchor above the fold).
- **Why It Is a Problem:** Prospective international clients evaluate timezone compatibility and IP/NDA protection within the first 5 seconds.
- **User Impact:** Visitors have to dig into `/about` or scroll halfway down `/` to verify NDA posture and regions served.
- **Business Impact:** Missed early trust reinforcement for UK/US/UAE/EU enterprise buyers.
- **Proposed Solution:** Surface factual, unfabricated trust signals cleanly in the hero & credibility band: NDA-first discovery, 5 served regions (US · UK · Europe · UAE · India), direct senior engineer access, and explicit ownership boundaries—with zero invented logos or fake metrics.
- **Severity:** Medium | **Implementation Effort:** Low | **Priority:** **P1**
- **Acceptance Criteria:** Verified operational facts (regions, NDA standard, delivery ownership model) are immediately visible without fabricated claims.

---

### `AUD-12` — Production HTML Ships Staging Class Names & Unnecessary Route Latency on 404
- **Page / Component:** Homepage (`<main class="centered-staging-deployed-preview">`) & 404 Route (`/nonexistent-page-test`)
- **Description:** Production HTML retains staging preview class names (`centered-staging-deployed-preview`), and initial Python HTTP fetch of an unknown route timed out at 10s (though Chromium later received a 404 after prefetching 11 RSC chunks).
- **Screenshot / Measurable Evidence:** `page_home.html` (`class="centered-staging-deployed-preview hero-aurora"`); `task-73` timeout at 10s vs `browser_audit_before.json` (`status: 404`, `requestCount: 27` requests including `11` fetch calls).
- **Why It Is a Problem:** Shipping staging experiment flags in production increases CSS dead weight and indicates brittle layout experimentation.
- **User Impact:** Slower initial cold loads on uncached routes.
- **Business Impact:** Reduced polish and maintainability.
- **Proposed Solution:** Clean semantic component architecture in Next.js App Router with static `not-found.tsx` rendering instantaneously (< 50ms TTFB).
- **Severity:** Low | **Implementation Effort:** Low | **Priority:** **P2**
- **Acceptance Criteria:** Custom `404` page renders statically with zero dead CSS variants or staging class names.

---

### `AUD-13` — Missing Structured Engagement Comparison & Pricing/Timeline Expectations
- **Page / Component:** `/services` & Individual `/services/[slug]` pages
- **Description:** Visitors comparing *IT Staff Augmentation* vs *Dedicated Teams* vs *Delivery Pods* must click into separate pages or scroll across narrative cards rather than viewing a scannable comparison table (Ownership, Team Shape, Best When, Typical Cadence, Discovery Entry).
- **Screenshot / Measurable Evidence:** `core_pages_clean.txt` `/services` copy & [services_desktop_viewport.png](./docs/screenshots/before/services_desktop_viewport.png).
- **Why It Is a Problem:** B2B technical buyers rely on side-by-side evaluation matrices before initiating vendor conversations.
- **User Impact:** Extra clicks and slower model comprehension.
- **Business Impact:** Fewer self-qualified leads selecting the higher-value *Delivery Pod* or *Product Engineering* models.
- **Proposed Solution:** Add a structured comparison matrix on `/services` and `/` plus dynamic FAQ + deliverable breakdowns on every `/services/[slug]` page.
- **Severity:** Medium | **Implementation Effort:** Medium | **Priority:** **P1**
- **Acceptance Criteria:** All 6 services are clearly differentiated in one scannable table and each has a dedicated route with problems, deliverables, process, stack, FAQs, and contextual CTA.

---

### `AUD-14` — Contact Page Form Inputs Lack Explicit `id` / `for` Coupling & Structured Brief Context
- **Page / Component:** `/contact` (`<form class="form-card">`)
- **Description:** Inputs rely solely on implicit `<label>` wrapping without explicit `id`/`htmlFor` attributes or `aria-describedby` error binding; honeypot input `name="website"` sits inside `<label class="honeypot" aria-hidden="true">`.
- **Screenshot / Measurable Evidence:** `page_contact.html` form markup (`<input autocomplete="name" required minLength="2" name="name"/>`).
- **Why It Is a Problem:** Explicit `id`/`htmlFor` and `aria-describedby` associations improve assistive tech reliability, inline field error announcements, and automated testability.
- **User Impact:** Less clear error state feedback for keyboard/screen-reader users.
- **Business Impact:** Incomplete form accessibility robustness.
- **Proposed Solution:** Use React Hook Form + Zod with explicit `id`/`htmlFor`, `aria-invalid`, `aria-describedby` error messages, and screen-reader-safe honeypot (`tabIndex={-1}`, `aria-hidden="true"`, `autoComplete="off"`).
- **Severity:** Low | **Implementation Effort:** Low | **Priority:** **P2**
- **Acceptance Criteria:** Every form field announces label, required state, and validation error accurately via ARIA attributes.

---

### `AUD-15` — Unverified / Missing Lead Management & Post-Enquiry Visibility
- **Page / Component:** Post-Submission Experience & Internal Operations
- **Description:** Prospective clients have no preview of the structured brief they will discuss on the discovery call, and Eshkon's public site provides no demonstration of lead triage, qualification scoring, or status tracking.
- **Screenshot / Measurable Evidence:** Verified absence of interactive brief builder or admin workflow in public client bundle; backend API is unverified externally per non-intrusive audit policy.
- **Why It Is a Problem:** For this hiring assignment—and for enterprise buyers—demonstrating real full-stack depth (persisted enquiries, AI-generated summaries, RBAC-protected admin dashboard, audit status history) bridges marketing UX with operational engineering.
- **User Impact:** Buyers submit text into a black box with no structured takeaway.
- **Business Impact:** Lost opportunity to showcase Eshkon's own engineering rigor through the website experience itself.
- **Proposed Solution:** Implement full-stack enquiry persistence (PostgreSQL/Supabase schema + local demo fallback), AI Solution Advisor brief attachment, and a protected `/admin` Lead Operations Dashboard with status lifecycle tracking and CSV export.
- **Severity:** High | **Implementation Effort:** High | **Priority:** **P0**
- **Acceptance Criteria:** Enquiries persist with optional AI brief linkage, status audit trail, search/filter, and RBAC-protected admin access.

---

## 4. Audit Summary Matrix

| Priority | Count | Key Issues |
| :--- | :---: | :--- |
| **P0 (Critical)** | 4 | `AUD-01` (Invisible Hero H1), `AUD-02` (Desktop Perf 67 / 573KB CSS), `AUD-03` (Interactive AI Solution Advisor), `AUD-04` / `AUD-15` (Multi-step Enquiry + Backend + Admin) |
| **P1 (High)** | 7 | `AUD-05` (Banner overlap), `AUD-06` (Landmarks/Skip-link), `AUD-07` (Concatenated H1 text), `AUD-08` (Image dimensions), `AUD-09` (Homepage bloat & FAQ), `AUD-11` (Above-fold verified trust), `AUD-13` (Service comparison matrix) |
| **P2 (Medium/Low)** | 3 | `AUD-10` (www redirect), `AUD-12` (Staging class / 404 polish), `AUD-14` (Explicit ARIA form bindings) |


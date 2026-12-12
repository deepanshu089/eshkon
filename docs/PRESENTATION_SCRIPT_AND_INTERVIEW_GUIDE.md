# 15-Minute Case Study Script, Live Demo Sequence & Technical Interview Guide

---

## Part 1: 15-Minute Presentation Script (14 Slides)

- **Slide 1 — Title (0:30):** "Hello everyone, I'm Deepanshu Sharma. Over the past 24 hours, I audited `eshkon.com` and transformed it from a static informational brochure into an Intelligent Client Acquisition Platform—preserving Eshkon's authentic brand and NDA-first positioning while demonstrating full-stack engineering depth."
- **Slide 2 — Understanding Eshkon & Assignment (1:00):** "Eshkon serves US, UK, Europe, UAE, and India across 6 distinct delivery models—ranging from IT Staff Augmentation to AI Enablement—anchored by one core principle: *NDA first, details second*. My goal was to help prospective CTOs and COOs answer *which model fits me?* and convert smoothly without inventing fake logos or metrics."
- **Slide 3 — Audit Methodology (0:45):** "I ran a non-intrusive, read-only audit: crawling all 33 public pages, inspecting raw HTML/CSS, capturing desktop/tablet/mobile Chromium screenshots, and running Lighthouse v13.8.0."
- **Slide 4 — Key UI/UX & Branding Findings (1:15):** "Look at the live homepage capture on the left: the Hero `<h1>` ('BUILD SCALE DELIVER') actually rendered **completely invisible** in Chromium due to `-webkit-text-fill-color: transparent` paired with `background-clip: text`. Additionally, the analytics banner overlapped the contact form, and buyers faced 6 overlapping service descriptions with no comparison matrix or qualification guidance."
- **Slide 5 — Technical & Performance Findings (1:15):** "Under the hood, the site shipped a **573 KB monolithic CSS bundle** with **180 `!important` rules** and **95.23% unused CSS** on `/`, dragging Desktop Lighthouse Performance to **67/100** (FCP/LCP 2.7s, Speed Index 4.6s). `<main>` also wrapped `<header>` and `<footer>`, and `<div id='page-content'>` skip-link target was empty."
- **Slide 6 — Existing vs. Proposed Customer Journey (1:00):** "Previously: Land on blank hero → scroll 9,353px → guess a dropdown → submit flat text. Now: Clear hero + Quick Model Selector → Filterable Comparison Matrix or AI Solution Advisor → Structured Project Brief → 3-step Qualification Enquiry → Admin Triage."
- **Slide 7 — Prioritisation & 24-Hour Scope (0:45):** "I focused on P0 items that directly drive conversion and engineering credibility: fixing Hero/CSS/A11y, dynamic service pages, AI Solution Advisor with deterministic fallback, multi-step enquiry + DB/RLS, and protected Admin Dashboard—deferring CMS, HubSpot sync, and RAG to the roadmap."
- **Slide 8 — Design Alternatives & Selected Direction (1:00):** "Inspired by Linear, Stripe, and Vercel's structural clarity, I rejected generic dark-neon AI templates and instead built a **Precision Engineering Editorial** system around Eshkon's real tokens (`#071725`, `#6536E8`, `#00E7B9`, `#006765` upgraded for >5.8:1 WCAG AA contrast)."
- **Slide 9 — Before & After Visual Comparison (1:00):** "Side-by-side: immediately readable Hero `<h1>`, zero overlapping banners, crisp 3-intent selector, and structured multi-step enquiry wizard."
- **Slide 10 — Full-Stack Architecture (1:15):** "Next.js 15 App Router with React 19 and Tailwind CSS v4. Static/SSG rendering for all marketing & service routes; dynamic server API routes protected by Zod, sliding-window rate limiting, honeypot spam checks, and a dual-mode persistence layer supporting Supabase PostgreSQL + RLS as well as local demo fallback."
- **Slide 11 — AI Solution Advisor & Guardrails (1:30):** "Why AI? Buyers describe problems in business language, not vendor taxonomy. We pass Eshkon's curated 6-service catalog in the system prompt—avoiding overkill vector DBs—enforce strict Zod JSON output (`advisorOutputSchema`), detect prompt-injection patterns, enforce a 14s timeout, and fall back seamlessly to a deterministic scoring matrix."
- **Slide 12 — Backend, Security & Admin Dashboard (1:15):** "The Supabase schema normalizes `ai_recommendations`, `project_briefs`, `enquiries`, `lead_status_history`, and `admin_profiles` with Row Level Security. In `/admin`, authenticated delivery leads filter synthetic/live leads, review AI summaries, update pipeline status with an immutable audit trail, and export CSVs protected against spreadsheet formula injection."
- **Slide 13 — Measured Performance & QA Results (1:15):** "Comparing identical Lighthouse presets: Mobile Performance rose **93 → 99**, Desktop Performance **67 → 86** (LCP 2.7s → 1.7s, Speed Index 4.6s → 1.7s), CSS dropped **573 KB → 0 external render-blocking CSS (inlined ~8.5 KB)**, with **100/100** Accessibility, Best Practices, and SEO. All 12 Vitest unit tests and 5 Playwright E2E tests pass."
- **Slide 14 — AI Transparency, Trade-offs & Roadmap (1:00):** "I documented every AI-assisted step and real bugs caught by tests—like a React `useEffect` race condition in the Admin status banner and a 4.43:1 teal contrast warning fixed to 100/100. Next steps: HubSpot/Slack webhooks, calendar booking, and Upstash Redis rate limiting."

---

## Part 2: Live Demonstration Sequence (3–4 Minutes)

1. **Homepage (`/`):** Show immediate visible `Build. Scale. Deliver.` Hero, 3-intent Quick Model Selector, and filterable Service Comparison Matrix (`Deliver Defined Work` tab).
2. **Dynamic Service Page (`/services/delivery-pods`):** Highlight "Your Organization Retains vs. Eshkon Owns" split and 4-stage delivery rhythm.
3. **AI Solution Advisor (`/advisor`):** Click **"AI Workflow Automation Pilot"**, generate brief, inspect `Actionable Project Brief` (Primary + Alternative service, Phases, Risks, Discovery Questions, Non-binding notice), then click **"Submit This Brief as an Enquiry"**.
4. **Multi-Step Enquiry (`/contact?from=advisor`):** Show pre-attached AI Brief, step through `Objective` → `Scope & Budget` → `Contact & NDA`, submit and show reference code `ESH-2026-XXXX`.
5. **Protected Admin Dashboard (`/admin`):** Show `401` protection concept, sign in with Demo credentials, inspect the newly submitted enquiry alongside synthetic demo leads, update status to `Qualified`, show immutable audit log, and point out **Export CSV**.

---

## Part 3: Likely Technical Interview Questions & Strong Answers

1. **Why didn't you use a Vector Database / RAG for the AI Solution Advisor?**  
   *Answer:* Eshkon has 6 well-defined services and 4 industries (~1.5 KB JSON). Stuffing that canonical catalog directly into the system prompt eliminates vector embedding drift, network latency, and chunking errors while guaranteeing zero hallucinated services. We'd introduce RAG only when Eshkon has 50+ detailed case studies and internal architecture playbooks.

2. **How do you guarantee the AI feature never breaks if Gemini times out or returns invalid JSON?**  
   *Answer:* Three layers: (1) 14-second `AbortController` timeout, (2) `advisorOutputSchema.parse()` Zod validation on LLM JSON, and (3) a `catch` block that routes seamlessly to `generateDeterministicRecommendation()`—a pure TypeScript scoring & brief builder tested in Vitest.

3. **How did you secure `/api/advisor` and `/api/enquiries` against abuse?**  
   *Answer:* Strict Zod input limits (`max(2500)`), hidden honeypot fields (`website`), per-IP sliding-window rate limits (`429` with `Retry-After`), prompt-injection pattern detection (`hasPromptInjectionSignals`), control-character sanitization, and formula-injection escaping (`escapeCsvCell`) on admin CSV exports.

4. **Why did you build a dual-mode persistence layer instead of requiring Supabase keys to run locally?**  
   *Answer:* Real-world hiring assignments must run reliably out-of-the-box for any reviewer. By abstracting `src/lib/db.ts`, the app uses real Supabase PostgreSQL + RLS + Supabase Auth whenever env vars are configured, and seamlessly falls back to `.data/demo-db.json` with clearly labeled synthetic leads and HMAC-signed `httpOnly` cookies when evaluated offline.

5. **What bugs did your testing catch during development?**  
   *Answer:* (1) `tsc` caught a `zodResolver` input/output type mismatch caused by `.default()` inside the shared Zod schema; (2) Playwright E2E caught a `useEffect` dependency bug in `AdminDashboardClient` where re-fetching leads after a status update wiped the confirmation message; (3) Lighthouse caught a `4.43:1` teal contrast edge case (`#007674` on `#F4F8F8` at `0.92` motion opacity), fixed to `#006765` + `opacity: 1` for **100/100 Accessibility**.

6. **Why did Desktop Lighthouse Performance score 86 while Mobile scored 99?**  
   *Answer:* Desktop Lighthouse uses a stricter `1.2s` threshold curve for FCP/LCP (`1.7s` measured locally due to 3 `next/font/google` `.woff2` files served from un-multiplexed `localhost`). Even with that, Desktop improved **+19 points** (`67 → 86`), LCP dropped **2.7s → 1.7s**, and Speed Index dropped **4.6s → 1.7s**.


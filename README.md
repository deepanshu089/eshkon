# Reimagining Eshkon — Intelligent Client Acquisition Platform

> **Full Stack Engineer Hiring Assignment** · Candidate: **Deepanshu Sharma**  
> GitHub: [github.com/deepanshu089](https://github.com/deepanshu089) · Portfolio: [deepanshu-five.vercel.app](https://deepanshu-five.vercel.app/)  
> Reference Site Audited: `https://www.eshkon.com`

---

## 1. Assignment Overview

This project transforms Eshkon's informational brochure site into a high-performance, accessible, **Intelligent Client Acquisition Platform** built with **Next.js 15 App Router, TypeScript, Tailwind CSS v4, Gemini AI, Zod, Supabase PostgreSQL, Vitest, and Playwright**, while strictly preserving Eshkon's verified brand identity, 6 delivery models, Ahmedabad HQ, regional reach (US, UK, Europe, UAE, India), and NDA-first confidentiality standard.

### Key Problems Identified & Solved
- **Fixed Invisible Hero `<h1>` (`AUD-01`):** Replaced broken `-webkit-text-fill-color: transparent` + `background-clip: text` hero CSS (which rendered `"BUILD SCALE DELIVER"` invisible on initial Chromium paint) with immediate SSR typography (`Build. Scale. Deliver.`).
- **Eliminated 573 KB Render-Blocking CSS (`AUD-02`):** Replaced a 573,407-byte stylesheet (180 `!important` overrides, 95.23% unused CSS) with Tailwind CSS v4 + Next.js `inlineCss`, cutting Desktop FCP/LCP from **2.7s → 1.7s**, Speed Index from **4.6s → 1.7s**, and lifting Lighthouse Mobile Performance to **99/100** and Desktop Performance from **67 → 86** (with **100/100** Accessibility, Best Practices, and SEO on both).
- **Solved Service Selection Paralysis (`AUD-03`):** Built an interactive **Service Comparison Matrix** and an **AI-Powered Technology Solution Advisor** (`/advisor`) backed by Google Gemini API + strict Zod schema validation + deterministic rule-based fallback.
- **Reduced Enquiry Friction & Built Lead Ops (`AUD-04`, `AUD-15`):** Built a 3-step **Project Enquiry Wizard** (`/contact`) with one-click AI Brief attachment, server-side rate limiting & honeypot spam defense, Supabase PostgreSQL schema + RLS migrations, and a protected **Admin Enquiries Dashboard** (`/admin`).

---

## 2. Visual Before & After Comparison

### Before (`https://eshkon.com/` — Audited Dec 12, 2026)
![Before Desktop Hero](./docs/screenshots/before/home_desktop_viewport.png)
*Notice the invisible Hero `<h1>` above the fold, 573 KB CSS payload, and bottom-right analytics toast overlapping content.*

### After (Rebuilt Platform)
![After Desktop Hero](./docs/screenshots/after/home_desktop_viewport.png)
*Immediate SSR Hero visibility, interactive 3-intent Quick Model Selector, verified NDA/global credibility strip, and 100/100 Accessibility.*

| AI Solution Advisor (`/advisor`) | Protected Admin Dashboard (`/admin`) |
| :---: | :---: |
| ![AI Advisor](./docs/screenshots/after/advisor_result_desktop.png) | ![Admin Dashboard](./docs/screenshots/after/admin_desktop_viewport.png) |

---

## 3. Features Implemented

- **Editorial Marketing & Discovery Pages:** `/` (Outcome Hero, Filterable Service Matrix, Delivery Methodology, Technology Capabilities, Executive FAQ), `/services`, `/services/[slug]` (SSG for all 6 verified models), `/industries`, `/technologies`, `/how-we-work`, `/about`, `/privacy`, `/terms`, and static `/404`.
- **AI Solution Advisor (`/advisor` & `POST /api/advisor`):**
  - Captures problem statement, timeline, budget range, existing engineering capability, and industry context.
  - Grounded strictly in Eshkon's 6 verified services (`src/data/eshkon.ts`), guarded against prompt injection, validated via Zod (`advisorOutputSchema`), and resilient via a deterministic fallback engine.
  - Converts generated Project Briefs into pre-filled `/contact` enquiries in one click.
- **Multi-Step Project Enquiry (`/contact` & `POST /api/enquiries`):**
  - Progressive 3-step flow (`Objective` → `Scope & Budget` → `Contact & NDA`) using React Hook Form + Zod.
  - Generates reference codes (`ESH-2026-XXXX`), stores optional AI briefs, and logs initial `New` lead status history.
- **Protected Admin Dashboard (`/admin` & `/api/admin/*`):**
  - Dual-mode Auth: Supabase Auth + `admin_profiles` RBAC when configured, or signed HMAC `httpOnly` cookie session in Demo Mode (`admin@eshkon.demo` / `EshkonDemo!2026`).
  - KPI summary cards, search & status/service filters, AI-generated lead summary, pipeline status transitions (`New` → `Contacted` → `Qualified` → `Proposal sent` → `Closed`) with immutable audit history, and formula-safe CSV export.

---

## 4. Technology Stack

- **Framework:** Next.js 15.5 (App Router, React 19, TypeScript 5.9)
- **Styling & Motion:** Tailwind CSS v4, Lucide Icons, Framer Motion (`LazyMotion` + `prefers-reduced-motion`)
- **Validation & Forms:** Zod, React Hook Form (`@hookform/resolvers`)
- **Database & Auth:** Supabase PostgreSQL + Row Level Security (`supabase/migrations/001_init.sql`) + Local Demo Fallback (`.data/demo-db.json`)
- **AI:** Google Gemini API (`gemini-2.5-flash` via REST with 14s timeout) + Deterministic Rule-Based Engine
- **Testing & QA:** Vitest (`12/12` unit tests), Playwright (`5/5` E2E tests), Lighthouse v13.8.0

---

## 5. Local Setup & Environment Variables

```bash
# 1. Install dependencies
pnpm install

# 2. Configure environment (optional — works out-of-the-box in Demo Mode!)
cp .env.example .env.local

# 3. Run development server
npm run dev
```

### Environment Variables (`.env.example`)
| Variable | Required? | Purpose |
| :--- | :---: | :--- |
| `NEXT_PUBLIC_SITE_URL` | Optional | Canonical URL for metadata, `sitemap.xml`, and `robots.txt` |
| `GEMINI_API_KEY` | Optional | Enables live Gemini AI responses on `/api/advisor` (falls back deterministically if omitted) |
| `GEMINI_MODEL` | Optional | Defaults to `gemini-2.5-flash` |
| `NEXT_PUBLIC_SUPABASE_URL` | Optional | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Optional | Supabase anon key for Auth |
| `SUPABASE_SERVICE_ROLE_KEY` | Optional | Server-only key for writing enquiries/briefs |
| `ADMIN_SESSION_SECRET` | Optional | HMAC signing secret for admin session cookies |
| `DEMO_ADMIN_EMAIL` / `DEMO_ADMIN_PASSWORD` | Optional | Demo login credentials (`admin@eshkon.demo` / `EshkonDemo!2026`) |

---

## 6. Testing & Verification Commands

```bash
npm run typecheck   # TypeScript strict check (0 errors)
npm run lint        # ESLint Next.js & TS rules (0 errors)
npm run test        # Vitest unit tests (12/12 passed)
npm run build       # Next.js production build (28 routes)
npm run test:e2e    # Playwright E2E tests (5/5 passed)
```

---

## 7. Deployment Instructions (Vercel + Supabase)

1. **Supabase Setup:** Create a free Supabase project, open **SQL Editor**, and run [`supabase/migrations/001_init.sql`](./supabase/migrations/001_init.sql). Create an admin user in **Authentication → Users** and insert their `id` & `email` into `public.admin_profiles`.
2. **GitHub Push:** Create a repository (e.g., `deepanshu089/eshkon-reimagined`), add remote, and push `main`.
3. **Vercel Deploy:** Run `vercel --prod` (after `vercel login`) or import the GitHub repo in Vercel, configure `.env.local` keys in Project Settings, and deploy.

---

## 8. Key Documentation Index

- [`AUDIT.md`](./AUDIT.md) — 15 verified P0/P1/P2 audit findings with screenshot & Lighthouse evidence
- [`PRODUCT_STRATEGY.md`](./PRODUCT_STRATEGY.md) — Personas, journeys, prioritization matrix, trade-offs
- [`DESIGN_DECISIONS.md`](./DESIGN_DECISIONS.md) — Competitor analysis, design alternatives, token system
- [`ARCHITECTURE.md`](./ARCHITECTURE.md) — System & ER diagrams, API docs, security controls
- [`PERFORMANCE_REPORT.md`](./PERFORMANCE_REPORT.md) — Measured Before vs. After Lighthouse benchmarks
- [`TEST_REPORT.md`](./TEST_REPORT.md) — Unit & E2E test execution report
- [`AI_USAGE.md`](./AI_USAGE.md) — AI transparency log & verified defect fixes
- [`ROADMAP.md`](./ROADMAP.md) — Post-24h prioritized roadmap
- [`docs/PRESENTATION_SCRIPT_AND_INTERVIEW_GUIDE.md`](./docs/PRESENTATION_SCRIPT_AND_INTERVIEW_GUIDE.md) — 15-minute presentation script & interview Q&A
- [`docs/Eshkon_Case_Study_Deepanshu_Sharma.pptx`](./docs/Eshkon_Case_Study_Deepanshu_Sharma.pptx) & [PDF](./docs/Eshkon_Case_Study_Deepanshu_Sharma.pdf)


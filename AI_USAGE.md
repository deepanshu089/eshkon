# AI Usage & Engineering Transparency (`AI_USAGE.md`)

This document maintains an honest record of where AI accelerated execution, where deterministic code was chosen instead, and what manual verification and bug fixes were performed.

---

## 1. AI-Assisted Product Feature: Technology Solution Advisor

### Why AI Is Useful Here
Prospective clients rarely phrase needs using internal consultancy taxonomy (*Delivery Pod* vs. *Product Engineering* vs. *Staff Augmentation*). Natural-language interpretation helps translate unstructured business bottlenecks into structured problem framing, tailored discovery questions, and rationale.

### Where Deterministic Logic Is Preferable
- **Service Catalog Grounding:** Instead of a vector database or autonomous agent, Eshkon's 6 verified services, ownership splits, and technologies are injected as a curated TypeScript catalog (`src/data/eshkon.ts`).
- **Schema Enforcement:** Every response must pass `advisorOutputSchema` (`zod`) before reaching the browser.
- **Deterministic Rule-Based Fallback (`src/lib/advisor.ts`):** When `GEMINI_API_KEY` is absent, rate-limited, times out (14s `AbortController`), returns malformed JSON, or receives prompt-injection patterns, a deterministic keyword + capability + budget scoring matrix produces a guaranteed structured brief with zero downtime.

---

## 2. AI Assistance During Development (Workflow Log)

| Area | How AI Assisted | Human / Engineer Verification & Overrides |
| :--- | :--- | :--- |
| **Site Audit & Extraction** | Authored Python crawler & Puppeteer/Lighthouse scripts to inspect 33 routes, headers, CSS tokens, and render behavior. | Manually inspected captured screenshots (`home_desktop_viewport.png`, `contact_desktop_viewport.png`) to discover the invisible Hero `<h1>` (`-webkit-text-fill-color: transparent`) and cookie banner form overlap. |
| **Design System & Copy** | Synthesized Tailwind CSS v4 tokens and layout structure around Eshkon's audited palette (`#071725`, `#6536E8`, `#00E7B9`). | Rejected generic dark-neon AI styling and fake testimonials/logos; preserved only verified copy, addresses, and 6 authentic services. |
| **Full-Stack Scaffolding** | Drafted Next.js App Router pages, Zod schemas, Supabase SQL + RLS policies, and unit/E2E tests. | Caught & resolved 3 real defects during verification (listed below). |
| **Case Study & Docs** | Structured markdown reports and `python-pptx` slide generation using verified measurements. | Verified every benchmark figure directly against JSON Lighthouse outputs (`browser_audit_before.json`, `browser_audit_after.json`). |

---

## 3. Defects Discovered & Fixed During Verification

1. **Zod + React Hook Form Type Mismatch (`EnquiryWizard.tsx`):**
   - *Issue:* `.optional().default(...)` inside `enquirySubmissionSchema` caused `tsc --noEmit` to fail (`TS2719` input vs output mismatch in `zodResolver`).
   - *Fix:* Normalized optional fields in `validation.ts` so `z.input` and `z.infer` align cleanly.
2. **Admin Status Banner Race Condition (`AdminDashboardClient.tsx`):**
   - *Issue:* Playwright E2E test 4 failed because `useEffect(..., [selectedLead])` cleared `updateMsg` immediately after `fetchEnquiries()` refreshed the `selectedLead` object reference.
   - *Fix:* Split effect dependencies so note/message reset only fires when `selectedId` changes.
3. **Advisor Rationale Grammar & Pilot Scoring (`src/lib/advisor.ts`):**
   - *Issue:* Visual review of `advisor_result_desktop.png` showed an uppercase imperative verb inside `"because Bring engineering..."` and `Delivery Pods` tying ahead of `AI & Technology Enablement` on an AI pilot prompt.
   - *Fix:* Normalized prose casing and refined pilot/AI keyword scoring weights.
4. **WCAG AA Contrast & Render-Blocking CSS (`globals.css`, `MotionSection.tsx`, `next.config.ts`):**
   - *Issue:* Initial Lighthouse audit flagged `4.43:1` contrast on `text-teal` (`#007674`) over `#F4F8F8` (coupled with `opacity: 0.92` on `MotionSection`) and `159ms` CSS blocking.
   - *Fix:* Darkened `--color-teal` to `#006765`, started `MotionSection` at `opacity: 1`, added `src/app/icon.svg` to eliminate favicon 404s, and enabled `experimental.inlineCss: true` — lifting Lighthouse Accessibility to **100/100** and Mobile Performance to **99/100**.


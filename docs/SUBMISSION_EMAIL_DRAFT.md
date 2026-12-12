**To:** hr@eshkon.in  
**Subject:** Assignment: Deepanshu Sharma  

---

Dear Eshkon Hiring Team,

Thank you for the opportunity to work on the Full Stack Engineer assignment. I am pleased to submit my end-to-end audit, product redesign, full-stack implementation, and case study for **Reimagining Eshkon.com**.

### Submission Links
- **GitHub Repository:** `<INSERT_GITHUB_REPO_URL>`
- **Live Deployed Application:** `<INSERT_VERCEL_LIVE_URL>`
- **Case Study Presentation (PPTX & PDF):** Attached / available in `docs/Eshkon_Case_Study_Deepanshu_Sharma.pdf`
- **Candidate Portfolio:** https://deepanshu-five.vercel.app/
- **Candidate GitHub:** https://github.com/deepanshu089

### Summary of What Was Delivered
1. **Comprehensive Website Audit (`AUDIT.md`):** Audited all 33 accessible routes on `eshkon.com`, uncovering a critical invisible Hero `<h1>` render defect on Chromium, a 573 KB monolithic CSS bundle (95.23% unused), Desktop Lighthouse Performance of 67/100, landmark nesting defects, and conversion friction across the 6 services and contact flow.
2. **Product Strategy & Precision Editorial Design (`PRODUCT_STRATEGY.md`, `DESIGN_DECISIONS.md`):** Preserved Eshkon's authentic brand identity, verified services, Ahmedabad headquarters, regional coverage, and NDA-first confidentiality standard—zero fabricated logos or stats.
3. **Full-Stack Next.js Application:**
   - **Frontend:** Outcome-oriented Homepage, Services Comparison Matrix, 6 statically generated Service Detail pages (`/services/[slug]`), Industries, Technologies, How We Work, About, Legal, and custom 404.
   - **AI Solution Advisor (`/advisor`):** Server-side Gemini integration grounded in Eshkon's 6 verified services with Zod JSON validation, prompt-injection safeguards, rate limiting, deterministic rule-based fallback, and one-click conversion into an enquiry.
   - **3-Step Enquiry & Protected Admin Dashboard (`/contact`, `/admin`):** React Hook Form + Zod qualification wizard, PostgreSQL/Supabase schema & RLS migrations (`supabase/migrations/001_init.sql`), immutable lead status history, and CSV export (demonstration environment with clearly labeled synthetic leads).
4. **Verified Quality & Performance (`TEST_REPORT.md`, `PERFORMANCE_REPORT.md`):**
   - `npm run typecheck` & `npm run lint`: 0 errors.
   - Vitest unit suite: **12/12 passing**; Playwright E2E suite: **5/5 passing**.
   - Lighthouse: **99 Mobile / 86 Desktop Performance** (up from 93 / 67), **100 Accessibility**, **100 Best Practices**, **100 SEO**, and **0 external render-blocking CSS**.

> **Note on Demonstration Infrastructure:** In line with the assignment guidelines, no automated enquiries were sent to Eshkon's live site or `sales@eshkon.com`. For evaluating `/admin` in Demo Mode, use `admin@eshkon.demo` / `EshkonDemo!2026`.

I look forward to walking through the architecture, trade-offs, and live demo in the technical interview.

Best regards,  
**Deepanshu Sharma**  
https://github.com/deepanshu089 | https://deepanshu-five.vercel.app/


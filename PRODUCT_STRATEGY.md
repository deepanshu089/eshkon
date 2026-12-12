# Product Strategy — Reimagining Eshkon (`PRODUCT_STRATEGY.md`)

**Central Theme:** *Reimagining Eshkon: From an Informational Website to an Intelligent Client Acquisition Platform.*

---

## 1. Problem Statements

1. **First-Impression Clarity Gap:** Prospective B2B buyers landing on `eshkon.com` encounter a broken hero `<h1>` render (`AUD-01`), abstract copy, and 9,300+ pixels of narrative scrolling before understanding how Eshkon's 6 delivery models differ.
2. **Service Selection Friction:** Buyers know their business problem (e.g., missed release dates, legacy portal bottlenecks, unproven AI workflow) but do not know whether they need *Staff Augmentation*, a *Dedicated Team*, a *Delivery Pod*, *Product Engineering*, *Web & App Development*, or *AI Enablement* (`AUD-03`).
3. **Unqualified Lead Intake:** The existing contact form captures minimal unstructured text without budget, timeline, or technical context, forcing manual triage while giving the buyer zero immediate value (`AUD-04`, `AUD-15`).
4. **Engineering Quality Disconnect:** For an IT services company selling modern web & AI delivery, shipping a 573 KB stylesheet (`95.23%` unused CSS), staging class names in production, and a 67/100 Desktop Lighthouse score undermines technical credibility (`AUD-02`).

---

## 2. Target Users & Personas

### Persona 1: "Maya" — VP of Engineering / CTO (Growth-Stage SaaS, UK/US)
- **Context:** 40-person product org; roadmap outpacing hiring; considering Staff Augmentation vs. a Dedicated Team.
- **Fears:** Low-context offshore contractors who need constant hand-holding, IP/NDA leakage, hidden management overhead.
- **Needs:** Proof of engineering rigor (fast, accessible, clean site), clear ownership split ("who directs the backlog?"), and fast specialist matching.

### Persona 2: "Rohan" — COO / Head of Operations (Property, Logistics, or Services, UAE/India/EU)
- **Context:** Manual spreadsheet/email workflows slowing multi-party operations; wants a portal or practical AI automation pilot without burning \$200k on an unproven experiment.
- **Fears:** Over-engineered vendor pitches, scope creep, vague timelines.
- **Needs:** Plain-English guidance on *Delivery Pods* vs. *AI & Technology Enablement*, structured discovery brief, and clear NDA-first process.

### Persona 3: "Elena" — Founder / Product Lead (New Digital Initiative)
- **Context:** Clear customer pain point, uncertain technical architecture or MVP scope.
- **Fears:** Building the wrong thing before validating feasibility.
- **Needs:** *Product Engineering* vs. *Web & Application Development* clarity, interactive Solution Advisor to translate rough goals into phased deliverables and discovery questions.

### Persona 4: "Eshkon Delivery / Sales Lead" (Internal Admin User)
- **Context:** Reviews incoming enquiries daily and prepares for discovery calls.
- **Needs:** Protected dashboard with lead summaries, AI-recommended service fit, budget/timeline filters, status pipeline (`New` → `Closed`), and audit history.

---

## 3. Customer Journey: Existing vs. Proposed

### Existing Journey
1. Lands on `/` → Hero `<h1>` is invisible (`AUD-01`); sees generic "Let's connect".
2. Scrolls through 9,353px of alternating sections → Still unsure which of 6 services fits.
3. Clicks `/services` or `/contact` → Cookie banner overlaps form fields (`AUD-05`).
4. Types rough paragraph into static form → Submits with no brief, no timeline/budget framing, and no clear next step.

### Proposed Intelligent Acquisition Journey
1. **Immediate Clarity (`/`):** Crisp visible hero (`Build. Scale. Deliver.`) + outcome statement + verified regional/NDA posture + two clear actions: **"Launch AI Solution Advisor"** or **"Start a Project Enquiry"**.
2. **Interactive Discovery (`/advisor` or `/services`):** Buyer compares the 6 models side-by-side OR describes their problem, timeline, budget, and internal capability in the **AI Solution Advisor**.
3. **Structured Value Before Contact:** Advisor outputs a grounded, non-binding **Project Brief** (recommended primary & alternative Eshkon service, rationale, delivery phases, indicative team shape, assumptions, risks, and discovery call questions).
4. **Frictionless Conversion (`/contact`):** One click transfers the brief into a 3-step validated enquiry form (or buyer fills it directly). Clear confirmation summarizes next steps and NDA-first protocol.
5. **Operational Follow-Through (`/admin`):** Eshkon lead owner logs into protected Admin Dashboard, reviews the structured brief + lead qualification metadata, updates status (`New` → `Contacted` → `Qualified` → `Proposal sent` → `Closed`), and exports CSV when needed.

---

## 4. Feature Prioritisation Matrix (24-Hour Scope)

| Feature | Business Impact | User Impact | Effort | Priority | Decision |
| :--- | :---: | :---: | :---: | :---: | :--- |
| Fix Hero H1 + Semantic Landmarks + Tailwind Token System | Very High | Very High | Medium | **P0** | **Build** |
| Homepage + Services Overview + 6 Dynamic Service Pages | Very High | High | Medium | **P0** | **Build** |
| AI Solution Advisor (Gemini + Deterministic Fallback + Zod) | Very High | Very High | High | **P0** | **Build** |
| Multi-step Contact Enquiry + Server Validation + Rate Limit | Very High | Very High | Medium | **P0** | **Build** |
| Protected Admin Dashboard (Metrics, Filters, Status History, CSV) | High | High | Medium | **P0** | **Build** |
| About, Industries, Technologies, How We Work, Legal & 404 | High | Medium | Low | **P1** | **Build** |
| Automated Vitest + Playwright E2E + Lighthouse Verification | High | High | Medium | **P0** | **Build** |
| Live CMS / HubSpot CRM / Automated Calendar Scheduling | Medium | Medium | High | **P2** | **Roadmap** |
| Multi-language i18n (Arabic/German) & Vector RAG | Low | Low | High | **P2** | **Roadmap** |

---

## 5. Success Metrics (Measurable Targets)

- **Technical Performance:** Lighthouse Performance ≥ 95 (Desktop & Mobile), Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95; LCP ≤ 2.5s; CLS ≤ 0.1.
- **Code & Bundle Efficiency:** Zero unused staging CSS; CSS payload reduced by > 85% compared to baseline 573 KB bundle.
- **Acquisition UX:** Time to identify matching service ≤ 90 seconds via Comparison Matrix or AI Solution Advisor; 100% of enquiries structured with objective, service, timeline, budget, and consent.
- **Reliability:** 100% pass rate on unit/API validation tests, AI fallback tests, and E2E critical path tests.

---

## 6. Scope, Non-Goals & Key Trade-Offs

### In Scope
- Complete Next.js App Router + TypeScript + Tailwind CSS rebuild preserving Eshkon's authentic brand identity, verified services, and factual locations/emails.
- Server-side Gemini API integration with strict Zod output schema, prompt-injection safeguards, timeout handling, and deterministic rule-based fallback.
- PostgreSQL / Supabase migrations + RLS policies + dual-mode persistence layer (live Supabase when env keys are present; durable local JSON demo store with synthetic seeded data when running offline/evaluation mode).
- Protected Admin Dashboard (`/admin`) with authentication, lead status audit log, and CSV export.

### Explicit Non-Goals
- **No fabricated social proof:** Zero invented client logos, fake testimonials, or unverified revenue/headcount claims.
- **No production disruption:** Zero automated writes or spam to `eshkon.com` or `sales@eshkon.com`.
- **No unnecessary complexity:** Curated TypeScript knowledge base + structured prompt instead of an unnecessary vector database for 6 well-defined services.

### Key Trade-Offs
- **Curated Grounding vs. Vector RAG:** With 6 canonical services and 4 industries, passing a structured ~1.5 KB service catalog directly in the system prompt eliminates vector DB latency, stale embeddings, and hallucination drift.
- **Dual-Mode Persistence vs. Hard-Blocked Supabase Dependency:** Supporting Supabase PostgreSQL via clean repository abstraction *plus* a local file-backed demo store guarantees reviewers can test the full enquiry → advisor → admin flow immediately on clone or preview without external credential deadlocks, while shipping real production SQL migrations and RLS policies.


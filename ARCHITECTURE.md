# System Architecture (`ARCHITECTURE.md`)

---

## 1. High-Level Architecture Overview

The rebuilt Eshkon platform is a full-stack **Next.js 15 App Router** application engineered for edge-ready SSR/SSG performance, grounded AI solution scoping, and secure lead pipeline management.

```mermaid
flowchart LR
    Client["Prospective Client Browser"] -->|"SSG / SSR Routes"| NextApp["Next.js App Router (React 19 + Tailwind CSS v4)"]
    Client -->|"POST /api/advisor"| AdvisorAPI["AI Solution Advisor Route"]
    Client -->|"POST /api/enquiries"| EnquiryAPI["Project Enquiry Route"]
    Admin["Eshkon Delivery Lead"] -->|"/admin + Auth Cookie"| AdminAPI["Protected Admin APIs"]

    AdvisorAPI -->|"Zod + Injection Guard + Rate Limit"| Gemini["Google Gemini API (Timeout 14s)"]
    Gemini -->|"Fallback on Error / Missing Key"| Deterministic["Deterministic Rule Engine"]
    AdvisorAPI -->|"If consentToSave = true"| Repo["Repository Layer (src/lib/db.ts)"]

    EnquiryAPI -->|"Zod + Honeypot + Rate Limit"| Repo
    AdminAPI -->|"HMAC / Supabase Session Check"| Repo

    Repo -->|"When Supabase Env Present"| Supabase["Supabase PostgreSQL + RLS"]
    Repo -->|"Local / Demo Mode"| DemoDB["File-Backed Demo Store (.data/demo-db.json)"]
```

---

## 2. Database Schema & Entity Relationships

Defined in [`supabase/migrations/001_init.sql`](./supabase/migrations/001_init.sql) with Row Level Security (RLS) enabled on every table:

```mermaid
erDiagram
    ADMIN_PROFILES {
        uuid id PK
        text email
        text full_name
        text role
        boolean is_active
    }
    AI_RECOMMENDATIONS {
        uuid id PK
        text problem_summary
        text primary_service_slug
        text alternative_service_slug
        text generation_mode
        jsonb structured_output
        boolean consent_for_storage
    }
    PROJECT_BRIEFS {
        uuid id PK
        uuid ai_recommendation_id FK
        text title
        text recommended_service
        jsonb delivery_phases
        jsonb team_composition
    }
    ENQUIRIES {
        uuid id PK
        text reference_code
        text name
        text work_email
        text company
        text service_interest
        text budget_range
        text timeline
        lead_status status
        uuid project_brief_id FK
        boolean is_synthetic
    }
    LEAD_STATUS_HISTORY {
        uuid id PK
        uuid enquiry_id FK
        lead_status previous_status
        lead_status new_status
        text changed_by_label
        text note
    }

    AI_RECOMMENDATIONS ||--o{ PROJECT_BRIEFS : "produces"
    PROJECT_BRIEFS ||--o{ ENQUIRIES : "attaches_to"
    ENQUIRIES ||--o{ LEAD_STATUS_HISTORY : "audits"
```

---

## 3. API Endpoint Reference

| Endpoint | Method | Auth | Rate Limit | Purpose |
| :--- | :---: | :---: | :---: | :--- |
| `/api/health` | `GET` | Public | — | Reports runtime persistence mode (`supabase` or `demo_local`) and AI readiness. |
| `/api/advisor` | `POST` | Public | 12 / 15 min | Validates intake via `advisorRequestSchema`, runs Gemini or deterministic fallback, returns Zod-validated Project Brief. |
| `/api/enquiries` | `POST` | Public | 8 / 15 min | Validates multi-step enquiry + honeypot + consent, creates `ESH-YYYY-XXXX` reference and initial `New` history record. |
| `/api/admin/login` | `POST` | Public | 10 / 15 min | Authenticates via Supabase Auth (with `admin_profiles` check) or Demo credentials; sets `httpOnly` HMAC-signed cookie. |
| `/api/admin/logout` | `POST` | Public | — | Clears `eshkon_admin_session` cookie. |
| `/api/admin/enquiries` | `GET` | Admin | — | Returns KPI metrics, filtered enquiries, audit history, or formula-safe CSV export (`?format=csv`). |
| `/api/admin/enquiries/[id]` | `PATCH` | Admin | — | Validates `leadStatusUpdateSchema` (`New`, `Contacted`, `Qualified`, `Proposal sent`, `Closed`) and appends immutable history entry. |

---

## 4. Security & Reliability Controls

- **Server-Only Secrets:** `GEMINI_API_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, and `ADMIN_SESSION_SECRET` are strictly server-side and never imported into client components.
- **Input & Output Validation:** Shared Zod schemas enforce bounds on every boundary, including validating LLM JSON output before returning it to clients (`advisorOutputSchema`).
- **Prompt Injection Mitigation:** `hasPromptInjectionSignals()` and `neutralizePromptText()` strip control characters, neutralize code fences, and route adversarial prompts cleanly to the deterministic engine.
- **Session Security:** Admin cookies use `httpOnly`, `SameSite=Lax`, `Secure` (production), and constant-time HMAC signature verification (`crypto.timingSafeEqual`).
- **CSV Formula Neutralization:** `escapeCsvCell()` prefixes leading `=`, `+`, `-`, `@` characters to prevent spreadsheet formula execution.
- **Security Headers:** `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, and strict `Permissions-Policy` in [`next.config.ts`](./next.config.ts).


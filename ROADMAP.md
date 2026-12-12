# Future Roadmap (`ROADMAP.md`)

Features intentionally deferred beyond the 24-hour assignment deadline to protect reliability, code quality, and core acquisition value.

| Horizon | Initiative | Description & Business Value | Why Deferred in 24-Hour Window |
| :--- | :--- | :--- | :--- |
| **Phase 2 (Weeks 1–2)** | **Headless CMS Integration** | Connect Sanity or Contentful for `/insights` articles, service FAQ edits, and verified case studies without code deploys. | Static typed TypeScript data (`src/data/eshkon.ts`) ensures zero external CMS latency and type-safe SSG within 24h. |
| **Phase 2 (Weeks 1–2)** | **CRM & Notification Webhooks** | Push qualified enquiries + Solution Briefs into HubSpot / Salesforce and notify `#sales-triage` in Slack with NDA template triggers. | External CRM credentials and Eshkon's production webhook endpoints were unavailable and out of scope for demo safety. |
| **Phase 2 (Weeks 2–3)** | **Calendar Booking Integration** | Embed Cal.com / Google Calendar availability directly on the `/contact` confirmation screen for instant discovery call scheduling. | Requires live calendar OAuth credentials and team timezone schedules. |
| **Phase 3 (Weeks 3–5)** | **Verified Case Studies & Proof** | Publish approved, anonymized engagement case studies (architecture before/after, measurable delivery outcomes) once client sign-off is obtained. | Eshkon explicitly enforces NDA-first confidentiality; inventing client logos or stats violates assignment integrity. |
| **Phase 3 (Weeks 4–6)** | **Enhanced AI Retrieval & Evals** | Add structured RAG over approved Eshkon technical playbooks + automated LLM evaluation harness (faithfulness, schema compliance, latency tracking). | For 6 canonical services, curated prompt context + deterministic fallback outperforms RAG on latency and predictability. |
| **Phase 3 (Weeks 4–6)** | **Automated Lead Routing** | Route leads automatically by region (`US/UK/EU/UAE/IN`), service type, and budget tier to regional delivery leads. | Single unified Admin Dashboard (`New` → `Closed`) covers initial triage cleanly. |
| **Phase 4 (Month 2+)** | **Observability & Error Telemetry** | Integrate OpenTelemetry / Sentry for API latency, Gemini fallback rate alerts, and structured audit logging. | Local health endpoint and status history table provide core visibility first. |
| **Phase 4 (Month 2+)** | **Privacy-Preserving Analytics & A/B Tests** | Measure Advisor → Enquiry conversion funnel and headline/CTA experiments via first-party or consent-gated analytics. | Avoiding third-party tracking scripts keeps initial payload lean and eliminates consent banner collisions (`AUD-05`). |
| **Phase 4 (Month 2+)** | **Client Discovery Portal** | Authenticated workspace for prospective clients to track NDA status, review shared architecture briefs, and comment on phase proposals. | Requires multi-tenant client RBAC beyond internal lead triage. |
| **Phase 4 (Month 2+)** | **Multilingual Support & Security Hardening** | Regional localization (Arabic for UAE, German/French for EU) plus Upstash Redis distributed rate limiting, CSP nonces, and cross-browser CI matrix (WebKit/Firefox). | In-memory rate limiting + Chromium verification establish baseline protection; distributed Redis is recommended for multi-region serverless scale. |


import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import type {
  AdvisorRequestInput,
  AdvisorStructuredOutput,
  EnquirySubmissionInput,
  LeadStatus,
} from "@/lib/validation";
import { sanitizeUserText } from "@/lib/security";

export interface StoredAiRecommendation {
  id: string;
  problemSummary: string;
  timelinePreference: string;
  budgetRange: string;
  existingCapability: string;
  industryContext: string;
  primaryServiceSlug: string;
  alternativeServiceSlug: string;
  generationMode: "gemini" | "deterministic_fallback";
  modelName: string | null;
  structuredOutput: AdvisorStructuredOutput;
  consentForStorage: boolean;
  createdAt: string;
}

export interface LeadStatusHistoryEntry {
  id: string;
  enquiryId: string;
  previousStatus: LeadStatus | null;
  newStatus: LeadStatus;
  changedByLabel: string;
  note: string;
  createdAt: string;
}

export interface StoredEnquiry {
  id: string;
  referenceCode: string;
  name: string;
  workEmail: string;
  company: string;
  phone: string;
  projectObjective: string;
  serviceInterest: string;
  budgetRange: string;
  timeline: string;
  requirements: string;
  consentAccepted: boolean;
  ndaRequested: boolean;
  status: LeadStatus;
  aiRecommendationId: string | null;
  aiSummary: string;
  briefPayload: AdvisorStructuredOutput | null;
  source: "contact_form" | "ai_advisor" | "synthetic_demo";
  isSynthetic: boolean;
  createdAt: string;
  updatedAt: string;
}

interface DemoDatabaseState {
  enquiries: StoredEnquiry[];
  aiRecommendations: StoredAiRecommendation[];
  statusHistory: LeadStatusHistoryEntry[];
}

const DATA_DIR = path.join(process.cwd(), ".data");
const DB_FILE = path.join(DATA_DIR, "demo-db.json");

function isSupabaseServiceConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() &&
      process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()
  );
}

function getSupabaseAdminClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false } }
  );
}

function buildInitialSyntheticSeed(): DemoDatabaseState {
  const now = Date.now();
  const iso = (hoursAgo: number) =>
    new Date(now - hoursAgo * 3600 * 1000).toISOString();

  const enquiries: StoredEnquiry[] = [
    {
      id: "demo-enq-1001",
      referenceCode: "ESH-2026-1001",
      name: "Aarav Mehta (Synthetic Demo)",
      workEmail: "aarav.mehta@example-logistics.invalid",
      company: "Northstar Freight Systems [Synthetic Demo]",
      phone: "+44 20 7946 0192",
      projectObjective: "Automate a workflow or pilot applied AI",
      serviceInterest: "AI & Technology Enablement",
      budgetRange: "$15k – $40k",
      timeline: "1 – 3 months",
      requirements:
        "Synthetic demonstration lead: Looking to automate customs exception triage from incoming shipping manifests without replacing our existing ERP.",
      consentAccepted: true,
      ndaRequested: true,
      status: "Qualified",
      aiRecommendationId: null,
      aiSummary:
        "Recommended AI & Technology Enablement (5-week controlled pilot) with deterministic schema validation and ERP webhook integration.",
      briefPayload: null,
      source: "synthetic_demo",
      isSynthetic: true,
      createdAt: iso(42),
      updatedAt: iso(14),
    },
    {
      id: "demo-enq-1002",
      referenceCode: "ESH-2026-1002",
      name: "Claire Bennett (Synthetic Demo)",
      workEmail: "claire.b@example-proptech.invalid",
      company: "Harbourview Estates Platform [Synthetic Demo]",
      phone: "",
      projectObjective: "Build a new web platform or portal",
      serviceInterest: "Delivery Pods",
      budgetRange: "$40k – $100k",
      timeline: "1 – 3 months",
      requirements:
        "Synthetic demonstration lead: Need a bounded Delivery Pod to ship a tenant & field-inspector portal integrated with Azure AD and asset records.",
      consentAccepted: true,
      ndaRequested: true,
      status: "Proposal sent",
      aiRecommendationId: null,
      aiSummary:
        "Recommended Delivery Pod (10-week bounded release) with Delivery Lead, 2 Full-Stack Next.js/.NET Engineers, and Playwright QA.",
      briefPayload: null,
      source: "synthetic_demo",
      isSynthetic: true,
      createdAt: iso(78),
      updatedAt: iso(22),
    },
    {
      id: "demo-enq-1003",
      referenceCode: "ESH-2026-1003",
      name: "Daniel Okafor (Synthetic Demo)",
      workEmail: "d.okafor@example-saas.invalid",
      company: "LedgerPulse Cloud [Synthetic Demo]",
      phone: "+1 415 555 0144",
      projectObjective: "Add specialist engineering capacity",
      serviceInterest: "Dedicated Development Teams",
      budgetRange: "Ongoing Monthly Team",
      timeline: "Immediate (Within 2 weeks)",
      requirements:
        "Synthetic demonstration lead: Internal roadmap is 4 months behind across Next.js billing workflows and Node.js integrations. Our VP Eng retains backlog direction.",
      consentAccepted: true,
      ndaRequested: true,
      status: "New",
      aiRecommendationId: null,
      aiSummary:
        "Recommended Dedicated Development Team (Tech Lead + 3 Full-Stack Engineers) embedded inside existing Jira/GitHub workflow.",
      briefPayload: null,
      source: "synthetic_demo",
      isSynthetic: true,
      createdAt: iso(5),
      updatedAt: iso(5),
    },
    {
      id: "demo-enq-1004",
      referenceCode: "ESH-2026-1004",
      name: "Nadia Al-Mansoor (Synthetic Demo)",
      workEmail: "nadia@example-advisory.invalid",
      company: "Crescent Risk Partners [Synthetic Demo]",
      phone: "+971 4 555 0183",
      projectObjective: "Launch or validate a new digital product",
      serviceInterest: "Product Engineering",
      budgetRange: "$40k – $100k",
      timeline: "3 – 6 months",
      requirements:
        "Synthetic demonstration lead: Exploring a client-facing compliance workspace; need discovery validation and lean v1 release before scaling investment.",
      consentAccepted: true,
      ndaRequested: true,
      status: "Contacted",
      aiRecommendationId: null,
      aiSummary:
        "Recommended Product Engineering (Clarify → Test → Release loop) with NDA-first discovery workshop.",
      briefPayload: null,
      source: "synthetic_demo",
      isSynthetic: true,
      createdAt: iso(19),
      updatedAt: iso(9),
    },
  ];

  const statusHistory: LeadStatusHistoryEntry[] = [
    {
      id: "hist-1",
      enquiryId: "demo-enq-1001",
      previousStatus: null,
      newStatus: "New",
      changedByLabel: "system",
      note: "Synthetic demo enquiry seeded",
      createdAt: iso(42),
    },
    {
      id: "hist-2",
      enquiryId: "demo-enq-1001",
      previousStatus: "New",
      newStatus: "Qualified",
      changedByLabel: "admin@eshkon.demo",
      note: "NDA sent; workflow scope fits 5-week AI pilot.",
      createdAt: iso(14),
    },
    {
      id: "hist-3",
      enquiryId: "demo-enq-1002",
      previousStatus: "Qualified",
      newStatus: "Proposal sent",
      changedByLabel: "admin@eshkon.demo",
      note: "Delivery Pod milestone plan shared for review.",
      createdAt: iso(22),
    },
  ];

  return {
    enquiries,
    aiRecommendations: [],
    statusHistory,
  };
}

function readDemoDb(): DemoDatabaseState {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(DB_FILE)) {
      const seed = buildInitialSyntheticSeed();
      fs.writeFileSync(DB_FILE, JSON.stringify(seed, null, 2), "utf8");
      return seed;
    }
    const raw = fs.readFileSync(DB_FILE, "utf8");
    return JSON.parse(raw) as DemoDatabaseState;
  } catch {
    return buildInitialSyntheticSeed();
  }
}

function writeDemoDb(state: DemoDatabaseState): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DB_FILE, JSON.stringify(state, null, 2), "utf8");
  } catch {
    // Graceful no-op on read-only serverless filesystems
  }
}

export function getPersistenceMode(): "supabase" | "demo_local" {
  return isSupabaseServiceConfigured() ? "supabase" : "demo_local";
}

export async function saveAiRecommendationRecord(params: {
  input: AdvisorRequestInput;
  output: AdvisorStructuredOutput;
  generationMode: "gemini" | "deterministic_fallback";
  modelName: string | null;
}): Promise<string> {
  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();

  if (isSupabaseServiceConfigured()) {
    try {
      const sb = getSupabaseAdminClient();
      const { data, error } = await sb
        .from("ai_recommendations")
        .insert({
          session_token: crypto.randomUUID(),
          problem_summary: sanitizeUserText(params.input.problemStatement, 2500),
          timeline_preference: params.input.timeline,
          budget_range: params.input.budgetRange,
          existing_capability: params.input.existingCapability,
          industry_context: sanitizeUserText(params.input.industryContext || "", 200),
          primary_service_slug: params.output.recommendedPrimaryService,
          alternative_service_slug: params.output.alternativeService,
          generation_mode: params.generationMode,
          model_name: params.modelName,
          structured_output: params.output,
          consent_for_storage: Boolean(params.input.consentToSave),
        })
        .select("id")
        .single();
      if (!error && data?.id) return data.id;
    } catch {
      // Fall through to demo store if Supabase unreachable
    }
  }

  const db = readDemoDb();
  db.aiRecommendations.unshift({
    id,
    problemSummary: sanitizeUserText(params.input.problemStatement, 2500),
    timelinePreference: params.input.timeline,
    budgetRange: params.input.budgetRange,
    existingCapability: params.input.existingCapability,
    industryContext: sanitizeUserText(params.input.industryContext || "", 200),
    primaryServiceSlug: params.output.recommendedPrimaryService,
    alternativeServiceSlug: params.output.alternativeService,
    generationMode: params.generationMode,
    modelName: params.modelName,
    structuredOutput: params.output,
    consentForStorage: Boolean(params.input.consentToSave),
    createdAt,
  });
  writeDemoDb(db);
  return id;
}

export async function createEnquiryRecord(
  input: EnquirySubmissionInput
): Promise<StoredEnquiry> {
  const now = new Date().toISOString();
  const id = crypto.randomUUID();
  const referenceCode = `ESH-${new Date().getFullYear()}-${Math.floor(
    1000 + Math.random() * 9000
  )}`;
  const source: StoredEnquiry["source"] = input.aiRecommendationId || input.briefPayload
    ? "ai_advisor"
    : "contact_form";

  const summary =
    input.aiSummary ||
    input.briefPayload?.recommendationRationale ||
    `${input.serviceInterest} enquiry (${input.timeline}, ${input.budgetRange}): ${input.projectObjective}`;

  if (isSupabaseServiceConfigured()) {
    try {
      const sb = getSupabaseAdminClient();
      let projectBriefId: string | null = null;

      if (input.briefPayload) {
        const { data: briefRow } = await sb
          .from("project_briefs")
          .insert({
            ai_recommendation_id: input.aiRecommendationId || null,
            title: `${input.company} — ${input.serviceInterest}`,
            business_problem: input.briefPayload.problemUnderstanding,
            recommended_service: input.briefPayload.recommendedPrimaryName,
            alternative_service: input.briefPayload.alternativeServiceName,
            suggested_approach: input.briefPayload.suggestedTechnicalApproach,
            delivery_phases: input.briefPayload.deliveryPhases,
            team_composition: input.briefPayload.indicativeTeamComposition,
            assumptions: input.briefPayload.assumptions,
            risks_and_dependencies: input.briefPayload.risksAndDependencies,
            discovery_questions: input.briefPayload.discoveryCallQuestions,
          })
          .select("id")
          .single();
        projectBriefId = briefRow?.id ?? null;
      }

      const { data: row, error } = await sb
        .from("enquiries")
        .insert({
          reference_code: referenceCode,
          name: sanitizeUserText(input.name, 120),
          work_email: sanitizeUserText(input.workEmail, 160),
          company: sanitizeUserText(input.company, 160),
          phone: sanitizeUserText(input.phone || "", 40),
          project_objective: sanitizeUserText(input.projectObjective, 200),
          service_interest: sanitizeUserText(input.serviceInterest, 120),
          budget_range: input.budgetRange,
          timeline: input.timeline,
          requirements: sanitizeUserText(input.requirements, 3000),
          consent_accepted: true,
          nda_requested: Boolean(input.ndaRequested),
          status: "New",
          project_brief_id: projectBriefId,
          ai_summary: sanitizeUserText(summary, 1200),
          source,
          is_synthetic: false,
        })
        .select("*")
        .single();

      if (!error && row) {
        await sb.from("lead_status_history").insert({
          enquiry_id: row.id,
          previous_status: null,
          new_status: "New",
          changed_by_label: "system",
          note: `Enquiry created via ${source}`,
        });

        return {
          id: row.id,
          referenceCode: row.reference_code,
          name: row.name,
          workEmail: row.work_email,
          company: row.company,
          phone: row.phone || "",
          projectObjective: row.project_objective,
          serviceInterest: row.service_interest,
          budgetRange: row.budget_range,
          timeline: row.timeline,
          requirements: row.requirements,
          consentAccepted: row.consent_accepted,
          ndaRequested: row.nda_requested,
          status: row.status,
          aiRecommendationId: input.aiRecommendationId || null,
          aiSummary: row.ai_summary || "",
          briefPayload: input.briefPayload || null,
          source: row.source,
          isSynthetic: row.is_synthetic,
          createdAt: row.created_at,
          updatedAt: row.updated_at,
        };
      }
    } catch {
      // Fallback to demo store if Supabase insert fails
    }
  }

  const record: StoredEnquiry = {
    id,
    referenceCode,
    name: sanitizeUserText(input.name, 120),
    workEmail: sanitizeUserText(input.workEmail, 160),
    company: sanitizeUserText(input.company, 160),
    phone: sanitizeUserText(input.phone || "", 40),
    projectObjective: sanitizeUserText(input.projectObjective, 200),
    serviceInterest: sanitizeUserText(input.serviceInterest, 120),
    budgetRange: input.budgetRange,
    timeline: input.timeline,
    requirements: sanitizeUserText(input.requirements, 3000),
    consentAccepted: true,
    ndaRequested: Boolean(input.ndaRequested),
    status: "New",
    aiRecommendationId: input.aiRecommendationId || null,
    aiSummary: sanitizeUserText(summary, 1200),
    briefPayload: input.briefPayload || null,
    source,
    isSynthetic: false,
    createdAt: now,
    updatedAt: now,
  };

  const db = readDemoDb();
  db.enquiries.unshift(record);
  db.statusHistory.unshift({
    id: crypto.randomUUID(),
    enquiryId: id,
    previousStatus: null,
    newStatus: "New",
    changedByLabel: "system",
    note: `Enquiry created via ${source}`,
    createdAt: now,
  });
  writeDemoDb(db);
  return record;
}

export async function listEnquiriesForAdmin(): Promise<{
  enquiries: StoredEnquiry[];
  history: LeadStatusHistoryEntry[];
  persistenceMode: "supabase" | "demo_local";
}> {
  if (isSupabaseServiceConfigured()) {
    try {
      const sb = getSupabaseAdminClient();
      const { data: rows, error } = await sb
        .from("enquiries")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(200);

      const { data: histRows } = await sb
        .from("lead_status_history")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(400);

      if (!error && rows) {
        return {
          enquiries: rows.map((r) => ({
            id: r.id,
            referenceCode: r.reference_code,
            name: r.name,
            workEmail: r.work_email,
            company: r.company,
            phone: r.phone || "",
            projectObjective: r.project_objective,
            serviceInterest: r.service_interest,
            budgetRange: r.budget_range,
            timeline: r.timeline,
            requirements: r.requirements,
            consentAccepted: r.consent_accepted,
            ndaRequested: r.nda_requested,
            status: r.status,
            aiRecommendationId: null,
            aiSummary: r.ai_summary || "",
            briefPayload: null,
            source: r.source,
            isSynthetic: r.is_synthetic,
            createdAt: r.created_at,
            updatedAt: r.updated_at,
          })),
          history: (histRows || []).map((h) => ({
            id: h.id,
            enquiryId: h.enquiry_id,
            previousStatus: h.previous_status,
            newStatus: h.new_status,
            changedByLabel: h.changed_by_label,
            note: h.note || "",
            createdAt: h.created_at,
          })),
          persistenceMode: "supabase",
        };
      }
    } catch {
      // Fallback to demo store
    }
  }

  const db = readDemoDb();
  return {
    enquiries: db.enquiries,
    history: db.statusHistory,
    persistenceMode: "demo_local",
  };
}

export async function updateEnquiryStatus(params: {
  id: string;
  newStatus: LeadStatus;
  note?: string;
  changedByLabel: string;
}): Promise<StoredEnquiry | null> {
  const now = new Date().toISOString();
  const cleanNote = sanitizeUserText(params.note || "", 500);

  if (isSupabaseServiceConfigured()) {
    try {
      const sb = getSupabaseAdminClient();
      const { data: existing } = await sb
        .from("enquiries")
        .select("id, status")
        .eq("id", params.id)
        .single();
      if (!existing) return null;

      const { data: updated, error } = await sb
        .from("enquiries")
        .update({ status: params.newStatus })
        .eq("id", params.id)
        .select("*")
        .single();

      if (!error && updated) {
        await sb.from("lead_status_history").insert({
          enquiry_id: params.id,
          previous_status: existing.status,
          new_status: params.newStatus,
          changed_by_label: params.changedByLabel,
          note: cleanNote || `Status updated to ${params.newStatus}`,
        });
        return {
          id: updated.id,
          referenceCode: updated.reference_code,
          name: updated.name,
          workEmail: updated.work_email,
          company: updated.company,
          phone: updated.phone || "",
          projectObjective: updated.project_objective,
          serviceInterest: updated.service_interest,
          budgetRange: updated.budget_range,
          timeline: updated.timeline,
          requirements: updated.requirements,
          consentAccepted: updated.consent_accepted,
          ndaRequested: updated.nda_requested,
          status: updated.status,
          aiRecommendationId: null,
          aiSummary: updated.ai_summary || "",
          briefPayload: null,
          source: updated.source,
          isSynthetic: updated.is_synthetic,
          createdAt: updated.created_at,
          updatedAt: updated.updated_at,
        };
      }
    } catch {
      // Fall through
    }
  }

  const db = readDemoDb();
  const idx = db.enquiries.findIndex((e) => e.id === params.id);
  if (idx === -1) return null;

  const prev = db.enquiries[idx].status;
  db.enquiries[idx] = {
    ...db.enquiries[idx],
    status: params.newStatus,
    updatedAt: now,
  };
  db.statusHistory.unshift({
    id: crypto.randomUUID(),
    enquiryId: params.id,
    previousStatus: prev,
    newStatus: params.newStatus,
    changedByLabel: params.changedByLabel,
    note: cleanNote || `Status updated to ${params.newStatus}`,
    createdAt: now,
  });
  writeDemoDb(db);
  return db.enquiries[idx];
}


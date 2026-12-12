import { z } from "zod";
import { SERVICES } from "@/data/eshkon";

export const SERVICE_SLUGS = [
  "it-staff-augmentation",
  "dedicated-development-teams",
  "delivery-pods",
  "web-application-development",
  "product-engineering",
  "ai-technology-enablement",
] as const;

export type ServiceSlug = (typeof SERVICE_SLUGS)[number];

export const BUDGET_RANGES = [
  "Under $15k (Pilot / Assessment)",
  "$15k – $40k",
  "$40k – $100k",
  "$100k+",
  "Ongoing Monthly Team",
  "Not yet defined",
] as const;

export const TIMELINE_OPTIONS = [
  "Immediate (Within 2 weeks)",
  "1 – 3 months",
  "3 – 6 months",
  "6+ months / Ongoing roadmap",
  "Exploring options",
] as const;

export const EXISTING_CAPABILITY_OPTIONS = [
  "No internal engineering team yet",
  "Small internal team (1–4 engineers)",
  "Established product & engineering org (5+ engineers)",
  "Working with an existing vendor / legacy codebase",
] as const;

export const LEAD_STATUSES = [
  "New",
  "Contacted",
  "Qualified",
  "Proposal sent",
  "Closed",
] as const;

export type LeadStatus = (typeof LEAD_STATUSES)[number];

export const PROJECT_OBJECTIVES = [
  "Add specialist engineering capacity",
  "Build a new web platform or portal",
  "Launch or validate a new digital product",
  "Deliver a bounded technical initiative",
  "Automate a workflow or pilot applied AI",
  "Modernize an existing application",
] as const;

export const advisorRequestSchema = z.object({
  problemStatement: z
    .string()
    .trim()
    .min(20, "Please describe your business problem in at least 20 characters.")
    .max(2500, "Please keep the problem description under 2,500 characters."),
  timeline: z.enum(TIMELINE_OPTIONS),
  budgetRange: z.enum(BUDGET_RANGES),
  existingCapability: z.enum(EXISTING_CAPABILITY_OPTIONS),
  industryContext: z.string().trim().max(200).optional().default(""),
  consentToSave: z.boolean().optional().default(false),
  website: z.string().max(100).optional().default(""),
});

export type AdvisorRequestInput = z.infer<typeof advisorRequestSchema>;

export const advisorOutputSchema = z.object({
  problemUnderstanding: z.string().min(20).max(800),
  recommendedPrimaryService: z.enum(SERVICE_SLUGS),
  recommendedPrimaryName: z.string().min(3),
  alternativeService: z.enum(SERVICE_SLUGS),
  alternativeServiceName: z.string().min(3),
  recommendationRationale: z.string().min(20).max(900),
  suggestedTechnicalApproach: z.string().min(20).max(900),
  deliveryPhases: z
    .array(
      z.object({
        phase: z.string().min(2),
        objective: z.string().min(5),
        indicativeDuration: z.string().min(2),
      })
    )
    .min(2)
    .max(5),
  indicativeTeamComposition: z.array(z.string().min(3)).min(2).max(6),
  assumptions: z.array(z.string().min(5)).min(2).max(6),
  risksAndDependencies: z.array(z.string().min(5)).min(2).max(6),
  suggestedNextSteps: z.array(z.string().min(5)).min(2).max(5),
  discoveryCallQuestions: z.array(z.string().min(5)).min(3).max(6),
  nonBindingNotice: z.string().min(10),
});

export type AdvisorStructuredOutput = z.infer<typeof advisorOutputSchema>;

export const enquirySubmissionSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Name must be 120 characters or fewer."),
  workEmail: z
    .string()
    .trim()
    .email("Please enter a valid work email address.")
    .max(160),
  company: z
    .string()
    .trim()
    .min(2, "Please enter your company or organization name.")
    .max(160),
  phone: z
    .string()
    .trim()
    .max(40)
    .optional(),
  projectObjective: z
    .string()
    .trim()
    .min(3, "Please select or describe your primary project objective.")
    .max(200),
  serviceInterest: z
    .string()
    .trim()
    .min(2, "Please choose a service or 'Not Sure'.")
    .max(120),
  budgetRange: z.enum(BUDGET_RANGES),
  timeline: z.enum(TIMELINE_OPTIONS),
  requirements: z
    .string()
    .trim()
    .min(20, "Please share at least 20 characters about your requirements.")
    .max(3000, "Requirements must stay under 3,000 characters."),
  consent: z.literal(true, {
    errorMap: () => ({
      message: "You must consent to the privacy handling notice to continue.",
    }),
  }),
  ndaRequested: z.boolean().optional(),
  website: z.string().max(120).optional(),
  aiRecommendationId: z.string().trim().max(100).optional(),
  aiSummary: z.string().trim().max(1200).optional(),
  briefPayload: advisorOutputSchema.optional(),
});

export type EnquirySubmissionInput = z.infer<typeof enquirySubmissionSchema>;

export const leadStatusUpdateSchema = z.object({
  status: z.enum(LEAD_STATUSES),
  note: z.string().trim().max(500).optional().default(""),
});

export const adminLoginSchema = z.object({
  email: z.string().trim().email("Valid email required."),
  password: z.string().min(6, "Password must be at least 6 characters.").max(128),
});

export function mapServiceSlugToName(slug: string): string {
  return SERVICES.find((s) => s.slug === slug)?.name ?? "Product Engineering";
}

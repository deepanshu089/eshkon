"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Compass,
  FileText,
  HelpCircle,
  Layers,
  Loader2,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import {
  BUDGET_RANGES,
  EXISTING_CAPABILITY_OPTIONS,
  TIMELINE_OPTIONS,
  type AdvisorStructuredOutput,
} from "@/lib/validation";

const SAMPLE_PROMPTS = [
  {
    label: "SaaS Roadmap Bottleneck",
    problem:
      "Our SaaS billing and customer portal roadmap is 4 months behind schedule. We have a strong internal VP of Engineering and 4 developers, but lack senior Next.js and Node.js capacity to ship upcoming enterprise workflows.",
    timeline: "Immediate (Within 2 weeks)",
    budget: "Ongoing Monthly Team",
    capability: "Small internal team (1–4 engineers)",
    industry: "SaaS, platforms and digital products",
  },
  {
    label: "AI Workflow Automation Pilot",
    problem:
      "Our operations coordinators manually triage 400+ logistics exception emails and PDFs every week into our ERP. We want to test a controlled AI automation pilot with measurable accuracy before committing to full integration.",
    timeline: "1 – 3 months",
    budget: "$15k – $40k",
    capability: "Working with an existing vendor / legacy codebase",
    industry: "Logistics, commerce and multi-party operations",
  },
  {
    label: "New Client Portal MVP",
    problem:
      "We manage multi-site property inspections over spreadsheets and email. We have no internal engineering team yet and need an accountable partner to design, build, and launch a role-aware client and field portal.",
    timeline: "3 – 6 months",
    budget: "$40k – $100k",
    capability: "No internal engineering team yet",
    industry: "Property, infrastructure and field operations",
  },
] as const;

interface AdvisorResponseState {
  id: string | null;
  generationMode: "gemini" | "deterministic_fallback";
  modelName: string | null;
  recommendation: AdvisorStructuredOutput;
}

export function SolutionAdvisorClient() {
  const router = useRouter();
  const [problemStatement, setProblemStatement] = useState("");
  const [timeline, setTimeline] = useState<string>(TIMELINE_OPTIONS[1]);
  const [budgetRange, setBudgetRange] = useState<string>(BUDGET_RANGES[2]);
  const [existingCapability, setExistingCapability] = useState<string>(
    EXISTING_CAPABILITY_OPTIONS[1]
  );
  const [industryContext, setIndustryContext] = useState("");
  const [consentToSave, setConsentToSave] = useState(false);
  const [website, setWebsite] = useState("");

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<AdvisorResponseState | null>(null);

  function applySample(sample: (typeof SAMPLE_PROMPTS)[number]) {
    setProblemStatement(sample.problem);
    setTimeline(sample.timeline);
    setBudgetRange(sample.budget);
    setExistingCapability(sample.capability);
    setIndustryContext(sample.industry);
    setErrorMsg(null);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);

    if (problemStatement.trim().length < 20) {
      setErrorMsg(
        "Please describe your business problem in at least 20 characters so we can evaluate service fit."
      );
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          problemStatement,
          timeline,
          budgetRange,
          existingCapability,
          industryContext,
          consentToSave,
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(
          data.error || "Unable to generate recommendation right now. Please try again."
        );
        return;
      }
      setResult(data as AdvisorResponseState);
    } catch {
      setErrorMsg("Network error while contacting the Solution Advisor.");
    } finally {
      setLoading(false);
    }
  }

  function handleConvertToEnquiry() {
    if (!result) return;
    try {
      sessionStorage.setItem(
        "eshkon_advisor_brief",
        JSON.stringify({
          aiRecommendationId: result.id,
          problemStatement,
          timeline,
          budgetRange,
          recommendation: result.recommendation,
        })
      );
    } catch {
      // Ignore storage failures
    }
    router.push(
      `/contact?from=advisor&service=${encodeURIComponent(
        result.recommendation.recommendedPrimaryName
      )}`
    );
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
      {/* Left: Structured Intake */}
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-5 rounded-2xl border border-border bg-white p-6 sm:p-8 shadow-sm space-y-5"
      >
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-teal font-semibold mb-1.5">
            Step 1 — Requirement Context
          </p>
          <h2 className="text-xl font-bold text-ink">
            Describe what needs to move
          </h2>
          <p className="text-sm text-muted mt-1">
            Do not include confidential credentials or customer PII. High-level
            constraints are enough to generate your brief.
          </p>
        </div>

        {/* Sample scenarios */}
        <div>
          <span className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-2">
            Try an example scenario:
          </span>
          <div className="flex flex-wrap gap-2">
            {SAMPLE_PROMPTS.map((s) => (
              <button
                key={s.label}
                type="button"
                onClick={() => applySample(s)}
                className="rounded-md border border-border bg-surface px-2.5 py-1.5 text-xs font-medium text-ink hover:border-accent hover:text-accent transition-colors"
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label
            htmlFor="advisor-problem"
            className="block text-sm font-semibold text-ink mb-1.5"
          >
            Business problem & goal <span className="text-teal">*</span>
          </label>
          <textarea
            id="advisor-problem"
            name="problemStatement"
            required
            rows={5}
            maxLength={2500}
            value={problemStatement}
            onChange={(e) => setProblemStatement(e.target.value)}
            placeholder="Example: Our internal engineering team is blocked on a legacy billing portal migration and needs 2 senior engineers or a bounded pod to deliver within Q2..."
            className="w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
          />
          <p className="mt-1 text-xs text-muted text-right">
            {problemStatement.length} / 2500
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="advisor-timeline"
              className="block text-sm font-semibold text-ink mb-1.5"
            >
              Target timeline
            </label>
            <select
              id="advisor-timeline"
              value={timeline}
              onChange={(e) => setTimeline(e.target.value)}
              className="w-full rounded-lg border border-border bg-white px-3 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
            >
              {TIMELINE_OPTIONS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="advisor-budget"
              className="block text-sm font-semibold text-ink mb-1.5"
            >
              Estimated budget
            </label>
            <select
              id="advisor-budget"
              value={budgetRange}
              onChange={(e) => setBudgetRange(e.target.value)}
              className="w-full rounded-lg border border-border bg-white px-3 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
            >
              {BUDGET_RANGES.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="advisor-capability"
            className="block text-sm font-semibold text-ink mb-1.5"
          >
            Existing technical capability
          </label>
          <select
            id="advisor-capability"
            value={existingCapability}
            onChange={(e) => setExistingCapability(e.target.value)}
            className="w-full rounded-lg border border-border bg-white px-3 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
          >
            {EXISTING_CAPABILITY_OPTIONS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="advisor-industry"
            className="block text-sm font-semibold text-ink mb-1.5"
          >
            Industry or domain context <span className="text-muted font-normal">(Optional)</span>
          </label>
          <input
            id="advisor-industry"
            type="text"
            maxLength={200}
            value={industryContext}
            onChange={(e) => setIndustryContext(e.target.value)}
            placeholder="e.g., B2B SaaS, Property operations, Logistics"
            className="w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
          />
        </div>

        {/* Honeypot */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="advisor-website">Website</label>
          <input
            id="advisor-website"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        <label className="flex items-start gap-2.5 text-xs text-muted cursor-pointer">
          <input
            type="checkbox"
            checked={consentToSave}
            onChange={(e) => setConsentToSave(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-border text-accent"
          />
          <span>
            Allow saving this anonymized brief in the demonstration database so
            I can attach it to an enquiry.
          </span>
        </label>

        {errorMsg && (
          <div
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800"
          >
            {errorMsg}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white hover:bg-accent-hover disabled:opacity-60 transition-colors"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Evaluating against Eshkon models...
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Generate Structured Solution Brief
            </>
          )}
        </button>
      </form>

      {/* Right: Output Canvas */}
      <div className="lg:col-span-7">
        {!result ? (
          <div className="rounded-2xl border border-dashed border-border bg-surface/60 p-8 sm:p-12 text-left space-y-6">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-ink text-mint">
              <Compass className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-ink">
                Your tailored Solution Brief will appear here
              </h2>
              <p className="text-sm sm:text-base text-muted mt-2 leading-relaxed max-w-xl">
                Unlike generic support chatbots, Eshkon&apos;s Solution Advisor
                maps your operating constraints against our 6 verified delivery
                models using strict Zod-validated schemas and deterministic
                fallbacks.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-ink">
              {[
                "Recommended primary & alternative model",
                "Phased roadmap & indicative team shape",
                "Explicit assumptions, risks & dependencies",
                "Targeted discovery call questions",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 rounded-lg border border-border bg-white px-3.5 py-2.5 font-medium"
                >
                  <CheckCircle2
                    className="h-4 w-4 text-teal shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div
            aria-live="polite"
            className="rounded-2xl border border-border bg-white p-6 sm:p-8 shadow-sm space-y-6"
          >
            {/* Header & Mode Badge */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-teal font-semibold">
                  Actionable Project Brief
                </p>
                <h2 className="text-2xl font-bold text-ink mt-0.5">
                  Recommended: {result.recommendation.recommendedPrimaryName}
                </h2>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 font-mono text-[11px] font-medium text-ink">
                {result.generationMode === "gemini"
                  ? `Gemini AI (${result.modelName})`
                  : "Deterministic Engine"}
              </span>
            </div>

            {/* Problem understanding & model comparison */}
            <div className="space-y-4">
              <div>
                <h3 className="flex items-center gap-2 text-sm font-bold text-ink uppercase tracking-wide font-mono">
                  <FileText className="h-4 w-4 text-teal" aria-hidden="true" />
                  Understanding of the Business Problem
                </h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  {result.recommendation.problemUnderstanding}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl border-2 border-accent/40 bg-accent/[0.03] p-4">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-accent font-semibold">
                    Primary Recommendation
                  </span>
                  <p className="text-lg font-bold text-ink mt-1">
                    {result.recommendation.recommendedPrimaryName}
                  </p>
                  <Link
                    href={`/services/${result.recommendation.recommendedPrimaryService}`}
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline"
                  >
                    Read service specification →
                  </Link>
                </div>

                <div className="rounded-xl border border-border bg-surface p-4">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted font-semibold">
                    Alternative Path
                  </span>
                  <p className="text-lg font-bold text-ink mt-1">
                    {result.recommendation.alternativeServiceName}
                  </p>
                  <Link
                    href={`/services/${result.recommendation.alternativeService}`}
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-ink hover:text-accent"
                  >
                    Compare alternative →
                  </Link>
                </div>
              </div>

              <div className="rounded-xl border border-border bg-surface/50 p-4 space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider font-mono text-ink">
                  Recommendation Rationale
                </p>
                <p className="text-sm text-muted leading-relaxed">
                  {result.recommendation.recommendationRationale}
                </p>
                <p className="text-xs font-bold uppercase tracking-wider font-mono text-ink pt-2">
                  Suggested Technical Approach
                </p>
                <p className="text-sm text-muted leading-relaxed">
                  {result.recommendation.suggestedTechnicalApproach}
                </p>
              </div>
            </div>

            {/* Delivery Phases */}
            <div>
              <h3 className="flex items-center gap-2 text-sm font-bold text-ink uppercase tracking-wide font-mono mb-3">
                <Layers className="h-4 w-4 text-teal" aria-hidden="true" />
                Potential Delivery Phases
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {result.recommendation.deliveryPhases.map((p) => (
                  <div
                    key={p.phase}
                    className="rounded-lg border border-border bg-white p-3.5"
                  >
                    <p className="font-mono text-[11px] font-semibold text-teal">
                      {p.indicativeDuration}
                    </p>
                    <p className="text-sm font-bold text-ink mt-1">{p.phase}</p>
                    <p className="text-xs text-muted mt-1.5 leading-relaxed">
                      {p.objective}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Team + Assumptions + Risks */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-xl border border-border p-4">
                <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider font-mono text-ink mb-2.5">
                  <Users className="h-4 w-4 text-teal" aria-hidden="true" />
                  Indicative Team Composition
                </h3>
                <ul className="space-y-1.5 text-xs text-muted">
                  {result.recommendation.indicativeTeamComposition.map((t) => (
                    <li key={t} className="flex items-start gap-2">
                      <span className="text-teal font-bold">•</span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-border p-4">
                <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider font-mono text-ink mb-2.5">
                  <AlertTriangle
                    className="h-4 w-4 text-amber-600"
                    aria-hidden="true"
                  />
                  Assumptions & Risks
                </h3>
                <ul className="space-y-1.5 text-xs text-muted">
                  {result.recommendation.assumptions.slice(0, 2).map((a) => (
                    <li key={a} className="flex items-start gap-2">
                      <span className="text-ink font-bold">•</span>
                      <span>{a}</span>
                    </li>
                  ))}
                  {result.recommendation.risksAndDependencies
                    .slice(0, 2)
                    .map((r) => (
                      <li key={r} className="flex items-start gap-2">
                        <span className="text-amber-600 font-bold">!</span>
                        <span>{r}</span>
                      </li>
                    ))}
                </ul>
              </div>
            </div>

            {/* Discovery Questions & Next Steps */}
            <div className="rounded-xl border border-border bg-surface p-4 space-y-3">
              <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider font-mono text-ink">
                <HelpCircle className="h-4 w-4 text-teal" aria-hidden="true" />
                Questions for Your Discovery Call
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-ink">
                {result.recommendation.discoveryCallQuestions.map((q) => (
                  <li
                    key={q}
                    className="rounded-lg border border-border bg-white p-2.5 leading-relaxed"
                  >
                    {q}
                  </li>
                ))}
              </ul>
            </div>

            {/* Non-binding disclaimer */}
            <div className="flex items-start gap-2.5 rounded-lg border border-border bg-surface/70 px-3.5 py-2.5 text-xs text-muted">
              <ShieldCheck
                className="h-4 w-4 text-teal shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{result.recommendation.nonBindingNotice}</span>
            </div>

            {/* Primary conversion CTA */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
              <button
                type="button"
                onClick={handleConvertToEnquiry}
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white hover:bg-accent-hover transition-colors"
              >
                Submit This Brief as an Enquiry
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setResult(null)}
                className="text-xs font-semibold text-muted hover:text-ink"
              >
                Reset & test another scenario
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}


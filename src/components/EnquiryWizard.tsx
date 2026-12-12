"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Lock,
  Sparkles,
} from "lucide-react";
import {
  BUDGET_RANGES,
  PROJECT_OBJECTIVES,
  TIMELINE_OPTIONS,
  enquirySubmissionSchema,
  type AdvisorStructuredOutput,
  type EnquirySubmissionInput,
} from "@/lib/validation";
import { SERVICES } from "@/data/eshkon";

interface AttachedBrief {
  aiRecommendationId: string | null;
  problemStatement: string;
  timeline: string;
  budgetRange: string;
  recommendation: AdvisorStructuredOutput;
}

const SERVICE_OPTIONS = [...SERVICES.map((s) => s.name), "Not Sure"];

export function EnquiryWizard({
  initialService = "",
  fromAdvisor = false,
}: {
  initialService?: string;
  fromAdvisor?: boolean;
}) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [attachedBrief, setAttachedBrief] = useState<AttachedBrief | null>(
    null
  );
  const [serverError, setServerError] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<{
    referenceCode: string;
    serviceInterest: string;
    ndaRequested: boolean;
  } | null>(null);

  const matchedService =
    SERVICE_OPTIONS.find(
      (s) => s.toLowerCase() === initialService.toLowerCase()
    ) || "Not Sure";

  const {
    register,
    handleSubmit,
    trigger,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<EnquirySubmissionInput>({
    resolver: zodResolver(enquirySubmissionSchema),
    defaultValues: {
      name: "",
      workEmail: "",
      company: "",
      phone: "",
      projectObjective: PROJECT_OBJECTIVES[0],
      serviceInterest: matchedService,
      budgetRange: BUDGET_RANGES[2],
      timeline: TIMELINE_OPTIONS[1],
      requirements: "",
      consent: undefined as unknown as true,
      ndaRequested: true,
      website: "",
    },
    mode: "onBlur",
  });

  useEffect(() => {
    if (!fromAdvisor) return;
    try {
      const raw = sessionStorage.getItem("eshkon_advisor_brief");
      if (!raw) return;
      const brief = JSON.parse(raw) as AttachedBrief;
      setAttachedBrief(brief);
      setValue("serviceInterest", brief.recommendation.recommendedPrimaryName);
      if (BUDGET_RANGES.includes(brief.budgetRange as (typeof BUDGET_RANGES)[number])) {
        setValue("budgetRange", brief.budgetRange as (typeof BUDGET_RANGES)[number]);
      }
      if (TIMELINE_OPTIONS.includes(brief.timeline as (typeof TIMELINE_OPTIONS)[number])) {
        setValue("timeline", brief.timeline as (typeof TIMELINE_OPTIONS)[number]);
      }
      setValue("requirements", brief.problemStatement);
      if (brief.aiRecommendationId) {
        setValue("aiRecommendationId", brief.aiRecommendationId);
      }
      setValue("aiSummary", brief.recommendation.recommendationRationale);
      setValue("briefPayload", brief.recommendation);
    } catch {
      // Ignore storage parsing errors
    }
  }, [fromAdvisor, setValue]);

  const requirementsValue = watch("requirements") || "";

  async function nextStep() {
    setServerError(null);
    if (step === 1) {
      const ok = await trigger(["projectObjective", "serviceInterest"]);
      if (ok) setStep(2);
    } else if (step === 2) {
      const ok = await trigger(["budgetRange", "timeline", "requirements"]);
      if (ok) setStep(3);
    }
  }

  async function onSubmit(values: EnquirySubmissionInput) {
    setServerError(null);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok) {
        setServerError(
          data.error || "Could not submit your enquiry. Please check the fields."
        );
        return;
      }
      try {
        sessionStorage.removeItem("eshkon_advisor_brief");
      } catch {}
      setSubmittedData({
        referenceCode: data.referenceCode,
        serviceInterest: data.serviceInterest,
        ndaRequested: data.ndaRequested,
      });
    } catch {
      setServerError("Network error while submitting enquiry. Please try again.");
    }
  }

  if (submittedData) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-border bg-white p-8 shadow-sm space-y-6"
      >
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-teal/10 text-teal">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-teal font-semibold">
            Enquiry Recorded — Demonstration Environment
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-ink mt-1">
            Thank you. Reference{" "}
            <span className="font-mono text-accent">
              {submittedData.referenceCode}
            </span>
          </h2>
          <p className="text-sm text-muted mt-2 leading-relaxed">
            Your enquiry for{" "}
            <strong className="text-ink">{submittedData.serviceInterest}</strong>{" "}
            has been stored in the demonstration database. No unsolicited
            emails were transmitted to Eshkon&apos;s production inbox.
          </p>
        </div>

        <div className="rounded-xl border border-border bg-surface p-5 space-y-3">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
            What happens next in Eshkon&apos;s workflow
          </p>
          <ol className="space-y-2 text-sm text-muted list-decimal list-inside">
            <li>
              A technical delivery lead reviews your project objective and
              attached Solution Brief.
            </li>
            <li>
              {submittedData.ndaRequested
                ? "Mutual NDA documentation is prepared prior to architecture or codebase discovery."
                : "An initial high-level alignment call is scheduled."}
            </li>
            <li>
              You receive concrete discovery call options and recommended model
              next steps.
            </li>
          </ol>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Link
            href="/admin"
            className="inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy transition-colors"
          >
            Inspect Lead in Admin Demo
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/"
            className="text-sm font-semibold text-ink hover:text-accent"
          >
            Return to homepage
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-2xl border border-border bg-white p-6 sm:p-8 shadow-sm space-y-6"
    >
      {/* Progress indicator */}
      <div className="flex items-center justify-between border-b border-border pb-4">
        <div className="flex items-center gap-2">
          {[1, 2, 3].map((num) => (
            <div key={num} className="flex items-center gap-2">
              <span
                className={`inline-flex h-7 w-7 items-center justify-center rounded-full font-mono text-xs font-bold transition-colors ${
                  step === num
                    ? "bg-accent text-white"
                    : step > num
                      ? "bg-teal text-white"
                      : "bg-surface text-muted border border-border"
                }`}
              >
                {num}
              </span>
              <span
                className={`hidden sm:inline text-xs font-semibold ${
                  step === num ? "text-ink" : "text-muted"
                }`}
              >
                {num === 1
                  ? "Objective"
                  : num === 2
                    ? "Scope & Budget"
                    : "Contact & NDA"}
              </span>
              {num < 3 && (
                <span className="h-px w-4 bg-border hidden sm:inline-block" />
              )}
            </div>
          ))}
        </div>
        <span className="font-mono text-xs text-muted">Step {step} of 3</span>
      </div>

      {attachedBrief && (
        <div className="flex items-start gap-3 rounded-xl border border-accent/30 bg-accent/[0.04] p-4 text-xs">
          <Sparkles
            className="h-4 w-4 text-accent shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div>
            <p className="font-semibold text-ink">
              AI Solution Brief Attached:{" "}
              {attachedBrief.recommendation.recommendedPrimaryName}
            </p>
            <p className="text-muted mt-0.5">
              Your timeline, budget, and structured technical approach will be
              included with this enquiry.
            </p>
          </div>
        </div>
      )}

      {/* Step 1 */}
      {step === 1 && (
        <div className="space-y-5">
          <div>
            <label
              htmlFor="enq-objective"
              className="block text-sm font-semibold text-ink mb-1.5"
            >
              Primary project objective <span className="text-teal">*</span>
            </label>
            <select
              id="enq-objective"
              aria-invalid={Boolean(errors.projectObjective)}
              aria-describedby={
                errors.projectObjective ? "enq-objective-err" : undefined
              }
              {...register("projectObjective")}
              className="w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
            >
              {PROJECT_OBJECTIVES.map((obj) => (
                <option key={obj} value={obj}>
                  {obj}
                </option>
              ))}
            </select>
            {errors.projectObjective && (
              <p id="enq-objective-err" className="mt-1 text-xs text-red-600">
                {errors.projectObjective.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="enq-service"
              className="block text-sm font-semibold text-ink mb-1.5"
            >
              Preferred Eshkon engagement model{" "}
              <span className="text-teal">*</span>
            </label>
            <select
              id="enq-service"
              aria-invalid={Boolean(errors.serviceInterest)}
              aria-describedby={
                errors.serviceInterest ? "enq-service-err" : undefined
              }
              {...register("serviceInterest")}
              className="w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
            >
              {SERVICE_OPTIONS.map((svc) => (
                <option key={svc} value={svc}>
                  {svc}
                </option>
              ))}
            </select>
            {errors.serviceInterest && (
              <p id="enq-service-err" className="mt-1 text-xs text-red-600">
                {errors.serviceInterest.message}
              </p>
            )}
            <p className="mt-2 text-xs text-muted">
              Not sure which model fits best?{" "}
              <Link href="/advisor" className="font-semibold text-accent hover:underline">
                Try the AI Solution Advisor first →
              </Link>
            </p>
          </div>
        </div>
      )}

      {/* Step 2 */}
      {step === 2 && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="enq-budget"
                className="block text-sm font-semibold text-ink mb-1.5"
              >
                Estimated budget range <span className="text-teal">*</span>
              </label>
              <select
                id="enq-budget"
                {...register("budgetRange")}
                className="w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
              >
                {BUDGET_RANGES.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="enq-timeline"
                className="block text-sm font-semibold text-ink mb-1.5"
              >
                Target timeline <span className="text-teal">*</span>
              </label>
              <select
                id="enq-timeline"
                {...register("timeline")}
                className="w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
              >
                {TIMELINE_OPTIONS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="enq-requirements"
              className="block text-sm font-semibold text-ink mb-1.5"
            >
              Project requirements & delivery context{" "}
              <span className="text-teal">*</span>
            </label>
            <textarea
              id="enq-requirements"
              rows={5}
              aria-invalid={Boolean(errors.requirements)}
              aria-describedby={
                errors.requirements ? "enq-req-err" : "enq-req-help"
              }
              {...register("requirements")}
              placeholder="Summarize what you are building, where delivery is constrained, or the engineering roles you need. Avoid sharing credentials or customer PII."
              className="w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
            />
            <div className="mt-1 flex items-center justify-between text-xs">
              {errors.requirements ? (
                <p id="enq-req-err" className="text-red-600">
                  {errors.requirements.message}
                </p>
              ) : (
                <p id="enq-req-help" className="text-muted">
                  Minimum 20 characters. High-level context is sufficient.
                </p>
              )}
              <span className="text-muted">{requirementsValue.length}/3000</span>
            </div>
          </div>

          <label className="flex items-start gap-2.5 rounded-lg border border-border bg-surface p-3.5 text-xs text-ink cursor-pointer">
            <input
              type="checkbox"
              {...register("ndaRequested")}
              className="mt-0.5 h-4 w-4 rounded border-border text-accent"
            />
            <span>
              <strong>Request mutual NDA before detailed discovery</strong> —
              Recommended before sharing proprietary code, customer data, or
              internal architecture.
            </span>
          </label>
        </div>
      )}

      {/* Step 3 */}
      {step === 3 && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="enq-name"
                className="block text-sm font-semibold text-ink mb-1.5"
              >
                Full name <span className="text-teal">*</span>
              </label>
              <input
                id="enq-name"
                autoComplete="name"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "enq-name-err" : undefined}
                {...register("name")}
                className="w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
              />
              {errors.name && (
                <p id="enq-name-err" className="mt-1 text-xs text-red-600">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="enq-email"
                className="block text-sm font-semibold text-ink mb-1.5"
              >
                Work email <span className="text-teal">*</span>
              </label>
              <input
                id="enq-email"
                type="email"
                autoComplete="email"
                aria-invalid={Boolean(errors.workEmail)}
                aria-describedby={errors.workEmail ? "enq-email-err" : undefined}
                {...register("workEmail")}
                className="w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
              />
              {errors.workEmail && (
                <p id="enq-email-err" className="mt-1 text-xs text-red-600">
                  {errors.workEmail.message}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="enq-company"
                className="block text-sm font-semibold text-ink mb-1.5"
              >
                Company <span className="text-teal">*</span>
              </label>
              <input
                id="enq-company"
                autoComplete="organization"
                aria-invalid={Boolean(errors.company)}
                aria-describedby={errors.company ? "enq-company-err" : undefined}
                {...register("company")}
                className="w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
              />
              {errors.company && (
                <p id="enq-company-err" className="mt-1 text-xs text-red-600">
                  {errors.company.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="enq-phone"
                className="block text-sm font-semibold text-ink mb-1.5"
              >
                Phone number{" "}
                <span className="font-normal text-muted">(Optional)</span>
              </label>
              <input
                id="enq-phone"
                type="tel"
                autoComplete="tel"
                {...register("phone")}
                className="w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
              />
            </div>
          </div>

          {/* Honeypot */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="enq-website">Website</label>
            <input
              id="enq-website"
              tabIndex={-1}
              autoComplete="off"
              {...register("website")}
            />
          </div>

          <div className="pt-1">
            <label className="flex items-start gap-2.5 text-xs text-muted cursor-pointer">
              <input
                type="checkbox"
                aria-invalid={Boolean(errors.consent)}
                aria-describedby={errors.consent ? "enq-consent-err" : undefined}
                {...register("consent")}
                className="mt-0.5 h-4 w-4 rounded border-border text-accent"
              />
              <span>
                I consent to storing this demonstration enquiry in accordance
                with the{" "}
                <Link
                  href="/privacy"
                  className="font-semibold text-ink underline hover:text-accent"
                >
                  Privacy Policy
                </Link>
                .
              </span>
            </label>
            {errors.consent && (
              <p id="enq-consent-err" className="mt-1 text-xs text-red-600">
                {errors.consent.message}
              </p>
            )}
          </div>
        </div>
      )}

      {serverError && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800"
        >
          {serverError}
        </div>
      )}

      {/* Navigation controls */}
      <div className="flex items-center justify-between border-t border-border pt-4">
        {step > 1 ? (
          <button
            type="button"
            onClick={() => setStep((s) => (s === 3 ? 2 : 1))}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-white px-4 py-2.5 text-sm font-semibold text-ink hover:bg-surface"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back
          </button>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-xs text-muted">
            <Lock className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
            NDA-first discovery
          </span>
        )}

        {step < 3 ? (
          <button
            type="button"
            onClick={nextStep}
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover transition-colors"
          >
            Continue
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover disabled:opacity-60 transition-colors"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Submitting...
              </>
            ) : (
              <>
                Submit Project Enquiry
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        )}
      </div>
    </form>
  );
}


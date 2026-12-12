import type { Metadata } from "next";
import { ShieldCheck, Sparkles } from "lucide-react";
import { SolutionAdvisorClient } from "@/components/SolutionAdvisorClient";

export const metadata: Metadata = {
  title: "AI Solution Advisor",
  description:
    "Describe your engineering challenge, timeline, budget, and existing team capacity to receive a structured, non-binding Eshkon Project Brief.",
};

export default function AdvisorPage() {
  return (
    <>
      <section className="bg-ink text-white bg-engineering-grid py-14 sm:py-16 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-mint/30 bg-mint/10 px-3 py-1 font-mono text-xs text-mint">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Grounded Architecture & Engagement Advisor
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold max-w-3xl leading-tight">
            Turn your business problem into an{" "}
            <span className="text-mint">actionable Project Brief.</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Built with server-side Gemini integration, strict Zod schema
            validation, prompt-injection safeguards, and a deterministic
            rule-based fallback—grounded strictly in Eshkon&apos;s six verified
            delivery models.
          </p>
          <p className="inline-flex items-center gap-2 text-xs text-slate-300">
            <ShieldCheck className="h-4 w-4 text-mint" aria-hidden="true" />
            Non-binding guidance · No personal data stored without explicit
            consent.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-surface/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SolutionAdvisorClient />
        </div>
      </section>
    </>
  );
}


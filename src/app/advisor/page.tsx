import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { SolutionAdvisorClient } from "@/components/SolutionAdvisorClient";

export const metadata: Metadata = {
  title: "AI Solution Advisor",
  description:
    "Describe your engineering challenge, timeline, budget, and existing team capacity to receive a structured, non-binding Eshkon Project Brief.",
};

export default function AdvisorPage() {
  return (
    <>
      <section className="bg-ink text-white bg-engineering-grid py-10 sm:py-12 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="font-mono text-xs uppercase tracking-widest text-mint font-semibold">
            AI Solution Advisor
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold max-w-3xl leading-tight">
            Turn your business problem into an{" "}
            <span className="text-mint">actionable Project Brief.</span>
          </h1>
          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl">
              Evaluates your constraints against Eshkon&apos;s six verified
              delivery models with phases, risks, and discovery questions.
            </p>
            <p className="inline-flex items-center gap-2 font-mono text-xs text-slate-300">
              <ShieldCheck className="h-4 w-4 text-mint" aria-hidden="true" />
              Non-binding · Consent required to save
            </p>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-12 bg-surface/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SolutionAdvisorClient />
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { SERVICES } from "@/data/eshkon";
import { ServiceComparisonMatrix } from "@/components/ServiceComparisonMatrix";

export const metadata: Metadata = {
  title: "Software Engineering Services & Delivery Models",
  description:
    "Compare Eshkon's six verified delivery models: IT Staff Augmentation, Dedicated Development Teams, Delivery Pods, Web & Application Development, Product Engineering, and AI Enablement.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-ink text-white bg-engineering-grid py-16 sm:py-20 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <p className="font-mono text-xs uppercase tracking-widest text-mint font-semibold">
            Engineering Services
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold max-w-4xl leading-tight">
            Delivery models shaped around{" "}
            <span className="text-mint">what your business needs next.</span>
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
            Every engagement comes down to one practical boundary: who directs
            the work, how defined the scope is, and what evidence is needed
            before expanding investment.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href="/advisor"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white hover:bg-accent-hover transition-colors"
            >
              <Sparkles className="h-4 w-4 text-mint" aria-hidden="true" />
              Match My Project with AI Advisor
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              Talk through your priority
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-surface border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-ink">
              Explore all six models
            </h2>
            <p className="text-sm sm:text-base text-muted mt-1">
              Filter by business intent or inspect individual service pages for
              deliverables and FAQs.
            </p>
          </div>
          <ServiceComparisonMatrix />
        </div>
      </section>

      {/* Side-by-side comparison table */}
      <section className="py-16 bg-white border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-teal font-semibold mb-2">
              Boundary Comparison
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-ink">
              How the six models differ in practice
            </h2>
          </div>

          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full text-left text-sm border-collapse">
              <thead className="bg-surface border-b border-border font-mono text-xs uppercase text-muted">
                <tr>
                  <th className="p-4 font-semibold">Service Model</th>
                  <th className="p-4 font-semibold">Primary Intent</th>
                  <th className="p-4 font-semibold">Who Directs Delivery</th>
                  <th className="p-4 font-semibold">Typical Shape</th>
                  <th className="p-4 font-semibold">Cadence</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border bg-white">
                {SERVICES.map((svc) => (
                  <tr key={svc.slug} className="hover:bg-surface/40">
                    <td className="p-4 font-semibold text-ink">
                      <Link
                        href={`/services/${svc.slug}`}
                        className="hover:text-accent underline-offset-2 hover:underline"
                      >
                        {svc.name}
                      </Link>
                    </td>
                    <td className="p-4 text-muted">{svc.categoryLabel}</td>
                    <td className="p-4 text-ink font-medium">
                      {svc.ownershipBadge}
                    </td>
                    <td className="p-4 text-muted">{svc.idealTeamShape}</td>
                    <td className="p-4 font-mono text-xs text-teal">
                      {svc.typicalCadence}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}


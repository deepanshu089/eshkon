import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TECHNOLOGY_PILLARS } from "@/data/eshkon";

export const metadata: Metadata = {
  title: "Technology Capabilities",
  description:
    "Technology choices shaped by the product, team, and operating context across web, mobile, APIs, cloud, DevOps, and applied AI.",
};

export default function TechnologiesPage() {
  return (
    <>
      <section className="bg-ink text-white bg-engineering-grid py-16 sm:py-20 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5">
          <p className="font-mono text-xs uppercase tracking-widest text-mint font-semibold">
            Technology Capabilities
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold max-w-4xl">
            Technology choices shaped by the{" "}
            <span className="text-mint">product, team, and context.</span>
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
            Eshkon selects technologies for maintainability, integration,
            security, and delivery reliability—not novelty or vendor hype.
          </p>
        </div>
      </section>

      <section className="py-16 bg-surface border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {TECHNOLOGY_PILLARS.map((pillar) => (
            <article
              key={pillar.id}
              className="rounded-2xl border border-border bg-white p-7 space-y-4"
            >
              <span className="font-mono text-xs uppercase tracking-wider text-teal font-semibold">
                {pillar.label} — {pillar.subtitle}
              </span>
              <h2 className="text-2xl font-bold text-ink">{pillar.title}</h2>
              <p className="text-sm text-muted leading-relaxed">
                {pillar.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {pillar.capabilities.map((cap) => (
                  <span
                    key={cap}
                    className="rounded-md bg-surface px-2.5 py-1 text-xs font-medium text-ink"
                  >
                    {cap}
                  </span>
                ))}
              </div>
              <div className="border-t border-border pt-4">
                <p className="font-mono text-[11px] uppercase text-muted mb-2">
                  Representative technologies
                </p>
                <div className="flex flex-wrap gap-2">
                  {pillar.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border bg-white px-2.5 py-1 font-mono text-xs font-semibold text-ink"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold text-ink">
              Engineering judgment before stack preference
            </h2>
            <p className="text-sm text-muted mt-1">
              Fit · Integrate · Secure · Maintain · Evolve
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white hover:bg-accent-hover"
          >
            Discuss your technical context
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}


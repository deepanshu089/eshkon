import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { INDUSTRIES } from "@/data/eshkon";

export const metadata: Metadata = {
  title: "Industries We Build For",
  description:
    "Eshkon builds products, platforms, and engineering capability around SaaS, property, professional services, and logistics operations.",
};

export default function IndustriesPage() {
  return (
    <>
      <section className="bg-ink text-white bg-engineering-grid py-16 sm:py-20 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5">
          <p className="font-mono text-xs uppercase tracking-widest text-mint font-semibold">
            Industries
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold max-w-3xl">
            Every industry runs differently.{" "}
            <span className="text-mint">We build technology to match.</span>
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
            Industry context changes the users, approvals, compliance rules, and
            operating constraints technology must serve.
          </p>
        </div>
      </section>

      <section className="py-16 bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {INDUSTRIES.map((ind) => (
            <article
              key={ind.id}
              className="rounded-2xl border border-border bg-white p-7 space-y-4"
            >
              <p className="font-mono text-xs uppercase tracking-wider text-teal font-semibold">
                {ind.eyebrow}
              </p>
              <h2 className="text-2xl font-bold text-ink">{ind.title}</h2>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="font-semibold text-ink block">
                    Operating reality:
                  </span>
                  <span className="text-muted">{ind.reality}</span>
                </div>
                <div>
                  <span className="font-semibold text-ink block">
                    What technology needs to solve:
                  </span>
                  <span className="text-muted">{ind.need}</span>
                </div>
                <div>
                  <span className="font-semibold text-ink block">
                    Eshkon focus:
                  </span>
                  <span className="text-muted">{ind.focus}</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 pt-2 border-t border-border">
                {ind.recommendedServices.map((s) => (
                  <span
                    key={s}
                    className="rounded-md bg-surface border border-border px-2.5 py-1 font-mono text-xs text-ink"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12 text-center">
          <Link
            href="/advisor"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white hover:bg-accent-hover"
          >
            Map Your Industry Constraints in AI Advisor
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}


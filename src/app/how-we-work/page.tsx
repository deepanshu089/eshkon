import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { DELIVERY_METHODOLOGY } from "@/data/eshkon";

export const metadata: Metadata = {
  title: "How We Work",
  description:
    "Understand Eshkon's 4-stage engineering delivery partnership: Discover, Assemble, Integrate, and Scale.",
};

export default function HowWeWorkPage() {
  return (
    <>
      <section className="bg-ink text-white bg-engineering-grid py-16 sm:py-20 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5">
          <p className="font-mono text-xs uppercase tracking-widest text-mint font-semibold">
            How We Work
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold max-w-3xl">
            Engineering delivery support that fits{" "}
            <span className="text-mint">the work already in motion.</span>
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
            We start with your delivery context, align on ownership boundaries,
            and embed directly into a transparent working rhythm.
          </p>
        </div>
      </section>

      <section className="py-16 bg-surface border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {DELIVERY_METHODOLOGY.map((stage) => (
            <div
              key={stage.step}
              className="rounded-2xl border border-border bg-white p-7 space-y-4"
            >
              <span className="font-mono text-xs font-bold text-accent">
                STAGE {stage.step}
              </span>
              <h2 className="text-2xl font-bold text-ink">{stage.title}</h2>
              <p className="text-sm text-muted leading-relaxed">
                {stage.description}
              </p>
              <div className="border-t border-border pt-4 space-y-2">
                <p className="font-mono text-[11px] uppercase text-muted">
                  Working outputs
                </p>
                <div className="flex flex-wrap gap-3">
                  {stage.outputs.map((out) => (
                    <span
                      key={out}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink"
                    >
                      <CheckCircle2
                        className="h-3.5 w-3.5 text-teal"
                        aria-hidden="true"
                      />
                      {out}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white hover:bg-accent-hover"
          >
            Start a Project Conversation
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}


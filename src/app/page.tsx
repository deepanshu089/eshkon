import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Globe2,
  Lock,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  COMPANY_INFO,
  DELIVERY_METHODOLOGY,
  EXECUTIVE_FAQS,
  SERVICES,
  TECHNOLOGY_PILLARS,
} from "@/data/eshkon";
import { ServiceComparisonMatrix } from "@/components/ServiceComparisonMatrix";
import { FaqAccordion } from "@/components/FaqAccordion";
import { MotionSection } from "@/components/MotionSection";

export default function HomePage() {
  return (
    <>
      {/* 1. Outcome-Oriented Hero — Clean editorial split + architectural delivery diagram */}
      <section className="relative overflow-hidden bg-ink text-white bg-engineering-grid border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-6">
              <p className="font-mono text-xs uppercase tracking-widest text-mint font-semibold">
                Engineering Teams & Technology Delivery Partner
              </p>

              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.02] text-white">
                Build.{" "}
                <span className="text-mint">Scale.</span>{" "}
                Deliver.
              </h1>

              <p className="text-lg sm:text-xl text-slate-200 max-w-2xl leading-relaxed">
                {COMPANY_INFO.heroSummary}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/advisor"
                  className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-accent-hover transition-colors"
                >
                  <Sparkles className="h-4 w-4 text-mint" aria-hidden="true" />
                  Launch AI Solution Advisor
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-6 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  Start a Project Enquiry
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/15 pt-6 text-xs text-slate-300">
                <div className="flex items-start gap-2.5">
                  <Lock className="h-4 w-4 text-mint shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white">NDA first. Details second.</p>
                    <p className="text-slate-400">Confidentiality before discovery</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Globe2 className="h-4 w-4 text-mint shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white">5 Global Regions</p>
                    <p className="text-slate-400">US · UK · Europe · UAE · India</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="h-4 w-4 text-mint shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white">Explicit Ownership</p>
                    <p className="text-slate-400">Direct access to engineers</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Architectural Ownership Boundary Blueprint (non-redundant visual anchor) */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-navy/90 p-6 sm:p-7 space-y-5">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-mint font-semibold">
                    Delivery Operating Matrix
                  </span>
                  <span className="font-mono text-[11px] text-slate-300">
                    Ownership Clarity
                  </span>
                </div>

                {/* Precision SVG Ownership Spectrum */}
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex justify-between font-mono text-[11px]">
                      <span className="text-white font-semibold">Client-Directed Capacity</span>
                      <span className="text-mint">Staff Aug · Dedicated Teams</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10 overflow-hidden flex">
                      <div className="w-3/4 bg-mint" />
                      <div className="w-1/4 bg-accent" />
                    </div>
                    <p className="text-[11px] text-slate-300">
                      Your leaders own backlog &amp; sprints; Eshkon sustains vetted engineering fit.
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between font-mono text-[11px]">
                      <span className="text-white font-semibold">Bounded Outcome Delivery</span>
                      <span className="text-mint">Delivery Pods · Web &amp; App</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10 overflow-hidden flex">
                      <div className="w-1/3 bg-mint" />
                      <div className="w-2/3 bg-accent" />
                    </div>
                    <p className="text-[11px] text-slate-300">
                      Your org owns product acceptance; Eshkon carries execution, QA &amp; release.
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between font-mono text-[11px]">
                      <span className="text-white font-semibold">Evidence Before Investment</span>
                      <span className="text-mint">Product Eng · AI Pilots</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10 overflow-hidden flex">
                      <div className="w-1/2 bg-mint" />
                      <div className="w-1/2 bg-accent" />
                    </div>
                    <p className="text-[11px] text-slate-300">
                      Jointly validate feasibility &amp; working increments before scaling spend.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 border-t border-white/10 pt-3 font-mono text-[11px] text-slate-300">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-mint" /> Client Control
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-accent" /> Eshkon Execution
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Service Discovery Matrix */}
      <section className="py-16 sm:py-20 bg-surface border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionSection>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-10">
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-widest text-teal font-semibold mb-2">
                  Engineering Services
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-ink">
                  What needs to move?
                </h2>
                <p className="text-base text-muted mt-3 leading-relaxed">
                  Filter by business objective to compare Eshkon&apos;s six
                  verified delivery models.
                </p>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline shrink-0"
              >
                Full comparison table
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <ServiceComparisonMatrix />
          </MotionSection>
        </div>
      </section>

      {/* 3. Why Eshkon — Editorial Hairline List (breaks repetitive card-grid monotony) */}
      <section className="py-16 sm:py-20 bg-white border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionSection>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
              <div className="lg:col-span-5 space-y-5">
                <p className="font-mono text-xs uppercase tracking-widest text-teal font-semibold">
                  Why Eshkon
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-ink">
                  Engineering capacity. Accountability built in.
                </h2>
                <p className="text-base text-muted leading-relaxed">
                  Carefully matched capability, clear ownership boundaries, and
                  retained product context—built around the work itself, not
                  simply filling seats.
                </p>
                <div className="border-l-2 border-teal pl-4 py-1">
                  <p className="font-mono text-xs font-bold uppercase tracking-wider text-teal mb-1">
                    Confidentiality Standard
                  </p>
                  <p className="text-sm text-ink leading-relaxed">
                    {COMPANY_INFO.confidentialityStandard}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 divide-y divide-border border-y border-border">
                {[
                  {
                    num: "01",
                    title: "Fit before placement",
                    body: "We examine your codebase context, seniority needs, and collaboration rhythm before proposing engineers or team shapes.",
                  },
                  {
                    num: "02",
                    title: "Clarity throughout delivery",
                    body: "Every model defines what your leaders retain and what Eshkon owns—preventing silent scope drift or split accountability.",
                  },
                  {
                    num: "03",
                    title: "Flexible without losing continuity",
                    body: "Scale capacity up or refine role mix as priorities evolve while retaining domain memory inside the engagement.",
                  },
                  {
                    num: "04",
                    title: "Direct to the builders",
                    body: "Work directly with the engineers and delivery leads executing the work—never buffered behind layers of account managers.",
                  },
                ].map((item) => (
                  <div
                    key={item.num}
                    className="py-5 sm:py-6 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6"
                  >
                    <span className="font-mono text-xs font-bold text-teal shrink-0 w-10">
                      {item.num}
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-ink">
                        {item.title}
                      </h3>
                      <p className="text-sm text-muted leading-relaxed mt-1">
                        {item.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </MotionSection>
        </div>
      </section>

      {/* 4. Delivery Methodology — Connected Horizontal Step Rail */}
      <section className="py-16 sm:py-20 bg-surface border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionSection>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-12">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-teal font-semibold mb-2">
                  How We Work
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-ink">
                  From priority to sustainable progress.
                </h2>
              </div>
              <Link
                href="/how-we-work"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
              >
                Explore delivery pathway
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {DELIVERY_METHODOLOGY.map((stage) => (
                <div key={stage.step} className="relative pt-6 border-t-2 border-ink/15">
                  <span className="absolute -top-3 left-0 inline-flex items-center rounded bg-ink px-2 py-0.5 font-mono text-[11px] font-bold text-mint">
                    {stage.step}
                  </span>
                  <h3 className="text-lg font-bold text-ink mb-2">
                    {stage.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed mb-4">
                    {stage.description}
                  </p>
                  <p className="font-mono text-[11px] text-teal font-medium">
                    {stage.outputs.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </MotionSection>
        </div>
      </section>

      {/* 5. Technology Capabilities — Architectural Ledger Grid */}
      <section className="py-16 sm:py-20 bg-white border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionSection>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-10">
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-widest text-teal font-semibold mb-2">
                  Technology Capabilities
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-ink">
                  Modern stacks chosen for maintainability.
                </h2>
              </div>
              <Link
                href="/technologies"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
              >
                Explore full stack
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-border">
              {TECHNOLOGY_PILLARS.map((pillar) => (
                <div
                  key={pillar.id}
                  className="border-r border-b border-border p-6 space-y-3"
                >
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-teal">
                    {pillar.label}
                  </span>
                  <h3 className="text-lg font-bold text-ink">{pillar.title}</h3>
                  <p className="text-xs text-muted">{pillar.subtitle}</p>
                  <p className="pt-2 font-mono text-xs text-ink leading-relaxed">
                    {pillar.stack.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </MotionSection>
        </div>
      </section>

      {/* 6. AI Solution Advisor Entry Point */}
      <section className="py-16 sm:py-20 bg-ink text-white bg-engineering-grid border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-4">
              <p className="font-mono text-xs uppercase tracking-widest text-mint font-semibold">
                Intelligent Client Scoping
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                Not sure which delivery model fits your constraints?
              </h2>
              <p className="text-base text-slate-300 leading-relaxed">
                Describe your bottleneck, budget envelope, timeline, and current
                engineering capacity. Eshkon&apos;s AI Solution Advisor returns
                a structured, non-binding Project Brief—grounded strictly in our
                six verified engagement models.
              </p>
              <div className="pt-2">
                <Link
                  href="/advisor"
                  className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3.5 text-sm font-semibold text-white hover:bg-accent-hover transition-colors"
                >
                  <Sparkles className="h-4 w-4 text-mint" aria-hidden="true" />
                  Build My Solution Brief
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-white/15 bg-navy/90 p-6 font-mono text-xs text-slate-200 space-y-3">
                <div className="flex items-center justify-between border-b border-white/10 pb-2 text-mint">
                  <span>solution-brief.json</span>
                  <span>Zod-Validated · Fallback-Ready</span>
                </div>
                <p>
                  <span className="text-slate-400">recommendedPrimary:</span>{" "}
                  <span className="text-white font-semibold">
                    &quot;{SERVICES[2].name}&quot;
                  </span>
                </p>
                <p>
                  <span className="text-slate-400">ownershipSplit:</span>{" "}
                  &quot;{SERVICES[2].ownershipBadge}&quot;
                </p>
                <p>
                  <span className="text-slate-400">deliveryPhases:</span>{" "}
                  [&quot;Discovery &amp; Framing&quot;, &quot;Incremental Build &amp; QA&quot;, &quot;Release &amp; Handover&quot;]
                </p>
                <p>
                  <span className="text-slate-400">discoveryQuestions:</span>{" "}
                  [&quot;Which workflow bottleneck hurts most?&quot;, &quot;Who holds acceptance authority?&quot;]
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Executive FAQ + Streamlined Final Conversion */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-widest text-teal font-semibold mb-2">
              Common Questions
            </p>
            <h2 className="text-3xl font-bold text-ink mb-8">
              Clarity before the first discovery call.
            </h2>
            <FaqAccordion items={EXECUTIVE_FAQS} />
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-border bg-surface p-8 space-y-5">
              <p className="font-mono text-xs uppercase tracking-widest text-teal font-semibold">
                Start a Conversation
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-ink">
                Ready to strengthen your technology delivery?
              </h2>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                Share what you are building or where delivery is constrained. No
                finished specification required.
              </p>
              <div className="pt-2 space-y-3">
                <Link
                  href="/contact"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3.5 text-sm font-semibold text-white hover:bg-accent-hover transition-colors"
                >
                  Start a Project Enquiry
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <p className="text-center text-xs text-muted">
                  Or email{" "}
                  <a
                    href={`mailto:${COMPANY_INFO.emails.sales}`}
                    className="font-semibold text-ink hover:text-accent underline"
                  >
                    {COMPANY_INFO.emails.sales}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Globe2,
  Layers,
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
      {/* 1. Outcome-Oriented Hero (100% immediate SSR render — fixes AUD-01) */}
      <section className="relative overflow-hidden bg-ink text-white bg-engineering-grid border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-xs text-mint">
                <span className="h-2 w-2 rounded-full bg-mint" aria-hidden="true" />
                Engineering Teams & Technology Delivery Partner
              </div>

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
                  className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-sm hover:bg-accent-hover transition-colors"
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

              {/* Verified Credibility Strip (AUD-11) */}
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

            {/* Interactive Decision Card on Right */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-navy/85 p-6 sm:p-7 shadow-2xl space-y-5">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-mint font-semibold">
                    Quick Model Selector
                  </span>
                  <span className="font-mono text-[11px] text-slate-300">
                    3 Intent Paths
                  </span>
                </div>

                <div className="space-y-3">
                  <Link
                    href="/services/it-staff-augmentation"
                    className="block rounded-xl border border-white/10 bg-white/5 p-4 hover:border-mint/60 transition-colors"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-wider text-mint">
                      01 · Strengthen an existing team
                    </p>
                    <p className="text-sm font-bold text-white mt-1">
                      IT Staff Augmentation & Dedicated Teams
                    </p>
                    <p className="text-xs text-slate-300 mt-1">
                      Your engineering leaders own the roadmap; Eshkon matches
                      vetted specialists or cohesive squads.
                    </p>
                  </Link>

                  <Link
                    href="/services/delivery-pods"
                    className="block rounded-xl border border-white/10 bg-white/5 p-4 hover:border-mint/60 transition-colors"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-wider text-mint">
                      02 · Deliver a defined initiative
                    </p>
                    <p className="text-sm font-bold text-white mt-1">
                      Delivery Pods & Web / App Development
                    </p>
                    <p className="text-xs text-slate-300 mt-1">
                      Eshkon carries execution accountability, QA, and release
                      readiness inside a clear boundary.
                    </p>
                  </Link>

                  <Link
                    href="/services/ai-technology-enablement"
                    className="block rounded-xl border border-white/10 bg-white/5 p-4 hover:border-mint/60 transition-colors"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-wider text-mint">
                      03 · Test what to build next
                    </p>
                    <p className="text-sm font-bold text-white mt-1">
                      Product Engineering & AI Enablement
                    </p>
                    <p className="text-xs text-slate-300 mt-1">
                      Prove practical product value or run a controlled AI pilot
                      before committing broader spend.
                    </p>
                  </Link>
                </div>

                <Link
                  href="/advisor"
                  className="flex items-center justify-between rounded-lg bg-white px-4 py-3 text-xs sm:text-sm font-bold text-ink hover:bg-mint transition-colors"
                >
                  <span>Unsure which fits? Get a structured AI brief</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Service Discovery Matrix (fixes AUD-03 & AUD-13) */}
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
                  Start with the business outcome, how much certainty exists,
                  and who should direct day-to-day delivery. Filter by intent to
                  compare Eshkon&apos;s six verified models.
                </p>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline shrink-0"
              >
                Full services comparison
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <ServiceComparisonMatrix />
          </MotionSection>
        </div>
      </section>

      {/* 3. Business Outcomes & Verified Credibility */}
      <section className="py-16 sm:py-20 bg-white border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionSection>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
              <div className="lg:col-span-5 space-y-4">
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
                <div className="rounded-xl border border-border bg-surface p-5">
                  <p className="font-mono text-xs font-bold uppercase tracking-wider text-teal mb-1.5">
                    Confidentiality Standard
                  </p>
                  <p className="text-sm text-ink leading-relaxed">
                    {COMPANY_INFO.confidentialityStandard}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {[
                  {
                    tag: "01 · FIT",
                    title: "Fit before placement",
                    body: "We examine your codebase context, seniority needs, and collaboration rhythm before proposing engineers or team shapes.",
                  },
                  {
                    tag: "02 · CLARITY",
                    title: "Clarity throughout delivery",
                    body: "Every model defines what your leaders retain and what Eshkon owns—preventing silent scope drift or split accountability.",
                  },
                  {
                    tag: "03 · CONTINUITY",
                    title: "Flexible without losing context",
                    body: "Scale capacity up or refine role mix as priorities evolve while retaining domain memory inside the engagement.",
                  },
                  {
                    tag: "04 · ACCESS",
                    title: "Direct to the builders",
                    body: "Work directly with the engineers and delivery leads executing the work—never buffered behind layers of account managers.",
                  },
                ].map((item) => (
                  <div
                    key={item.tag}
                    className="rounded-xl border border-border bg-white p-6"
                  >
                    <p className="font-mono text-xs font-semibold text-teal mb-2">
                      {item.tag}
                    </p>
                    <h3 className="text-lg font-bold text-ink mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </MotionSection>
        </div>
      </section>

      {/* 4. Delivery Methodology */}
      <section className="py-16 sm:py-20 bg-surface border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionSection>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-10">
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

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {DELIVERY_METHODOLOGY.map((stage) => (
                <div
                  key={stage.step}
                  className="rounded-xl border border-border bg-white p-6 flex flex-col justify-between"
                >
                  <div>
                    <span className="font-mono text-xs font-bold text-accent">
                      STEP {stage.step}
                    </span>
                    <h3 className="text-lg font-bold text-ink mt-2 mb-2">
                      {stage.title}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed mb-4">
                      {stage.description}
                    </p>
                  </div>
                  <div className="border-t border-border pt-3 space-y-1">
                    {stage.outputs.map((out) => (
                      <p
                        key={out}
                        className="flex items-center gap-1.5 text-xs font-medium text-ink"
                      >
                        <CheckCircle2
                          className="h-3.5 w-3.5 text-teal shrink-0"
                          aria-hidden="true"
                        />
                        {out}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </MotionSection>
        </div>
      </section>

      {/* 5. Technology Capabilities */}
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
                <p className="text-base text-muted mt-2">
                  We select tools around your users, existing architecture, and
                  long-term team ownership—never novelty alone.
                </p>
              </div>
              <Link
                href="/technologies"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
              >
                Explore full technology system
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
              {TECHNOLOGY_PILLARS.map((pillar) => (
                <div
                  key={pillar.id}
                  className="rounded-xl border border-border bg-surface/60 p-6 space-y-4"
                >
                  <div>
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-teal">
                      {pillar.label}
                    </span>
                    <h3 className="text-lg font-bold text-ink mt-1">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-muted mt-1">{pillar.subtitle}</p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {pillar.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-ink"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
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
              <div className="inline-flex items-center gap-2 rounded-full border border-mint/30 bg-mint/10 px-3 py-1 font-mono text-xs text-mint">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                Intelligent Client Scoping
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                Not sure which delivery model fits your constraints?
              </h2>
              <p className="text-base text-slate-300 leading-relaxed">
                Describe your bottleneck, budget envelope, timeline, and current
                engineering capacity. Eshkon&apos;s AI Solution Advisor returns
                a structured, non-binding Project Brief—grounded strictly in our
                six verified engagement models—with phases, risks, and discovery
                questions.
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

      {/* 7. Executive FAQ */}
      <section className="py-16 sm:py-20 bg-white border-b border-border">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="font-mono text-xs uppercase tracking-widest text-teal font-semibold mb-2">
              Common Questions
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-ink">
              Clarity before the first discovery call.
            </h2>
          </div>
          <FaqAccordion items={EXECUTIVE_FAQS} />
        </div>
      </section>

      {/* 8. Final Conversion Section */}
      <section className="py-16 sm:py-20 bg-surface">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <p className="font-mono text-xs uppercase tracking-widest text-teal font-semibold">
            Start a Conversation
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold text-ink">
            Ready to strengthen your technology delivery?
          </h2>
          <p className="text-base sm:text-lg text-muted max-w-2xl mx-auto">
            Tell us what you are building, where delivery is constrained, or
            which capabilities you need. No finished specification required.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-accent-hover transition-colors"
            >
              Start a Project Enquiry
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/advisor"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-white px-6 py-3.5 text-sm sm:text-base font-semibold text-ink hover:border-ink/40 transition-colors"
            >
              <Layers className="h-4 w-4 text-teal" aria-hidden="true" />
              Try AI Solution Advisor
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}


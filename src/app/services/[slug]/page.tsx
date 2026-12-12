import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { SERVICES, getServiceBySlug } from "@/data/eshkon";
import { FaqAccordion } from "@/components/FaqAccordion";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: service.name,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const related = service.relatedSlugs
    .map((s) => getServiceBySlug(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <>
      {/* Hero */}
      <section className="bg-ink text-white bg-engineering-grid py-16 sm:py-20 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-mint hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All engineering services
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-mint/30 bg-mint/10 px-3 py-1 font-mono text-xs text-mint">
              {service.categoryLabel}
            </span>
            <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs text-slate-200">
              {service.ownershipBadge}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-bold max-w-4xl leading-tight">
            {service.name}
          </h1>
          <p className="text-lg sm:text-xl text-slate-200 max-w-3xl leading-relaxed">
            {service.tagline} {service.summary}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href={`/contact?service=${encodeURIComponent(service.name)}`}
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3.5 text-sm font-semibold text-white hover:bg-accent-hover transition-colors"
            >
              Discuss {service.shortName}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/advisor"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              <Sparkles className="h-4 w-4 text-mint" aria-hidden="true" />
              Test Fit in AI Advisor
            </Link>
          </div>
        </div>
      </section>

      {/* Ownership Split + Problems + Deliverables */}
      <section className="py-16 bg-white border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Ownership test */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-border bg-surface p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-teal font-semibold mb-2">
                Your Organization Retains
              </p>
              <p className="text-base font-medium text-ink leading-relaxed">
                {service.clientRetains}
              </p>
            </div>
            <div className="rounded-xl border border-ink/20 bg-ink text-white p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-mint font-semibold mb-2">
                Eshkon Owns
              </p>
              <p className="text-base font-medium text-slate-100 leading-relaxed">
                {service.eshkonOwns}
              </p>
            </div>
          </div>

          {/* Problems & Target Customers */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-xl border border-border p-6 sm:p-8">
              <h2 className="text-xl font-bold text-ink mb-4">
                Problems Addressed
              </h2>
              <ul className="space-y-3 text-sm text-muted">
                {service.problemsAddressed.map((p) => (
                  <li key={p} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="h-4 w-4 text-teal shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-border p-6 sm:p-8">
              <h2 className="text-xl font-bold text-ink mb-4">
                Ideal Customers & Deliverables
              </h2>
              <div className="space-y-4">
                <div>
                  <p className="font-mono text-[11px] uppercase text-muted font-semibold mb-2">
                    Best suited for
                  </p>
                  <ul className="space-y-1.5 text-sm text-ink">
                    {service.targetCustomers.map((c) => (
                      <li key={c}>• {c}</li>
                    ))}
                  </ul>
                </div>
                <div className="border-t border-border pt-4">
                  <p className="font-mono text-[11px] uppercase text-muted font-semibold mb-2">
                    Key deliverables
                  </p>
                  <ul className="space-y-2 text-sm text-muted">
                    {service.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2">
                        <ShieldCheck
                          className="h-4 w-4 text-accent shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engagement Process */}
      <section className="py-16 bg-surface border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-teal font-semibold mb-2">
              Engagement Rhythm
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-ink">
              How {service.shortName} works in practice
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {service.process.map((step) => (
              <div
                key={step.phase}
                className="rounded-xl border border-border bg-white p-6 space-y-3"
              >
                <p className="font-mono text-xs font-bold text-accent">
                  {step.phase}
                </p>
                <p className="text-sm font-medium text-ink leading-relaxed">
                  {step.summary}
                </p>
                <div className="border-t border-border pt-3 space-y-2 text-xs">
                  <p className="text-muted">
                    <strong className="text-ink">Eshkon:</strong> {step.eshkonOwns}
                  </p>
                  <p className="text-muted">
                    <strong className="text-ink">Your team:</strong>{" "}
                    {step.clientOwns}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Relevant Technologies */}
          <div className="mt-12 rounded-xl border border-border bg-white p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-muted font-semibold">
                Representative Technologies
              </p>
              <p className="text-xs text-muted mt-0.5">
                {service.idealTeamShape} · {service.typicalCadence}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {service.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs font-medium text-ink"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQs + Related Services */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-bold text-ink mb-6">
              Frequently Asked Questions
            </h2>
            <FaqAccordion items={service.faqs} />
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-border bg-surface p-6 space-y-4">
              <h2 className="text-lg font-bold text-ink">
                Comparing adjacent models?
              </h2>
              <div className="space-y-3">
                {related.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/services/${rel.slug}`}
                    className="block rounded-xl border border-border bg-white p-4 hover:border-accent transition-colors"
                  >
                    <p className="text-sm font-bold text-ink">{rel.name}</p>
                    <p className="text-xs text-muted mt-1">{rel.chooseWhen}</p>
                  </Link>
                ))}
              </div>
              <Link
                href={`/contact?service=${encodeURIComponent(service.name)}`}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white hover:bg-accent-hover transition-colors"
              >
                Start a Confidential Enquiry
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}


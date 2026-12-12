import type { Metadata } from "next";
import Link from "next/link";
import { Lock, Mail, MapPin, Sparkles } from "lucide-react";
import { COMPANY_INFO } from "@/data/eshkon";
import { EnquiryWizard } from "@/components/EnquiryWizard";

export const metadata: Metadata = {
  title: "Contact & Project Enquiry",
  description:
    "Start a confidential technology project enquiry with Eshkon. Select your objective, scope, budget range, and timeline.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; from?: string }>;
}) {
  const params = await searchParams;
  const initialService = params.service || "";
  const fromAdvisor = params.from === "advisor";

  return (
    <>
      <section className="bg-ink text-white bg-engineering-grid py-14 sm:py-16 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="font-mono text-xs uppercase tracking-widest text-mint font-semibold">
            Project Enquiry
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold max-w-3xl leading-tight">
            Let&apos;s discuss what your technology team{" "}
            <span className="text-mint">needs next.</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Complete the 3-step qualification brief below. Do not include
            passwords, API keys, or customer PII—we prefer putting a mutual NDA
            in place before detailed technical discovery.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-surface/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          {/* Left sidebar */}
          <div className="lg:col-span-4 space-y-5">
            <div className="rounded-2xl border border-border bg-white p-6 space-y-3">
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-teal/10 text-teal">
                <Lock className="h-4 w-4" aria-hidden="true" />
              </div>
              <h2 className="text-lg font-bold text-ink">
                Confidentiality comes first
              </h2>
              <p className="text-sm text-muted leading-relaxed">
                {COMPANY_INFO.confidentialityStandard}
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-white p-6 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <Mail
                  className="h-4 w-4 text-teal shrink-0 mt-1"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold text-ink">Direct Contact</p>
                  <a
                    href={`mailto:${COMPANY_INFO.emails.sales}`}
                    className="text-accent hover:underline"
                  >
                    {COMPANY_INFO.emails.sales}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin
                  className="h-4 w-4 text-teal shrink-0 mt-1"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold text-ink">Operations HQ</p>
                  <p className="text-xs text-muted leading-relaxed mt-0.5">
                    {COMPANY_INFO.headquarters.street},{" "}
                    {COMPANY_INFO.headquarters.city},{" "}
                    {COMPANY_INFO.headquarters.region}{" "}
                    {COMPANY_INFO.headquarters.postalCode},{" "}
                    {COMPANY_INFO.headquarters.country}
                  </p>
                  <p className="text-xs text-muted mt-1">
                    Serving: {COMPANY_INFO.regionsServed.join(" · ")}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-accent/25 bg-accent/[0.04] p-6 space-y-2">
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider font-mono text-accent">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Need scoping help first?
              </p>
              <p className="text-xs text-muted leading-relaxed">
                Our AI Solution Advisor maps your budget, timeline, and team
                setup into an actionable brief in 60 seconds.
              </p>
              <Link
                href="/advisor"
                className="inline-block pt-1 text-xs font-semibold text-accent hover:underline"
              >
                Open AI Solution Advisor →
              </Link>
            </div>
          </div>

          {/* Right Multi-step wizard */}
          <div className="lg:col-span-8">
            <EnquiryWizard
              initialService={initialService}
              fromAdvisor={fromAdvisor}
            />
          </div>
        </div>
      </section>
    </>
  );
}


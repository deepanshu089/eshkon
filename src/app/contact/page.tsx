import type { Metadata } from "next";
import Link from "next/link";
import { Lock, Mail, MapPin } from "lucide-react";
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
      <section className="bg-ink text-white bg-engineering-grid py-10 sm:py-12 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="font-mono text-xs uppercase tracking-widest text-mint font-semibold">
            Project Enquiry
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold max-w-3xl leading-tight">
            Let&apos;s discuss what your technology team{" "}
            <span className="text-mint">needs next.</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl">
            Complete the 3-step brief below. Avoid sharing passwords or customer
            PII—we prefer putting a mutual NDA in place before detailed
            discovery.
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-12 bg-surface/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Compact consolidated sidebar */}
          <div className="lg:col-span-4 rounded-2xl border border-border bg-white p-6 space-y-5">
            <div className="space-y-2 border-b border-border pb-4">
              <div className="flex items-center gap-2 text-teal font-semibold text-sm">
                <Lock className="h-4 w-4" aria-hidden="true" />
                Confidentiality comes first
              </div>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                {COMPANY_INFO.confidentialityStandard}
              </p>
            </div>

            <div className="space-y-3 text-xs sm:text-sm">
              <div className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-teal shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="font-semibold text-ink block">Direct Email</span>
                  <a
                    href={`mailto:${COMPANY_INFO.emails.sales}`}
                    className="text-accent hover:underline"
                  >
                    {COMPANY_INFO.emails.sales}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-teal shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="font-semibold text-ink block">Operations HQ</span>
                  <p className="text-xs text-muted leading-relaxed">
                    {COMPANY_INFO.headquarters.street},{" "}
                    {COMPANY_INFO.headquarters.city}{" "}
                    {COMPANY_INFO.headquarters.postalCode},{" "}
                    {COMPANY_INFO.headquarters.country}
                  </p>
                  <p className="text-xs text-muted mt-1">
                    Serving: {COMPANY_INFO.regionsServed.join(" · ")}
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-border pt-4 text-xs">
              <span className="text-muted">Need help scoping? </span>
              <Link href="/advisor" className="font-semibold text-accent hover:underline">
                Try the Solution Advisor →
              </Link>
            </div>
          </div>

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

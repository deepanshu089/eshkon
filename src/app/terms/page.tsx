import type { Metadata } from "next";
import { COMPANY_INFO } from "@/data/eshkon";

export const metadata: Metadata = {
  title: "Website Terms",
  description:
    "Terms of use for the Eshkon Intelligent Client Acquisition Platform demonstration.",
};

export default function TermsPage() {
  return (
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 space-y-6">
        <p className="font-mono text-xs uppercase tracking-widest text-teal font-semibold">
          Website Terms
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold text-ink">
          Terms of Use & Non-Binding Advisory Notice
        </h1>
        <p className="text-sm text-muted leading-relaxed">
          All AI Solution Advisor outputs, delivery phases, indicative team
          shapes, and timeline estimates generated on this platform are provided
          strictly for preliminary architectural framing and do not constitute a
          binding commercial proposal or SLA commitment.
        </p>
        <p className="text-sm text-muted leading-relaxed">
          Official engagements with {COMPANY_INFO.legalName} (
          {COMPANY_INFO.headquarters.city}, {COMPANY_INFO.headquarters.country})
          are governed by executed Master Services Agreements and mutual NDAs.
        </p>
      </div>
    </section>
  );
}


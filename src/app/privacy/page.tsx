import type { Metadata } from "next";
import { COMPANY_INFO } from "@/data/eshkon";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Eshkon and this demonstration application handle enquiry and solution brief data.",
};

export default function PrivacyPage() {
  return (
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 space-y-6">
        <p className="font-mono text-xs uppercase tracking-widest text-teal font-semibold">
          Privacy Notice
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold text-ink">
          Privacy & Demonstration Data Handling
        </h1>
        <p className="text-sm text-muted leading-relaxed">
          This web application is a full-stack engineering demonstration built for
          Eshkon IT Services. Enquiries submitted through the contact form or AI
          Solution Advisor are stored only in demonstration infrastructure and
          are never forwarded to Eshkon&apos;s production email addresses without
          authorization.
        </p>
        <div className="rounded-xl border border-border bg-surface p-6 space-y-3 text-sm text-ink">
          <h2 className="font-bold">Core Safeguards</h2>
          <ul className="list-disc list-inside space-y-1.5 text-muted">
            <li>
              AI Solution Advisor prompts are not persisted unless you check the
              explicit storage consent box.
            </li>
            <li>
              Enquiry submissions require explicit privacy consent and optional
              mutual NDA preference.
            </li>
            <li>
              Do not enter sensitive customer PII, passwords, or proprietary
              credentials into demonstration forms.
            </li>
          </ul>
        </div>
        <p className="text-sm text-muted">
          For official Eshkon privacy inquiries, contact{" "}
          <a
            href={`mailto:${COMPANY_INFO.emails.privacy}`}
            className="text-accent font-semibold hover:underline"
          >
            {COMPANY_INFO.emails.privacy}
          </a>
          .
        </p>
      </div>
    </section>
  );
}


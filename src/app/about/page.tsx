import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Globe2, Lock, ShieldCheck } from "lucide-react";
import { COMPANY_INFO } from "@/data/eshkon";

export const metadata: Metadata = {
  title: "About Eshkon",
  description:
    "Eshkon is an engineering partner that helps ambitious businesses shape the right starting point, assemble the right team, and turn important ideas into useful technology.",
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-ink text-white bg-engineering-grid py-16 sm:py-20 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <p className="font-mono text-xs uppercase tracking-widest text-mint font-semibold">
            About Eshkon
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold max-w-4xl leading-tight">
            Ambitious technology should not wait for{" "}
            <span className="text-mint">perfect conditions.</span>
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
            Eshkon is an engineering partner that helps ambitious businesses
            shape the right starting point, assemble the right team, and turn
            important ideas into useful technology.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white hover:bg-accent-hover transition-colors"
            >
              Bring us your ambition
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/how-we-work"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              See how we work
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-4">
            <p className="font-mono text-xs uppercase tracking-widest text-teal font-semibold">
              Why Eshkon Exists
            </p>
            <h2 className="text-3xl font-bold text-ink">
              Because ambition and the right technology capability do not always
              arrive together.
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Eshkon took shape around a practical gap many businesses face: they
              can see what better technology could unlock, but the right team,
              investment path, and delivery structure are not yet in place at the
              same time.
            </p>
            <p className="text-base text-ink font-medium leading-relaxed">
              Our response: meet the business where it is, concentrate effort
              where it matters, and build the first responsible version without
              limiting what the idea can become.
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                title: "Ambition",
                desc: "Begin with what the business is trying to change, not a predetermined technology or team model.",
              },
              {
                title: "Context",
                desc: "Understand the users, operation, existing systems, investment boundaries, and existing capability.",
              },
              {
                title: "Capability",
                desc: "Bring together the engineering depth and delivery ownership the work actually requires.",
              },
              {
                title: "Useful progress",
                desc: "Prove the right things first, make decisions visible, and leave behind maintainable foundations.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-border bg-surface p-5"
              >
                <h3 className="text-base font-bold text-ink mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-border bg-white p-6 space-y-2">
            <Lock className="h-5 w-5 text-teal" aria-hidden="true" />
            <h2 className="text-lg font-bold text-ink">
              NDA before discovery
            </h2>
            <p className="text-sm text-muted leading-relaxed">
              {COMPANY_INFO.confidentialityStandard}
            </p>
          </div>

          <div className="rounded-xl border border-border bg-white p-6 space-y-2">
            <Globe2 className="h-5 w-5 text-teal" aria-hidden="true" />
            <h2 className="text-lg font-bold text-ink">
              Operations & Regional Reach
            </h2>
            <p className="text-sm text-muted leading-relaxed">
              Headquartered at {COMPANY_INFO.headquarters.street},{" "}
              {COMPANY_INFO.headquarters.city} (
              {COMPANY_INFO.headquarters.postalCode}), serving clients across{" "}
              {COMPANY_INFO.regionsServed.join(", ")}.
            </p>
          </div>

          <div className="rounded-xl border border-border bg-white p-6 space-y-2">
            <ShieldCheck className="h-5 w-5 text-teal" aria-hidden="true" />
            <h2 className="text-lg font-bold text-ink">
              Authentic Evidence Only
            </h2>
            <p className="text-sm text-muted leading-relaxed">
              Client identities and engagement details are never disclosed
              publicly without explicit written permission for that specific use.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}


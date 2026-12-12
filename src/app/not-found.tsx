import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="py-24 sm:py-32 bg-surface border-b border-border">
      <div className="mx-auto max-w-4xl px-6">
        <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-teal font-semibold mb-4">
          <span className="h-0.5 w-6 bg-teal" aria-hidden="true" />
          404 — Page not found
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold text-ink tracking-tight mb-6">
          We couldn&apos;t find that route.
        </h1>
        <p className="text-lg text-muted max-w-2xl mb-10 leading-relaxed">
          The address may have changed or been mistyped. Explore Eshkon&apos;s
          delivery services, run the AI Solution Advisor, or start a confidential
          project enquiry.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white hover:bg-accent-hover transition-colors"
          >
            Return to homepage
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/advisor"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-white px-5 py-3 text-sm font-semibold text-ink hover:border-ink/40 transition-colors"
          >
            <Compass className="h-4 w-4 text-teal" aria-hidden="true" />
            Launch AI Solution Advisor
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-3 py-3 text-sm font-semibold text-ink hover:text-accent transition-colors"
          >
            Contact Eshkon
          </Link>
        </div>
      </div>
    </section>
  );
}


"use client";

import Link from "next/link";
import { useEffect } from "react";
import { RefreshCw } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error boundary:", error.digest || error.message);
  }, [error]);

  return (
    <section className="py-24 bg-surface border-b border-border">
      <div className="mx-auto max-w-3xl px-6">
        <p className="font-mono text-xs uppercase tracking-widest text-teal font-semibold mb-3">
          Unexpected Error
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold text-ink mb-4">
          Something went wrong while loading this view.
        </h1>
        <p className="text-muted mb-8">
          Please retry the view or return to the homepage. No personal data was
          affected.
        </p>
        <div className="flex flex-wrap gap-4">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white hover:bg-accent-hover transition-colors"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex items-center rounded-lg border border-border bg-white px-5 py-3 text-sm font-semibold text-ink hover:border-ink/40"
          >
            Go to homepage
          </Link>
        </div>
      </div>
    </section>
  );
}


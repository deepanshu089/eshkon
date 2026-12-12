"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SERVICES, type ServiceCategory } from "@/data/eshkon";

const FILTERS: { id: "all" | ServiceCategory; label: string }[] = [
  { id: "all", label: "All 6 Models" },
  { id: "capacity", label: "Build Capacity" },
  { id: "delivery", label: "Deliver Defined Work" },
  { id: "product-ai", label: "Test & Enable What's Next" },
];

export function ServiceComparisonMatrix() {
  const [filter, setFilter] = useState<"all" | ServiceCategory>("all");

  const visible =
    filter === "all" ? SERVICES : SERVICES.filter((s) => s.category === filter);

  return (
    <div className="space-y-6">
      <div
        className="flex flex-wrap items-center gap-2"
        role="tablist"
        aria-label="Filter engagement models by business goal"
      >
        {FILTERS.map((f) => {
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(f.id)}
              className={`rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors border ${
                active
                  ? "bg-ink text-white border-ink"
                  : "bg-white text-ink border-border hover:border-ink/40"
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((svc) => (
          <article
            key={svc.slug}
            className="flex flex-col justify-between rounded-xl border border-border bg-white p-6 transition-colors hover:border-ink/35"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-teal">
                  {svc.categoryLabel}
                </span>
                <span className="rounded bg-surface px-2 py-0.5 font-mono text-[11px] text-muted border border-border">
                  {svc.ownershipBadge}
                </span>
              </div>

              <h3 className="text-xl font-bold text-ink mb-2">{svc.name}</h3>
              <p className="text-sm text-muted leading-relaxed mb-4">
                {svc.summary}
              </p>

              <div className="rounded-lg bg-surface p-3.5 border border-border/80 mb-4">
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted mb-1">
                  Best when
                </p>
                <p className="text-xs sm:text-sm font-medium text-ink">
                  {svc.chooseWhen}
                </p>
              </div>

              <ul className="space-y-1.5 text-xs text-muted mb-5">
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    className="h-3.5 w-3.5 text-teal shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="text-ink">Team:</strong> {svc.idealTeamShape}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    className="h-3.5 w-3.5 text-teal shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="text-ink">Cadence:</strong>{" "}
                    {svc.typicalCadence}
                  </span>
                </li>
              </ul>
            </div>

            <div className="flex items-center justify-between border-t border-border pt-4">
              <Link
                href={`/services/${svc.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-accent transition-colors"
              >
                Explore model
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={`/contact?service=${encodeURIComponent(svc.name)}`}
                className="text-xs font-semibold text-accent hover:underline"
              >
                Enquire →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}


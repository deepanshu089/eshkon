"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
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

      {/* Architectural hairline grid instead of nested card-inside-card boxes */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-border bg-white rounded-xl overflow-hidden shadow-xs">
        {visible.map((svc) => (
          <article
            key={svc.slug}
            className="flex flex-col justify-between border-r border-b border-border p-6 sm:p-7 hover:bg-surface/40 transition-colors"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-teal">
                  {svc.categoryLabel}
                </span>
                <span className="font-mono text-[11px] text-muted">
                  {svc.typicalCadence.split(" ")[0]}
                </span>
              </div>

              <h3 className="text-xl font-bold text-ink">{svc.name}</h3>
              <p className="text-sm text-muted leading-relaxed">
                {svc.chooseWhen}
              </p>

              <p className="pt-1 text-xs font-medium text-ink">
                <span className="text-muted">Ownership:</span>{" "}
                {svc.ownershipBadge}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-border/80 pt-4">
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

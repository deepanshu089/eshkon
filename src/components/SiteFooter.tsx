import Link from "next/link";
import { COMPANY_INFO, SERVICES } from "@/data/eshkon";
import { EshkonLogo } from "@/components/EshkonLogo";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface text-ink">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" aria-label="Eshkon home" className="inline-block">
              <EshkonLogo variant="dark" />
            </Link>
            <p className="text-sm text-muted leading-relaxed max-w-xs">
              Helping ambitious businesses build and scale engineering teams,
              strengthen product delivery, and apply AI with confidence.
            </p>
            <p className="text-xs text-muted leading-relaxed">
              {COMPANY_INFO.headquarters.street}
              <br />
              {COMPANY_INFO.headquarters.city}, {COMPANY_INFO.headquarters.region}{" "}
              {COMPANY_INFO.headquarters.postalCode},{" "}
              {COMPANY_INFO.headquarters.country}
            </p>
          </div>

          <div>
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink mb-4">
              Services
            </h2>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((svc) => (
                <li key={svc.slug}>
                  <Link
                    href={`/services/${svc.slug}`}
                    className="text-muted hover:text-ink transition-colors"
                  >
                    {svc.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink mb-4">
              Explore
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/advisor" className="text-muted hover:text-ink">
                  AI Solution Advisor
                </Link>
              </li>
              <li>
                <Link href="/industries" className="text-muted hover:text-ink">
                  Industries
                </Link>
              </li>
              <li>
                <Link href="/technologies" className="text-muted hover:text-ink">
                  Technologies
                </Link>
              </li>
              <li>
                <Link href="/how-we-work" className="text-muted hover:text-ink">
                  How We Work
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-muted hover:text-ink">
                  About Eshkon
                </Link>
              </li>
              <li>
                <Link href="/admin" className="text-muted hover:text-ink">
                  Admin Operations Demo
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink mb-4">
              Connect & Coverage
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${COMPANY_INFO.emails.sales}`}
                  className="font-medium text-ink hover:text-accent"
                >
                  {COMPANY_INFO.emails.sales}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY_INFO.emails.privacy}`}
                  className="text-muted hover:text-ink"
                >
                  {COMPANY_INFO.emails.privacy}
                </a>
              </li>
              <li className="pt-2 text-xs text-muted leading-relaxed">
                <span className="font-semibold text-ink block mb-1">
                  Regions served:
                </span>
                {COMPANY_INFO.regionsServed.join(" · ")}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between text-xs text-muted">
          <p>{COMPANY_INFO.copyright}</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy" className="hover:text-ink">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-ink">
              Website Terms
            </Link>
            <Link href="/contact" className="font-semibold text-ink hover:text-accent">
              Start an Enquiry
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}


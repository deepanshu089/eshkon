"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  Sparkles,
  X,
} from "lucide-react";
import { EshkonLogo } from "@/components/EshkonLogo";
import { SERVICES } from "@/data/eshkon";

export function SiteHeader() {
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setServicesOpen(false);
    setCompanyOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setServicesOpen(false);
        setCompanyOpen(false);
        setMobileOpen(false);
      }
    }
    function onClickOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
        setCompanyOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center rounded-md py-1"
          aria-label="Eshkon home"
        >
          <EshkonLogo variant="dark" />
        </Link>

        {/* Desktop navigation */}
        <nav
          ref={navRef}
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1"
        >
          {/* Services Dropdown */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              onClick={() => {
                setServicesOpen((v) => !v);
                setCompanyOpen(false);
              }}
              className={`inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                pathname.startsWith("/services")
                  ? "text-accent bg-surface"
                  : "text-ink hover:text-accent hover:bg-surface/70"
              }`}
            >
              Services
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${
                  servicesOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {servicesOpen && (
              <div className="absolute left-0 top-full mt-2 w-[460px] rounded-xl border border-border bg-white p-4 shadow-xl">
                <div className="mb-2 flex items-center justify-between border-b border-border pb-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                    Delivery Models & Capabilities
                  </span>
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline"
                  >
                    Compare all 6
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
                <div className="grid grid-cols-1 gap-1">
                  {SERVICES.map((svc) => (
                    <Link
                      key={svc.slug}
                      href={`/services/${svc.slug}`}
                      className="flex items-start justify-between rounded-lg px-3 py-2.5 hover:bg-surface transition-colors"
                    >
                      <div>
                        <p className="text-sm font-semibold text-ink">
                          {svc.name}
                        </p>
                        <p className="text-xs text-muted line-clamp-1">
                          {svc.ownershipBadge} — {svc.idealTeamShape}
                        </p>
                      </div>
                      <span className="ml-3 shrink-0 rounded bg-surface px-2 py-0.5 font-mono text-[10px] font-medium text-teal border border-border">
                        {svc.categoryLabel}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/advisor"
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
              pathname === "/advisor"
                ? "text-accent bg-surface"
                : "text-ink hover:text-accent hover:bg-surface/70"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
            AI Solution Advisor
          </Link>

          <Link
            href="/industries"
            className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
              pathname === "/industries"
                ? "text-accent bg-surface"
                : "text-ink hover:text-accent hover:bg-surface/70"
            }`}
          >
            Industries
          </Link>

          <Link
            href="/technologies"
            className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
              pathname === "/technologies"
                ? "text-accent bg-surface"
                : "text-ink hover:text-accent hover:bg-surface/70"
            }`}
          >
            Technologies
          </Link>

          {/* Company Dropdown */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={companyOpen}
              aria-haspopup="true"
              onClick={() => {
                setCompanyOpen((v) => !v);
                setServicesOpen(false);
              }}
              className={`inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                pathname === "/about" || pathname === "/how-we-work"
                  ? "text-accent bg-surface"
                  : "text-ink hover:text-accent hover:bg-surface/70"
              }`}
            >
              Company
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${
                  companyOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {companyOpen && (
              <div className="absolute left-0 top-full mt-2 w-60 rounded-xl border border-border bg-white p-2 shadow-xl">
                <Link
                  href="/how-we-work"
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-ink hover:bg-surface"
                >
                  How we work
                  <span className="block text-xs text-muted font-normal">
                    4-stage delivery rhythm
                  </span>
                </Link>
                <Link
                  href="/about"
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-ink hover:bg-surface"
                >
                  About Eshkon
                  <span className="block text-xs text-muted font-normal">
                    Delivery philosophy & NDA standard
                  </span>
                </Link>
                <Link
                  href="/admin"
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-ink hover:bg-surface border-t border-border mt-1 pt-2.5"
                >
                  Lead Ops Dashboard
                  <span className="block text-xs text-muted font-normal">
                    Protected admin portal
                  </span>
                </Link>
              </div>
            )}
          </div>
        </nav>

        {/* Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-accent-hover transition-colors"
          >
            Start a Project
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="inline-flex lg:hidden items-center justify-center rounded-lg border border-border p-2 text-ink hover:bg-surface"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-border bg-white px-4 py-5 space-y-4 max-h-[80vh] overflow-y-auto"
        >
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted px-2 mb-1.5">
              Services
            </p>
            <div className="space-y-1">
              {SERVICES.map((svc) => (
                <Link
                  key={svc.slug}
                  href={`/services/${svc.slug}`}
                  className="block rounded-lg px-2 py-2 text-sm font-medium text-ink hover:bg-surface"
                >
                  {svc.name}
                </Link>
              ))}
              <Link
                href="/services"
                className="block rounded-lg px-2 py-2 text-sm font-semibold text-accent hover:bg-surface"
              >
                Compare all services →
              </Link>
            </div>
          </div>

          <div className="border-t border-border pt-3 space-y-1">
            <Link
              href="/advisor"
              className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm font-semibold text-teal hover:bg-surface"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              AI Solution Advisor
            </Link>
            <Link
              href="/industries"
              className="block rounded-lg px-2 py-2 text-sm font-medium text-ink hover:bg-surface"
            >
              Industries
            </Link>
            <Link
              href="/technologies"
              className="block rounded-lg px-2 py-2 text-sm font-medium text-ink hover:bg-surface"
            >
              Technologies
            </Link>
            <Link
              href="/how-we-work"
              className="block rounded-lg px-2 py-2 text-sm font-medium text-ink hover:bg-surface"
            >
              How we work
            </Link>
            <Link
              href="/about"
              className="block rounded-lg px-2 py-2 text-sm font-medium text-ink hover:bg-surface"
            >
              About Eshkon
            </Link>
            <Link
              href="/admin"
              className="block rounded-lg px-2 py-2 text-sm font-medium text-muted hover:bg-surface"
            >
              Admin Lead Dashboard
            </Link>
          </div>

          <div className="pt-2">
            <Link
              href="/contact"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-4 py-3 text-sm font-semibold text-white hover:bg-accent-hover"
            >
              Start a Project Enquiry
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}


"use client";

import { useCallback, useEffect, useState } from "react";
import {
  CheckCircle2,
  Clock,
  Download,
  Filter,
  Loader2,
  Lock,
  LogOut,
  Search,
  Sparkles,
  Users,
} from "lucide-react";
import { LEAD_STATUSES, type LeadStatus } from "@/lib/validation";
import { SERVICES } from "@/data/eshkon";
import type {
  LeadStatusHistoryEntry,
  StoredEnquiry,
} from "@/lib/db";

interface AdminUserView {
  email: string;
  name: string;
  role: string;
  mode: "supabase" | "demo";
}

interface DashboardPayload {
  persistenceMode: "supabase" | "demo_local";
  metrics: {
    total: number;
    newCount: number;
    qualifiedCount: number;
    serviceDistribution: Record<string, number>;
  };
  enquiries: StoredEnquiry[];
  history: LeadStatusHistoryEntry[];
}

const STATUS_BADGE: Record<LeadStatus, string> = {
  New: "bg-accent/10 text-accent border-accent/25",
  Contacted: "bg-sky-50 text-sky-800 border-sky-200",
  Qualified: "bg-teal/10 text-teal border-teal/25",
  "Proposal sent": "bg-amber-50 text-amber-800 border-amber-200",
  Closed: "bg-slate-100 text-slate-700 border-slate-200",
};

export function AdminDashboardClient({
  initialUser,
  demoHint,
}: {
  initialUser: AdminUserView | null;
  demoHint: { email: string; password: string } | null;
}) {
  const [user, setUser] = useState<AdminUserView | null>(initialUser);
  const [email, setEmail] = useState(demoHint?.email || "");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  const [data, setData] = useState<DashboardPayload | null>(null);
  const [loadingData, setLoadingData] = useState(false);
  const [searchQ, setSearchQ] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [serviceFilter, setServiceFilter] = useState("All");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const [nextStatus, setNextStatus] = useState<LeadStatus>("Qualified");
  const [statusNote, setStatusNote] = useState("");
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [updateMsg, setUpdateMsg] = useState<string | null>(null);

  const fetchEnquiries = useCallback(async () => {
    setLoadingData(true);
    try {
      const params = new URLSearchParams();
      if (searchQ.trim()) params.set("q", searchQ.trim());
      if (statusFilter !== "All") params.set("status", statusFilter);
      if (serviceFilter !== "All") params.set("service", serviceFilter);

      const res = await fetch(`/api/admin/enquiries?${params.toString()}`, {
        cache: "no-store",
      });
      if (res.status === 401) {
        setUser(null);
        setData(null);
        return;
      }
      if (res.ok) {
        const json = (await res.json()) as DashboardPayload;
        setData(json);
        if (json.enquiries.length > 0) {
          setSelectedId((prev) =>
            prev && json.enquiries.some((e) => e.id === prev)
              ? prev
              : json.enquiries[0].id
          );
        } else {
          setSelectedId(null);
        }
      }
    } finally {
      setLoadingData(false);
    }
  }, [searchQ, statusFilter, serviceFilter]);

  useEffect(() => {
    if (user) {
      fetchEnquiries();
    }
  }, [user, fetchEnquiries]);

  const selectedLead =
    data?.enquiries.find((e) => e.id === selectedId) || null;
  const selectedLeadStatus = selectedLead?.status;

  useEffect(() => {
    if (selectedLeadStatus) {
      setNextStatus(selectedLeadStatus);
    }
  }, [selectedId, selectedLeadStatus]);

  useEffect(() => {
    setStatusNote("");
    setUpdateMsg(null);
  }, [selectedId]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setAuthError(null);
    setAuthLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const json = await res.json();
      if (!res.ok) {
        setAuthError(json.error || "Sign-in failed.");
        return;
      }
      setUser(json.user);
      setPassword("");
    } catch {
      setAuthError("Network error while signing in.");
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    setUser(null);
    setData(null);
  }

  async function handleStatusUpdate(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedLead) return;
    setUpdatingStatus(true);
    setUpdateMsg(null);
    try {
      const res = await fetch(`/api/admin/enquiries/${selectedLead.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus, note: statusNote }),
      });
      if (res.ok) {
        setUpdateMsg(`Lead status updated to ${nextStatus}.`);
        setStatusNote("");
        await fetchEnquiries();
      } else {
        const j = await res.json();
        setUpdateMsg(j.error || "Failed to update status.");
      }
    } finally {
      setUpdatingStatus(false);
    }
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-md py-12">
        <div className="rounded-2xl border border-border bg-white p-8 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-ink text-mint">
              <Lock className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-teal font-semibold">
                Protected Operations Portal
              </p>
              <h1 className="text-xl font-bold text-ink">
                Admin Dashboard Sign-In
              </h1>
            </div>
          </div>

          {demoHint && (
            <div className="rounded-xl border border-border bg-surface p-3.5 text-xs text-muted space-y-1">
              <p className="font-semibold text-ink">
                Evaluation Demo Credentials (Synthetic Data Only):
              </p>
              <p className="font-mono">Email: {demoHint.email}</p>
              <p className="font-mono">Password: {demoHint.password}</p>
              <button
                type="button"
                onClick={() => {
                  setEmail(demoHint.email);
                  setPassword(demoHint.password);
                }}
                className="mt-1 inline-block font-semibold text-accent hover:underline"
              >
                Autofill demo credentials →
              </button>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="block text-sm font-semibold text-ink mb-1.5"
              >
                Admin email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-border px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-sm font-semibold text-ink mb-1.5"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-border px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
              />
            </div>

            {authError && (
              <div
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-800"
              >
                {authError}
              </div>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover disabled:opacity-60"
            >
              {authLoading && (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              )}
              Sign in to Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  const leadHistory = selectedLead
    ? (data?.history || []).filter((h) => h.enquiryId === selectedLead.id)
    : [];

  return (
    <div className="space-y-8">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="font-mono text-[11px] uppercase tracking-wider text-teal font-semibold">
              Lead Qualification & Triage
            </span>
            <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 font-mono text-[11px] text-muted">
              {data?.persistenceMode === "supabase"
                ? "Supabase PostgreSQL"
                : "Demo Local Store (Synthetic Data)"}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-ink">
            Eshkon Enquiries Dashboard
          </h1>
          <p className="text-xs text-muted mt-1">
            Signed in as <strong className="text-ink">{user.email}</strong> (
            {user.role})
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`/api/admin/enquiries?format=csv&status=${encodeURIComponent(
              statusFilter
            )}&service=${encodeURIComponent(serviceFilter)}&q=${encodeURIComponent(
              searchQ
            )}`}
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-white px-4 py-2 text-xs font-semibold text-ink hover:bg-surface"
          >
            <Download className="h-4 w-4 text-teal" aria-hidden="true" />
            Export CSV
          </a>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-white px-4 py-2 text-xs font-semibold text-ink hover:bg-surface"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Sign out
          </button>
        </div>
      </div>

      {/* KPI Metrics */}
      {data && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-border bg-white p-5">
            <div className="flex items-center justify-between text-xs font-mono uppercase text-muted">
              <span>Total Enquiries</span>
              <Users className="h-4 w-4 text-teal" aria-hidden="true" />
            </div>
            <p className="mt-2 text-3xl font-bold text-ink">
              {data.metrics.total}
            </p>
            <p className="mt-1 text-xs text-muted">
              Includes seeded synthetic leads
            </p>
          </div>

          <div className="rounded-xl border border-border bg-white p-5">
            <div className="flex items-center justify-between text-xs font-mono uppercase text-muted">
              <span>New Enquiries</span>
              <Clock className="h-4 w-4 text-accent" aria-hidden="true" />
            </div>
            <p className="mt-2 text-3xl font-bold text-accent">
              {data.metrics.newCount}
            </p>
            <p className="mt-1 text-xs text-muted">Awaiting initial NDA/triage</p>
          </div>

          <div className="rounded-xl border border-border bg-white p-5">
            <div className="flex items-center justify-between text-xs font-mono uppercase text-muted">
              <span>Qualified / Proposals</span>
              <CheckCircle2 className="h-4 w-4 text-teal" aria-hidden="true" />
            </div>
            <p className="mt-2 text-3xl font-bold text-teal">
              {data.metrics.qualifiedCount}
            </p>
            <p className="mt-1 text-xs text-muted">Active delivery pipeline</p>
          </div>

          <div className="rounded-xl border border-border bg-white p-5">
            <p className="text-xs font-mono uppercase text-muted mb-2">
              Service Distribution
            </p>
            <div className="space-y-1.5">
              {Object.entries(data.metrics.serviceDistribution)
                .sort((a, b) => b[1] - a[1])
                .slice(0, 3)
                .map(([svc, count]) => (
                  <div
                    key={svc}
                    className="flex items-center justify-between text-xs"
                  >
                    <span className="truncate text-ink font-medium pr-2">
                      {svc}
                    </span>
                    <span className="font-mono font-bold text-teal">
                      {count}
                    </span>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* Search & Filters */}
      <div className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            aria-label="Search enquiries"
            value={searchQ}
            onChange={(e) => setSearchQ(e.target.value)}
            placeholder="Search by reference, company, contact, or scope..."
            className="w-full rounded-lg border border-border bg-white py-2 pl-9 pr-3 text-sm text-ink focus:border-accent focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Filter className="h-4 w-4 text-muted hidden sm:inline" aria-hidden="true" />
          <select
            aria-label="Filter by lead status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-border bg-white px-3 py-2 text-xs font-semibold text-ink focus:border-accent focus:outline-none"
          >
            <option value="All">All Statuses</option>
            {LEAD_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by service interest"
            value={serviceFilter}
            onChange={(e) => setServiceFilter(e.target.value)}
            className="rounded-lg border border-border bg-white px-3 py-2 text-xs font-semibold text-ink focus:border-accent focus:outline-none"
          >
            <option value="All">All Services</option>
            {SERVICES.map((s) => (
              <option key={s.slug} value={s.name}>
                {s.name}
              </option>
            ))}
            <option value="Not Sure">Not Sure</option>
          </select>
        </div>
      </div>

      {/* Master-Detail View */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        {/* Leads List */}
        <div className="lg:col-span-7 rounded-xl border border-border bg-white overflow-hidden">
          {loadingData && !data ? (
            <div className="p-10 text-center text-sm text-muted">
              Loading demonstration enquiries...
            </div>
          ) : !data || data.enquiries.length === 0 ? (
            <div className="p-10 text-center text-sm text-muted">
              No enquiries match the active search or filter criteria.
            </div>
          ) : (
            <div className="divide-y divide-border">
              {data.enquiries.map((lead) => {
                const selected = lead.id === selectedId;
                return (
                  <button
                    key={lead.id}
                    type="button"
                    onClick={() => setSelectedId(lead.id)}
                    className={`w-full text-left p-4 sm:p-5 transition-colors hover:bg-surface/70 ${
                      selected ? "bg-surface border-l-4 border-l-accent" : ""
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-ink">
                          {lead.referenceCode}
                        </span>
                        {lead.isSynthetic && (
                          <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-muted">
                            SYNTHETIC DEMO
                          </span>
                        )}
                      </div>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                          STATUS_BADGE[lead.status]
                        }`}
                      >
                        {lead.status}
                      </span>
                    </div>

                    <p className="text-sm font-bold text-ink">{lead.company}</p>
                    <p className="text-xs text-muted mt-0.5">
                      {lead.name} · {lead.serviceInterest} · {lead.budgetRange}
                    </p>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Detail & Status Management */}
        <div className="lg:col-span-5">
          {selectedLead ? (
            <div className="rounded-xl border border-border bg-white p-6 space-y-5">
              <div className="border-b border-border pb-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-accent">
                    {selectedLead.referenceCode}
                  </span>
                  <span className="font-mono text-[11px] text-muted">
                    {new Date(selectedLead.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-ink mt-1">
                  {selectedLead.company}
                </h2>
                <p className="text-xs text-muted mt-1">
                  {selectedLead.name} · {selectedLead.workEmail}
                  {selectedLead.phone ? ` · ${selectedLead.phone}` : ""}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-lg bg-surface p-3 border border-border">
                  <span className="block font-mono text-[10px] uppercase text-muted">
                    Service Model
                  </span>
                  <span className="font-semibold text-ink mt-0.5 block">
                    {selectedLead.serviceInterest}
                  </span>
                </div>
                <div className="rounded-lg bg-surface p-3 border border-border">
                  <span className="block font-mono text-[10px] uppercase text-muted">
                    Budget & Timeline
                  </span>
                  <span className="font-semibold text-ink mt-0.5 block">
                    {selectedLead.budgetRange} · {selectedLead.timeline}
                  </span>
                </div>
              </div>

              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-wider text-muted font-semibold mb-1.5">
                  Client Requirements
                </h3>
                <p className="text-xs sm:text-sm text-ink leading-relaxed bg-surface/60 rounded-lg p-3 border border-border">
                  {selectedLead.requirements}
                </p>
              </div>

              {selectedLead.aiSummary && (
                <div className="rounded-xl border border-accent/25 bg-accent/[0.03] p-3.5">
                  <p className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-accent font-semibold mb-1">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    AI Solution Summary
                  </p>
                  <p className="text-xs text-ink leading-relaxed">
                    {selectedLead.aiSummary}
                  </p>
                </div>
              )}

              {/* Status Update */}
              <form
                onSubmit={handleStatusUpdate}
                className="border-t border-border pt-4 space-y-3"
              >
                <h3 className="font-mono text-xs uppercase tracking-wider font-bold text-ink">
                  Update Pipeline Status
                </h3>
                <div className="flex gap-2">
                  <select
                    aria-label="New lead status"
                    value={nextStatus}
                    onChange={(e) => setNextStatus(e.target.value as LeadStatus)}
                    className="flex-1 rounded-lg border border-border bg-white px-3 py-2 text-xs font-semibold text-ink focus:border-accent focus:outline-none"
                  >
                    {LEAD_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  <button
                    type="submit"
                    disabled={updatingStatus}
                    className="rounded-lg bg-ink px-4 py-2 text-xs font-semibold text-white hover:bg-navy disabled:opacity-60"
                  >
                    {updatingStatus ? "Saving..." : "Update"}
                  </button>
                </div>
                <input
                  type="text"
                  aria-label="Status transition note"
                  value={statusNote}
                  onChange={(e) => setStatusNote(e.target.value)}
                  placeholder="Optional triage note (e.g., NDA dispatched)"
                  className="w-full rounded-lg border border-border px-3 py-2 text-xs text-ink focus:border-accent focus:outline-none"
                />
                {updateMsg && (
                  <p role="status" className="text-xs font-medium text-teal">
                    {updateMsg}
                  </p>
                )}
              </form>

              {/* Audit History */}
              <div className="border-t border-border pt-4">
                <h3 className="font-mono text-[11px] uppercase tracking-wider text-muted font-semibold mb-2">
                  Status Audit History
                </h3>
                {leadHistory.length === 0 ? (
                  <p className="text-xs text-muted">
                    Initial submission recorded.
                  </p>
                ) : (
                  <ul className="space-y-2 text-xs">
                    {leadHistory.map((h) => (
                      <li
                        key={h.id}
                        className="rounded-lg bg-surface px-3 py-2 border border-border"
                      >
                        <div className="flex items-center justify-between font-semibold text-ink">
                          <span>
                            {h.previousStatus ? `${h.previousStatus} → ` : ""}
                            {h.newStatus}
                          </span>
                          <span className="font-mono text-[10px] text-muted">
                            {new Date(h.createdAt).toLocaleString()}
                          </span>
                        </div>
                        {h.note && (
                          <p className="text-muted mt-0.5">{h.note}</p>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-border p-8 text-center text-sm text-muted">
              Select an enquiry from the list to inspect details and manage
              pipeline status.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


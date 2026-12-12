import { NextRequest, NextResponse } from "next/server";
import { getCurrentAdminSession } from "@/lib/auth";
import { listEnquiriesForAdmin } from "@/lib/db";
import { escapeCsvCell } from "@/lib/security";

export async function GET(req: NextRequest) {
  const session = await getCurrentAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { enquiries, history, persistenceMode } = await listEnquiriesForAdmin();

  const { searchParams } = req.nextUrl;
  const q = (searchParams.get("q") || "").trim().toLowerCase();
  const status = (searchParams.get("status") || "").trim();
  const service = (searchParams.get("service") || "").trim();
  const format = (searchParams.get("format") || "").trim();

  const filtered = enquiries.filter((item) => {
    if (status && status !== "All" && item.status !== status) return false;
    if (service && service !== "All" && item.serviceInterest !== service) return false;
    if (q) {
      const hay = `${item.referenceCode} ${item.name} ${item.company} ${item.workEmail} ${item.serviceInterest} ${item.requirements}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (format === "csv") {
    const headers = [
      "Reference",
      "Status",
      "Name",
      "Work Email",
      "Company",
      "Service Interest",
      "Budget Range",
      "Timeline",
      "Project Objective",
      "NDA Requested",
      "Source",
      "Synthetic",
      "Created At",
    ];
    const rows = filtered.map((e) =>
      [
        e.referenceCode,
        e.status,
        e.name,
        e.workEmail,
        e.company,
        e.serviceInterest,
        e.budgetRange,
        e.timeline,
        e.projectObjective,
        e.ndaRequested ? "Yes" : "No",
        e.source,
        e.isSynthetic ? "Yes" : "No",
        e.createdAt,
      ]
        .map(escapeCsvCell)
        .join(",")
    );
    const csv = [headers.map(escapeCsvCell).join(","), ...rows].join("\n");
    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="eshkon-demo-enquiries.csv"',
      },
    });
  }

  const serviceDistribution: Record<string, number> = {};
  for (const e of enquiries) {
    serviceDistribution[e.serviceInterest] =
      (serviceDistribution[e.serviceInterest] || 0) + 1;
  }

  return NextResponse.json({
    persistenceMode,
    metrics: {
      total: enquiries.length,
      newCount: enquiries.filter((e) => e.status === "New").length,
      qualifiedCount: enquiries.filter(
        (e) => e.status === "Qualified" || e.status === "Proposal sent"
      ).length,
      serviceDistribution,
    },
    enquiries: filtered,
    history,
  });
}


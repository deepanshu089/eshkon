import { NextRequest, NextResponse } from "next/server";
import { enquirySubmissionSchema } from "@/lib/validation";
import { checkRateLimit, getClientKey } from "@/lib/security";
import { createEnquiryRecord } from "@/lib/db";

export async function POST(req: NextRequest) {
  const rate = checkRateLimit(getClientKey(req, "enquiries"), 8, 15 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        error: "Too many enquiry attempts. Please try again shortly or email sales@eshkon.com.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(Math.ceil((rate.resetAt - Date.now()) / 1000)) },
      }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON request body." }, { status: 400 });
  }

  const parsed = enquirySubmissionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please review the highlighted fields.",
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  // Silent honeypot rejection to deter automated bots
  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    return NextResponse.json(
      {
        referenceCode: "ESH-ACCEPTED",
        message: "Enquiry received.",
      },
      { status: 201 }
    );
  }

  const created = await createEnquiryRecord(parsed.data);

  return NextResponse.json(
    {
      id: created.id,
      referenceCode: created.referenceCode,
      status: created.status,
      serviceInterest: created.serviceInterest,
      ndaRequested: created.ndaRequested,
      createdAt: created.createdAt,
      message:
        "Demonstration enquiry recorded. No unsolicited emails were sent to Eshkon production.",
    },
    { status: 201 }
  );
}


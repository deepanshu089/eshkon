import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  authenticateAdmin,
  createSessionToken,
} from "@/lib/auth";
import { checkRateLimit, getClientKey } from "@/lib/security";

export async function POST(req: NextRequest) {
  const rate = checkRateLimit(getClientKey(req, "admin_login"), 10, 15 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many sign-in attempts. Please wait 15 minutes." },
      { status: 429 }
    );
  }

  let body: { email?: string; password?: string };
  try {
    body = (await req.json()) as { email?: string; password?: string };
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const { session, error } = await authenticateAdmin(
    body.email || "",
    body.password || ""
  );
  if (!session) {
    return NextResponse.json(
      { error: error || "Authentication failed." },
      { status: 401 }
    );
  }

  const token = createSessionToken({
    userId: session.userId,
    email: session.email,
    name: session.name,
    role: session.role,
    mode: session.mode,
  });

  const res = NextResponse.json({
    user: {
      email: session.email,
      name: session.name,
      role: session.role,
      mode: session.mode,
    },
  });

  res.cookies.set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 12,
  });

  return res;
}


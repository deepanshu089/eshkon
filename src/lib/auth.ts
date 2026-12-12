import crypto from "node:crypto";
import { cookies } from "next/headers";
import { createClient } from "@supabase/supabase-js";
import { adminLoginSchema } from "@/lib/validation";

export const ADMIN_COOKIE_NAME = "eshkon_admin_session";

export interface AdminSession {
  userId: string;
  email: string;
  name: string;
  role: "admin" | "delivery_lead" | "viewer";
  mode: "supabase" | "demo";
  exp: number;
}

function getSessionSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET?.trim() ||
    "eshkon-local-dev-session-secret-change-in-prod-2026"
  );
}

export function isSupabaseAuthConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim()
  );
}

export function getDemoAdminCredentials() {
  return {
    email: process.env.DEMO_ADMIN_EMAIL?.trim() || "admin@eshkon.demo",
    password: process.env.DEMO_ADMIN_PASSWORD?.trim() || "EshkonDemo!2026",
  };
}

function signPayload(payloadB64: string): string {
  return crypto
    .createHmac("sha256", getSessionSecret())
    .update(payloadB64)
    .digest("base64url");
}

export function createSessionToken(session: Omit<AdminSession, "exp">): string {
  const full: AdminSession = {
    ...session,
    exp: Date.now() + 1000 * 60 * 60 * 12, // 12 hours
  };
  const payloadB64 = Buffer.from(JSON.stringify(full), "utf8").toString(
    "base64url"
  );
  const sig = signPayload(payloadB64);
  return `${payloadB64}.${sig}`;
}

export function verifySessionToken(token: string | undefined): AdminSession | null {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payloadB64, sig] = parts;
  const expectedSig = signPayload(payloadB64);
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return null;

  try {
    const parsed = JSON.parse(
      Buffer.from(payloadB64, "base64url").toString("utf8")
    ) as AdminSession;
    if (!parsed.exp || parsed.exp < Date.now()) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function getCurrentAdminSession(): Promise<AdminSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export async function authenticateAdmin(
  rawEmail: string,
  rawPassword: string
): Promise<{ session: AdminSession | null; error?: string }> {
  const parsed = adminLoginSchema.safeParse({
    email: rawEmail,
    password: rawPassword,
  });
  if (!parsed.success) {
    return { session: null, error: parsed.error.issues[0]?.message || "Invalid credentials." };
  }

  const { email, password } = parsed.data;

  // 1. Try Supabase Auth when configured
  if (isSupabaseAuthConfigured()) {
    try {
      const supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        { auth: { persistSession: false } }
      );
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error || !data.user) {
        return { session: null, error: "Invalid email or password." };
      }

      // Check admin_profiles authorization if service role key is present
      if (process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()) {
        const serviceClient = createClient(
          process.env.NEXT_PUBLIC_SUPABASE_URL!,
          process.env.SUPABASE_SERVICE_ROLE_KEY!,
          { auth: { persistSession: false } }
        );
        const { data: profile } = await serviceClient
          .from("admin_profiles")
          .select("id, full_name, role, is_active")
          .eq("id", data.user.id)
          .single();

        if (!profile || !profile.is_active) {
          return {
            session: null,
            error: "Authenticated user does not hold active admin permissions.",
          };
        }

        return {
          session: {
            userId: data.user.id,
            email: data.user.email || email,
            name: profile.full_name,
            role: profile.role as AdminSession["role"],
            mode: "supabase",
            exp: Date.now() + 1000 * 60 * 60 * 12,
          },
        };
      }
    } catch {
      return { session: null, error: "Authentication service unavailable." };
    }
  }

  // 2. Demo / local evaluation authentication fallback
  const demo = getDemoAdminCredentials();
  const emailMatch = email.toLowerCase() === demo.email.toLowerCase();
  const passBuf = Buffer.from(password);
  const demoPassBuf = Buffer.from(demo.password);
  const passMatch =
    passBuf.length === demoPassBuf.length &&
    crypto.timingSafeEqual(passBuf, demoPassBuf);

  if (!emailMatch || !passMatch) {
    return { session: null, error: "Invalid email or password." };
  }

  return {
    session: {
      userId: "demo-admin-01",
      email: demo.email,
      name: "Eshkon Delivery Lead (Demo)",
      role: "admin",
      mode: "demo",
      exp: Date.now() + 1000 * 60 * 60 * 12,
    },
  };
}


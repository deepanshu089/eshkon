import type { Metadata } from "next";
import {
  getCurrentAdminSession,
  getDemoAdminCredentials,
  isSupabaseAuthConfigured,
} from "@/lib/auth";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Lead Operations Demo",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const session = await getCurrentAdminSession();
  const demoHint = isSupabaseAuthConfigured()
    ? null
    : getDemoAdminCredentials();

  return (
    <section className="py-12 sm:py-16 bg-surface/40 min-h-[75vh]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AdminDashboardClient
          initialUser={
            session
              ? {
                  email: session.email,
                  name: session.name,
                  role: session.role,
                  mode: session.mode,
                }
              : null
          }
          demoHint={demoHint}
        />
      </div>
    </section>
  );
}


import type { MetadataRoute } from "next";
import { SERVICES } from "@/data/eshkon";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://eshkon.com";

  const staticRoutes = [
    "",
    "/services",
    "/advisor",
    "/about",
    "/industries",
    "/technologies",
    "/how-we-work",
    "/contact",
    "/privacy",
    "/terms",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date("2026-12-12"),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : route === "/services" || route === "/advisor" ? 0.9 : 0.8,
  }));

  const serviceRoutes = SERVICES.map((s) => ({
    url: `${baseUrl}/services/${s.slug}`,
    lastModified: new Date("2026-12-12"),
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  return [...staticRoutes, ...serviceRoutes];
}


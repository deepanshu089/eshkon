import { NextResponse } from "next/server";
import { getPersistenceMode } from "@/lib/db";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: "eshkon-platform",
    persistenceMode: getPersistenceMode(),
    aiMode: process.env.GEMINI_API_KEY?.trim()
      ? "gemini_with_fallback"
      : "deterministic_fallback",
    timestamp: new Date().toISOString(),
  });
}


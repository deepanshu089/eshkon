import { NextRequest, NextResponse } from "next/server";
import { advisorRequestSchema } from "@/lib/validation";
import { checkRateLimit, getClientKey } from "@/lib/security";
import { generateSolutionAdvice } from "@/lib/advisor";
import { saveAiRecommendationRecord } from "@/lib/db";

export async function POST(req: NextRequest) {
  const rate = checkRateLimit(getClientKey(req, "advisor"), 12, 15 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        error: "Rate limit reached. Please wait a few minutes before generating another brief.",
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
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = advisorRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Validation failed.",
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  // Honeypot check
  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    return NextResponse.json({ error: "Request rejected." }, { status: 400 });
  }

  const result = await generateSolutionAdvice(parsed.data);

  let recommendationId: string | null = null;
  if (parsed.data.consentToSave) {
    recommendationId = await saveAiRecommendationRecord({
      input: parsed.data,
      output: result.recommendation,
      generationMode: result.generationMode,
      modelName: result.modelName,
    });
  }

  return NextResponse.json({
    id: recommendationId,
    generationMode: result.generationMode,
    modelName: result.modelName,
    recommendation: result.recommendation,
  });
}


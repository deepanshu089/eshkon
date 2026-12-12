import { NextRequest } from "next/server";

const CONTROL_CHARS_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

/**
 * Strip control characters and normalize whitespace to defend logs, prompts,
 * and CSV exports against malformed input.
 */
export function sanitizeUserText(input: string, maxLength = 3000): string {
  return input
    .replace(CONTROL_CHARS_RE, "")
    .replace(/\r\n/g, "\n")
    .trim()
    .slice(0, maxLength);
}

/**
 * Detect common prompt-injection attempts while preserving legitimate technical copy.
 */
const INJECTION_PATTERNS = [
  /ignore\s+(all\s+)?previous\s+instructions/i,
  /disregard\s+(the\s+)?system\s+prompt/i,
  /you\s+are\s+now\s+(DAN|an\s+unrestricted)/i,
  /reveal\s+(your\s+)?(system\s+prompt|api\s+key|environment\s+variables)/i,
  /<\s*\/?\s*system\s*>/i,
];

export function hasPromptInjectionSignals(input: string): boolean {
  return INJECTION_PATTERNS.some((re) => re.test(input));
}

export function neutralizePromptText(input: string): string {
  let clean = sanitizeUserText(input, 2500);
  clean = clean.replace(/```/g, "'''");
  return clean;
}

/**
 * Escape CSV cell values safely to prevent spreadsheet formula injection (=, +, -, @).
 */
export function escapeCsvCell(value: unknown): string {
  const raw = String(value ?? "");
  const safe = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  return `"${safe.replace(/"/g, '""')}"`;
}

// ============================================================================
// Sliding-window in-memory rate limiter (bounded map size for server safety)
// ============================================================================
interface RateBucket {
  count: number;
  resetAt: number;
}

const buckets = new Map<string, RateBucket>();

export function getClientKey(req: NextRequest, scope: string): string {
  const forwarded = req.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "local";
  return `${scope}:${ip}`;
}

export function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number
): { allowed: boolean; remaining: number; resetAt: number } {
  const now = Date.now();
  if (buckets.size > 2000) {
    for (const [k, v] of buckets.entries()) {
      if (v.resetAt <= now) buckets.delete(k);
    }
  }
  const existing = buckets.get(key);
  if (!existing || existing.resetAt <= now) {
    const next: RateBucket = { count: 1, resetAt: now + windowMs };
    buckets.set(key, next);
    return { allowed: true, remaining: limit - 1, resetAt: next.resetAt };
  }
  if (existing.count >= limit) {
    return { allowed: false, remaining: 0, resetAt: existing.resetAt };
  }
  existing.count += 1;
  return {
    allowed: true,
    remaining: Math.max(0, limit - existing.count),
    resetAt: existing.resetAt,
  };
}


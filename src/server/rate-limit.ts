import { NextRequest } from "next/server";
import { HttpError } from "@/server/http";

/**
 * Sliding-window rate limiter for lead-generating endpoints.
 * In-memory per instance; swap the store for Redis in multi-instance
 * deployments (see docs/deployment.md).
 */
const windows = new Map<string, number[]>();

export function assertRateLimit(
  request: NextRequest,
  bucket: string,
  { limit = 5, windowMs = 60_000 }: { limit?: number; windowMs?: number } = {},
) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown";
  const key = `${bucket}:${ip}`;
  const now = Date.now();
  const hits = (windows.get(key) ?? []).filter((t) => now - t < windowMs);
  if (hits.length >= limit) {
    throw new HttpError(429, "Too many requests. Please try again in a minute.");
  }
  hits.push(now);
  windows.set(key, hits);
}

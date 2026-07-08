import { ok, withValidation } from "@/server/http";
import { assertRateLimit } from "@/server/rate-limit";
import {
  analyticsEventSchema,
  analyticsService,
} from "@/server/services/analytics.service";

export const dynamic = "force-dynamic";

export const POST = withValidation(analyticsEventSchema, async ({ request, body }) => {
  assertRateLimit(request, "analytics", { limit: 60, windowMs: 60_000 });
  const result = await analyticsService.track(body);
  return ok(result);
});

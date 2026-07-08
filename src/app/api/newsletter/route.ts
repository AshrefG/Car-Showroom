import { created, withValidation } from "@/server/http";
import { assertRateLimit } from "@/server/rate-limit";
import { newsletterSchema } from "@/lib/validation/newsletter";
import { newsletterService } from "@/server/services/newsletter.service";

export const dynamic = "force-dynamic";

export const POST = withValidation(newsletterSchema, async ({ request, body }) => {
  assertRateLimit(request, "newsletter", { limit: 5, windowMs: 60_000 });
  const result = await newsletterService.subscribe(body.email);
  return created(result);
});

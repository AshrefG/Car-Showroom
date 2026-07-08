import { created, withValidation } from "@/server/http";
import { assertRateLimit } from "@/server/rate-limit";
import { contactSchema } from "@/lib/validation/contact";
import { contactService } from "@/server/services/contact.service";

export const dynamic = "force-dynamic";

export const POST = withValidation(contactSchema, async ({ request, body }) => {
  assertRateLimit(request, "contact", { limit: 3, windowMs: 60_000 });
  const result = await contactService.submit(body);
  return created(result);
});

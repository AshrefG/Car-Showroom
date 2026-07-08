import { created, withValidation } from "@/server/http";
import { assertRateLimit } from "@/server/rate-limit";
import { testDriveSchema } from "@/lib/validation/test-drive";
import { testDriveService } from "@/server/services/test-drive.service";

export const dynamic = "force-dynamic";

export const POST = withValidation(testDriveSchema, async ({ request, body }) => {
  assertRateLimit(request, "test-drive", { limit: 3, windowMs: 60_000 });
  const result = await testDriveService.book(body);
  return created(result);
});

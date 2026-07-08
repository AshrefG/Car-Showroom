import { ok, withValidation } from "@/server/http";
import { assertRateLimit } from "@/server/rate-limit";
import { loginSchema } from "@/lib/validation/auth";
import { authService } from "@/server/services/auth.service";
import { setSessionCookie } from "@/server/auth/session";

export const dynamic = "force-dynamic";

export const POST = withValidation(loginSchema, async ({ request, body }) => {
  assertRateLimit(request, "login", { limit: 5, windowMs: 5 * 60_000 });
  const { token, user } = await authService.login(body, {
    userAgent: request.headers.get("user-agent") ?? undefined,
    ip: request.headers.get("x-forwarded-for")?.split(",")[0]?.trim(),
  });
  await setSessionCookie(token);
  return ok({ user });
});

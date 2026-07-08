import { NextRequest } from "next/server";
import { ok } from "@/server/http";
import { authService } from "@/server/services/auth.service";
import { clearSessionCookie, getSession } from "@/server/auth/session";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const session = await getSession(request);
  if (session) await authService.logout(session.sessionId);
  await clearSessionCookie();
  return ok({ loggedOut: true });
}

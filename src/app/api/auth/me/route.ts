import { NextRequest } from "next/server";
import { fail, ok } from "@/server/http";
import { getSession } from "@/server/auth/session";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const session = await getSession(request);
  if (!session) return fail(401, "Not authenticated");
  return ok({ userId: session.sub, role: session.role });
}

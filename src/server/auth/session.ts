import { cookies } from "next/headers";
import { NextRequest } from "next/server";
import { env, isProd } from "@/lib/env";
import { verifySessionToken, type SessionClaims } from "@/server/auth/jwt";
import { HttpError } from "@/server/http";

export const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

/** Attach the session cookie to the response cookie store. */
export async function setSessionCookie(token: string) {
  const store = await cookies();
  store.set(env.SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: isProd,
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
}

export async function clearSessionCookie() {
  const store = await cookies();
  store.delete(env.SESSION_COOKIE_NAME);
}

/** Resolve the current session from a request, or null. */
export async function getSession(
  request: NextRequest,
): Promise<SessionClaims | null> {
  const token = request.cookies.get(env.SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

/** Require an authenticated session (401 otherwise). */
export async function requireSession(
  request: NextRequest,
): Promise<SessionClaims> {
  const session = await getSession(request);
  if (!session) throw new HttpError(401, "Authentication required");
  return session;
}

/** Require a role (403 otherwise). Roles are seeded in prisma/seed.ts. */
export function requireRole(session: SessionClaims, ...roles: string[]) {
  if (!roles.includes(session.role)) {
    throw new HttpError(403, "Insufficient permissions");
  }
}

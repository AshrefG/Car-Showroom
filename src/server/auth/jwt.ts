import { SignJWT, jwtVerify } from "jose";
import { env } from "@/lib/env";

/**
 * Stateless JWT signing/verification (jose: edge-compatible so the
 * middleware can verify sessions too).
 */
const secret = new TextEncoder().encode(env.JWT_SECRET);

export interface SessionClaims {
  sub: string; // user id
  role: string;
  sessionId: string;
  [key: string]: unknown;
}

export async function signSessionToken(
  claims: SessionClaims,
  maxAgeSeconds = 60 * 60 * 24 * 7,
) {
  return new SignJWT(claims)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuer(env.JWT_ISSUER)
    .setIssuedAt()
    .setExpirationTime(Math.floor(Date.now() / 1000) + maxAgeSeconds)
    .sign(secret);
}

export async function verifySessionToken(
  token: string,
): Promise<SessionClaims | null> {
  try {
    const { payload } = await jwtVerify(token, secret, {
      issuer: env.JWT_ISSUER,
    });
    return payload as SessionClaims;
  } catch {
    return null;
  }
}

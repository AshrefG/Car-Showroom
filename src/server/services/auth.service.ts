import { createHash } from "crypto";
import { userRepository } from "@/server/repositories/user.repository";
import { verifyPassword } from "@/server/auth/password";
import { signSessionToken } from "@/server/auth/jwt";
import { SESSION_MAX_AGE } from "@/server/auth/session";
import { HttpError } from "@/server/http";
import type { LoginInput } from "@/lib/validation/auth";

export const authService = {
  async login(input: LoginInput, meta?: { userAgent?: string; ip?: string }) {
    const user = await userRepository.findByEmail(input.email);
    // Uniform error: never reveal whether the email exists.
    if (!user || !user.isActive) {
      throw new HttpError(401, "Invalid email or password");
    }
    const valid = await verifyPassword(input.password, user.passwordHash);
    if (!valid) throw new HttpError(401, "Invalid email or password");

    const expiresAt = new Date(Date.now() + SESSION_MAX_AGE * 1000);
    const session = await userRepository.createSession(
      user.id,
      // The JWT itself is not stored; a hash lets us revoke sessions.
      createHash("sha256").update(`${user.id}:${expiresAt.getTime()}`).digest("hex"),
      expiresAt,
      meta,
    );

    const token = await signSessionToken({
      sub: user.id,
      role: user.role.name,
      sessionId: session.id,
    });

    return {
      token,
      user: { id: user.id, email: user.email, fullName: user.fullName, role: user.role.name },
    };
  },

  async logout(sessionId: string) {
    await userRepository.deleteSession(sessionId);
  },
};

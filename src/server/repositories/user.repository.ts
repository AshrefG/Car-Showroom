import { db } from "@/server/db";

export const userRepository = {
  findByEmail(email: string) {
    return db.user.findUnique({
      where: { email },
      include: { role: true },
    });
  },

  createSession(userId: string, tokenHash: string, expiresAt: Date, meta?: { userAgent?: string; ip?: string }) {
    return db.session.create({
      data: {
        userId,
        tokenHash,
        expiresAt,
        userAgent: meta?.userAgent,
        ip: meta?.ip,
      },
    });
  },

  deleteSession(sessionId: string) {
    return db.session
      .delete({ where: { id: sessionId } })
      .catch(() => null);
  },
};

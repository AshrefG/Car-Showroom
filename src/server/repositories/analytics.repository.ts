import { db } from "@/server/db";
import type { Prisma } from "@prisma/client";

export const analyticsRepository = {
  record(name: string, sessionKey?: string, payload?: Prisma.InputJsonValue) {
    return db.analyticsEvent.create({
      data: { name, sessionKey, payload },
    });
  },
};

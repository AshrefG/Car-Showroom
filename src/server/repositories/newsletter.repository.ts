import { db } from "@/server/db";

export const newsletterRepository = {
  upsert(email: string) {
    return db.newsletterSubscriber.upsert({
      where: { email },
      update: { unsubscribedAt: null },
      create: { email },
    });
  },
};

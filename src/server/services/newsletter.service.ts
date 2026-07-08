import { newsletterRepository } from "@/server/repositories/newsletter.repository";

export const newsletterService = {
  async subscribe(email: string) {
    const subscriber = await newsletterRepository.upsert(email);
    return { id: subscriber.id };
  },
};

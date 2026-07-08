import { z } from "zod";
import { analyticsRepository } from "@/server/repositories/analytics.repository";

export const analyticsEventSchema = z.object({
  name: z
    .string()
    .min(1)
    .max(64)
    .regex(/^[a-z0-9_.]+$/, "Event names are lowercase snake_case"),
  sessionKey: z.string().max(64).optional(),
  payload: z.record(z.unknown()).optional(),
});

export type AnalyticsEventInput = z.infer<typeof analyticsEventSchema>;

export const analyticsService = {
  async track(input: AnalyticsEventInput) {
    await analyticsRepository.record(
      input.name,
      input.sessionKey,
      input.payload as never,
    );
    return { recorded: true };
  },
};

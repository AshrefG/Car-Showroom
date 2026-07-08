import { testDriveRepository } from "@/server/repositories/test-drive.repository";
import { analyticsRepository } from "@/server/repositories/analytics.repository";
import { HttpError } from "@/server/http";
import type { TestDriveInput } from "@/lib/validation/test-drive";

export const testDriveService = {
  async book(input: TestDriveInput) {
    const lead = await testDriveRepository.create(input);
    if (!lead) throw new HttpError(422, "Unknown vehicle model");

    // Fire-and-forget analytics; a failed event must never fail the lead.
    analyticsRepository
      .record("test_drive_submit", undefined, { vehicleSlug: input.vehicleSlug })
      .catch(() => undefined);

    return { id: lead.id, status: lead.status };
  },
};

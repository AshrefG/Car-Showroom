import { db } from "@/server/db";
import type { TestDriveInput } from "@/lib/validation/test-drive";

export const testDriveRepository = {
  async create(input: TestDriveInput) {
    const vehicle = await db.vehicle.findUnique({
      where: { slug: input.vehicleSlug },
      select: { id: true },
    });
    const dealership = await db.dealership.findFirst({
      where: { isActive: true },
      select: { id: true },
    });
    if (!vehicle) return null;
    return db.testDrive.create({
      data: {
        fullName: input.fullName,
        email: input.email,
        phone: input.phone,
        preferredDate: new Date(input.preferredDate),
        message: input.message || null,
        vehicleId: vehicle.id,
        dealershipId: dealership?.id ?? null,
      },
    });
  },
};

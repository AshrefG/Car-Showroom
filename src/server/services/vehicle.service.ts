import { cached } from "@/server/cache";
import { vehicleRepository } from "@/server/repositories/vehicle.repository";
import { HttpError } from "@/server/http";

const CACHE_TTL = 60 * 10; // 10 minutes

export const vehicleService = {
  /** Published range, cached (read-through). */
  listPublished() {
    return cached("vehicles:published", CACHE_TTL, () =>
      vehicleRepository.findPublished(),
    );
  },

  async getBySlug(slug: string) {
    const vehicle = await cached(`vehicles:${slug}`, CACHE_TTL, () =>
      vehicleRepository.findBySlug(slug),
    );
    if (!vehicle) throw new HttpError(404, "Vehicle not found");
    return vehicle;
  },
};

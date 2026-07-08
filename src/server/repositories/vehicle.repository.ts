import { db } from "@/server/db";

/** All Vehicle table access. Nothing above this layer touches Prisma. */
export const vehicleRepository = {
  findPublished() {
    return db.vehicle.findMany({
      where: { isPublished: true },
      orderBy: { order: "asc" },
      include: { category: true, media: true },
    });
  },

  findBySlug(slug: string) {
    return db.vehicle.findUnique({
      where: { slug },
      include: { category: true, media: true, seo: true },
    });
  },
};

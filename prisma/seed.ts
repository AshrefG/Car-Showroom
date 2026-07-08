/**
 * Seed: categories, the Tunisian range, dealership and default roles.
 * Run with: npm run db:seed (requires DATABASE_URL).
 */
import { PrismaClient } from "@prisma/client";
import { VEHICLES } from "../src/constants/vehicles";
import { DEALERSHIP } from "../src/constants/site";

const prisma = new PrismaClient();

const CATEGORIES = [
  { slug: "sedan", name: "Sedans", order: 0 },
  { slug: "suv", name: "X Range", order: 1 },
  { slug: "electric", name: "Electric", order: 2 },
  { slug: "coupe", name: "Coupes", order: 3 },
];

async function main() {
  for (const category of CATEGORIES) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: category,
      create: category,
    });
  }

  for (const [index, vehicle] of VEHICLES.entries()) {
    const category = await prisma.category.findUniqueOrThrow({
      where: { slug: vehicle.category },
    });
    await prisma.vehicle.upsert({
      where: { slug: vehicle.slug },
      update: {},
      create: {
        slug: vehicle.slug,
        name: vehicle.name,
        variant: vehicle.variant,
        tagline: vehicle.tagline,
        power: vehicle.power,
        torque: vehicle.torque,
        acceleration: vehicle.acceleration,
        topSpeed: vehicle.topSpeed,
        order: index,
        categoryId: category.id,
      },
    });
  }

  await prisma.role.upsert({
    where: { name: "ADMIN" },
    update: {},
    create: { name: "ADMIN", permissions: ["*"] },
  });
  await prisma.role.upsert({
    where: { name: "EDITOR" },
    update: {},
    create: {
      name: "EDITOR",
      permissions: ["vehicle:read", "vehicle:write", "lead:read", "media:write"],
    },
  });

  const existingDealership = await prisma.dealership.findFirst({
    where: { name: DEALERSHIP.name },
  });
  if (!existingDealership) {
    await prisma.dealership.create({
      data: {
        name: DEALERSHIP.name,
        address: DEALERSHIP.address,
        city: "Tunis",
        phone: DEALERSHIP.phone,
        email: DEALERSHIP.email,
        lat: DEALERSHIP.geo.lat,
        lng: DEALERSHIP.geo.lng,
        hours: [...DEALERSHIP.hours],
      },
    });
  }

  console.log("Seed complete.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());

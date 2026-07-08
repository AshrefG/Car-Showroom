import { PrismaClient } from "@prisma/client";
import { isProd } from "@/lib/env";

/**
 * Prisma singleton. In dev, Next.js hot-reload would otherwise create
 * a new client (and connection pool) on every recompile.
 */
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: isProd ? ["error"] : ["warn", "error"],
  });

if (!isProd) globalForPrisma.prisma = db;

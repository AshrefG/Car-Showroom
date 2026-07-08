import { z } from "zod";

/**
 * Server environment, validated once at import time.
 * Import ONLY from server code; never from a client component.
 */
const serverEnvSchema = z.object({
  DATABASE_URL: z.string().default(""),
  JWT_SECRET: z.string().min(16).default("dev-only-secret-change-me-in-prod"),
  JWT_ISSUER: z.string().default("bmw-tunisia-experience"),
  SESSION_COOKIE_NAME: z.string().default("bmw_session"),
  REDIS_URL: z.string().default(""),
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
});

export const env = serverEnvSchema.parse({
  DATABASE_URL: process.env.DATABASE_URL,
  JWT_SECRET: process.env.JWT_SECRET,
  JWT_ISSUER: process.env.JWT_ISSUER,
  SESSION_COOKIE_NAME: process.env.SESSION_COOKIE_NAME,
  REDIS_URL: process.env.REDIS_URL,
  NODE_ENV: process.env.NODE_ENV,
});

export const isProd = env.NODE_ENV === "production";

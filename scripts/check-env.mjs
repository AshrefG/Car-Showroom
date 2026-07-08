#!/usr/bin/env node
/**
 * Pre-deploy environment sanity check.
 * Usage: node scripts/check-env.mjs [--production]
 */
const isProduction = process.argv.includes("--production");

const required = [
  ["DATABASE_URL", true],
  ["JWT_SECRET", true],
  ["NEXT_PUBLIC_SITE_URL", true],
  ["REDIS_URL", false],
];

let failed = false;

for (const [name, mandatory] of required) {
  const value = process.env[name];
  if (!value) {
    if (mandatory && isProduction) {
      console.error(`MISSING  ${name} (required in production)`);
      failed = true;
    } else {
      console.warn(`unset    ${name}`);
    }
    continue;
  }
  console.log(`ok       ${name}`);
}

if (isProduction) {
  if ((process.env.JWT_SECRET ?? "").length < 32) {
    console.error("WEAK     JWT_SECRET should be at least 32 characters");
    failed = true;
  }
  if ((process.env.NEXT_PUBLIC_SITE_URL ?? "").startsWith("http://localhost")) {
    console.error("WRONG    NEXT_PUBLIC_SITE_URL still points at localhost");
    failed = true;
  }
}

process.exit(failed ? 1 : 0);

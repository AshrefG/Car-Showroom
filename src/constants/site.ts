/**
 * Site-wide constants. All user-visible copy lives in components or
 * here, never hard-coded in the server layer, so a future fr-TN
 * localization pass only touches these surfaces.
 */

export const SITE = {
  name: "BMW Tunisia Experience",
  shortName: "BMW Tunisia",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "A cinematic digital showroom for BMW in Tunisia. Explore the range, configure your paint and book a test drive.",
  locale: "en",
  // Concept honesty: this is an independent design study.
  legalNote:
    "Independent concept experience. Not affiliated with or endorsed by BMW AG.",
} as const;

/**
 * Only "production" is indexable. Staging and local builds must never
 * rank; see docs/deployment.md and docs/branching.md for the
 * branch-to-environment mapping this reads from.
 */
export const IS_PRODUCTION_DEPLOY = process.env.NEXT_PUBLIC_ENV === "production";

export const DEALERSHIP = {
  // TODO: verify against the official importer before production.
  name: "Ben Jemaa Motors",
  role: "Official BMW importer for Tunisia",
  address: "Zone Industrielle Kheireddine, 2015 Le Kram, Tunis",
  phone: "+216 71 138 000",
  email: "contact@bmw.tn",
  hours: [
    { days: "Monday to Friday", hours: "08:30 to 17:30" },
    { days: "Saturday", hours: "09:00 to 13:00" },
  ],
  geo: { lat: 36.8332, lng: 10.3216 },
} as const;

export const NAV_LINKS = [
  { label: "The Range", href: "#range" },
  { label: "Configure", href: "#configure" },
  { label: "Dealership", href: "#dealership" },
] as const;

/** One CTA label per intent, reused everywhere (nav, hero, scenes). */
export const CTA = {
  testDrive: "Book a test drive",
  begin: "Start the experience",
  range: "Explore the range",
} as const;

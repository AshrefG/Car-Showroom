/**
 * The Tunisian BMW range shown in the experience.
 * Figures are official WLTP/manufacturer data for the named variants.
 * This list is also the seed data and the client-side fallback when
 * the database is not yet provisioned.
 */

export interface VehicleSummary {
  slug: string;
  name: string;
  variant: string;
  category: "sedan" | "suv" | "electric" | "coupe";
  tagline: string;
  power: number; // hp
  torque: number; // Nm
  acceleration: number; // 0-100 km/h, seconds
  topSpeed: number; // km/h
  /** Optional campaign image dropped into /public/images/vehicles/{slug}.jpg */
  image?: string;
  priceFrom?: number; // TND, verified at dealership
}

export const FEATURED_VEHICLE = {
  slug: "m440i-xdrive",
  name: "BMW M440i",
  variant: "xDrive Coupe",
  power: 374,
  torque: 500,
  acceleration: 4.5,
  topSpeed: 250,
} as const;

export const VEHICLES: VehicleSummary[] = [
  {
    slug: "serie-3",
    name: "Series 3",
    variant: "320i Sport Line",
    category: "sedan",
    tagline: "The benchmark, again.",
    power: 184,
    torque: 300,
    acceleration: 7.4,
    topSpeed: 235,
  },
  {
    slug: "serie-5",
    name: "Series 5",
    variant: "520i M Sport",
    category: "sedan",
    tagline: "Business, at speed.",
    power: 208,
    torque: 330,
    acceleration: 7.5,
    topSpeed: 230,
  },
  {
    slug: "x1",
    name: "X1",
    variant: "sDrive18i",
    category: "suv",
    tagline: "The city is your terrain.",
    power: 136,
    torque: 230,
    acceleration: 9.2,
    topSpeed: 208,
  },
  {
    slug: "x3",
    name: "X3",
    variant: "xDrive20i",
    category: "suv",
    tagline: "Everywhere, with authority.",
    power: 208,
    torque: 330,
    acceleration: 8.5,
    topSpeed: 215,
  },
  {
    slug: "i4",
    name: "i4",
    variant: "eDrive40 Gran Coupe",
    category: "electric",
    tagline: "Electric, without compromise.",
    power: 340,
    torque: 430,
    acceleration: 5.7,
    topSpeed: 190,
  },
  {
    slug: "ix1",
    name: "iX1",
    variant: "xDrive30",
    category: "electric",
    tagline: "The first electric X.",
    power: 313,
    torque: 494,
    acceleration: 5.6,
    topSpeed: 180,
  },
];

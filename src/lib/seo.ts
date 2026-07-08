import { SITE, DEALERSHIP } from "@/constants/site";
import { VEHICLES } from "@/constants/vehicles";

/**
 * Structured data builders (schema.org). Rendered as JSON-LD scripts
 * from server components, so crawlers see them without JavaScript.
 */

export function autoDealerJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "AutoDealer",
    name: DEALERSHIP.name,
    description: SITE.description,
    url: SITE.url,
    telephone: DEALERSHIP.phone,
    email: DEALERSHIP.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: DEALERSHIP.address,
      addressLocality: "Tunis",
      addressCountry: "TN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: DEALERSHIP.geo.lat,
      longitude: DEALERSHIP.geo.lng,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:30",
        closes: "17:30",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "09:00",
        closes: "13:00",
      },
    ],
  };
}

export function vehicleListJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "BMW range in Tunisia",
    itemListElement: VEHICLES.map((vehicle, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Car",
        name: `BMW ${vehicle.name} ${vehicle.variant}`,
        brand: { "@type": "Brand", name: "BMW" },
        url: `${SITE.url}/#range`,
        vehicleEngine: {
          "@type": "EngineSpecification",
          enginePower: {
            "@type": "QuantitativeValue",
            value: vehicle.power,
            unitCode: "BHP",
          },
        },
        speed: {
          "@type": "QuantitativeValue",
          maxValue: vehicle.topSpeed,
          unitCode: "KMH",
        },
      },
    })),
  };
}

export function breadcrumbJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "The Range", item: `${SITE.url}/#range` },
      { "@type": "ListItem", position: 3, name: "Test Drive", item: `${SITE.url}/#book` },
    ],
  };
}

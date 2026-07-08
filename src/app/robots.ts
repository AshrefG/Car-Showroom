import type { MetadataRoute } from "next";
import { SITE, IS_PRODUCTION_DEPLOY } from "@/constants/site";

export default function robots(): MetadataRoute.Robots {
  // Staging (dev branch) and local builds must never be crawled.
  if (!IS_PRODUCTION_DEPLOY) {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin/"],
      },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}

import { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/constants";

/**
 * Generate robots.txt for SEO
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/_next/"],
    },
    sitemap: `${SITE_CONFIG.url}/sitemap.xml`,
  };
}

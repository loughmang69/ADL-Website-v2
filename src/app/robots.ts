import type { MetadataRoute } from "next";
import { SITE } from "@/data/content";

/**
 * Generates /robots.txt, the only robots file the site serves (do not add
 * public/robots.txt; this route takes precedence and a static copy is never
 * served). Allows everything, AI crawlers included, except the Sanity Studio
 * SPA at /studio (already noindex'd via its layout) and the /api routes, and
 * declares the sitemap so crawlers discover it immediately.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/studio", "/api/"],
    },
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}

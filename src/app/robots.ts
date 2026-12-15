import type { MetadataRoute } from "next";
import { SITE_DATA } from "@/content/siteData";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SITE_DATA.url}/sitemap.xml`,
  };
}

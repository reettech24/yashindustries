import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

/** Open to all search engines and AI crawlers; only the form endpoint is excluded. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${siteUrl}/sitemap.xml` };
}

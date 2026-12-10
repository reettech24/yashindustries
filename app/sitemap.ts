import type { MetadataRoute } from "next";
import { lastModified, pages, siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((p) => ({ url: `${siteUrl}${p.path}`, lastModified, priority: p.priority }));
}

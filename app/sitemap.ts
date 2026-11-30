import type { MetadataRoute } from "next";
import { pagePath, pages, siteUrl } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(({ id }) => ({ url: new URL(pagePath(id), siteUrl).href }));
}

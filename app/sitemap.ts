import type { MetadataRoute } from "next";
import { pagePath, pages, siteUrl } from "@/lib/content";
import { cookiePolicyPath } from "@/lib/cookie-consent";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...pages.map(({ id }) => pagePath(id)), cookiePolicyPath, "/privacy"]
    .map((path) => ({ url: new URL(path, siteUrl).href }));
}

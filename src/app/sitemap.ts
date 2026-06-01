import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  // Only public, indexable routes belong in the sitemap. /cds, /dvds, /orders
  // and /dashboard are behind authentication and are excluded here (and in
  // robots.ts) to avoid wasting crawl budget on redirects.
  return [
    {
      url: `${siteConfig.url}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteConfig.url}/careers`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/login`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${siteConfig.url}/signup`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ];
}

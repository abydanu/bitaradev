import type { MetadataRoute } from "next";

const LAST_UPDATED = new Date("2026-12-15");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://bitaradev.web.id",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 1.0,
    },
  ];
}
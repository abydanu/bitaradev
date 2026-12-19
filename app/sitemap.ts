import type { MetadataRoute } from "next";

const BASE_URL = "https://bitaradev.web.id";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: BASE_URL,
    },
  ];
}

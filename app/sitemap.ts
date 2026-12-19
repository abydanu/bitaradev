import type { MetadataRoute } from "next";
import { portofolioData, portfolioPath } from "./data/portofolioData";
import { absoluteUrl } from "./lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl("/") },
    ...portofolioData.map((item) => ({ url: absoluteUrl(portfolioPath(item.slug)) })),
  ];
}

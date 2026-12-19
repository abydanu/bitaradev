import type { MetadataRoute } from "next";
import { portofolioData, portfolioPath } from "./data/portofolioData";
import { absoluteUrl } from "./lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl("/"), images: [absoluteUrl("/og-image.png")] },
    ...portofolioData.map((item) => ({
      url: absoluteUrl(portfolioPath(item.slug)),
      images: [absoluteUrl(item.image)],
    })),
  ];
}
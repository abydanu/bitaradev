import type { MetadataRoute } from "next";
import { portfolioPath } from "./lib/cms/portofolio";
import { getPortfolioList } from "./lib/cms/queries";
import { absoluteUrl } from "./lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const portfolio = await getPortfolioList();

  return [
    { url: absoluteUrl("/"), images: [absoluteUrl("/og-image.png")] },
    ...portfolio.map((item) => ({
      url: absoluteUrl(portfolioPath(item.slug)),
      images: [absoluteUrl(item.image.url)],
    })),
  ];
}
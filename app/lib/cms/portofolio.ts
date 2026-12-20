import type { PortfolioItem } from './types';

export const IMAGE_SIZE = { width: 1600, height: 1127 } as const;

export const portfolioPath = (slug: string) => `/portofolio/${slug}`;

export function getRelatedPortfolio(list: PortfolioItem[], slug: string, limit = 3): PortfolioItem[] {
    const index = list.findIndex((item) => item.slug === slug);
    const count = Math.min(limit, list.length - 1);
    if (index === -1 || count <= 0) return [];
    return Array.from({ length: count }, (_, step) => list[(index + 1 + step) % list.length]);
}
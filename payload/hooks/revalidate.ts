import { revalidatePath, revalidateTag } from 'next/cache';
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload';
import { CMS_TAGS, type CmsTag } from '@/app/lib/cms/tags';

/**
 * Membuang cache halaman publik setelah konten di CMS berubah, sehingga website
 * menampilkan data terbaru tanpa redeploy. Aman dijalankan di luar runtime Next.js
 * (mis. script seed): kegagalan hanya dicatat sebagai peringatan.
 */
const invalidate = (
    payload: Parameters<CollectionAfterChangeHook>[0]['req']['payload'],
    context: Record<string, unknown>,
    tag: CmsTag,
    paths: string[],
) => {
    if (context.disableRevalidate) return;
    try {
        revalidateTag(tag, { expire: 0 });
        for (const path of paths) revalidatePath(path);
        payload.logger.info(`Cache dibuang: ${tag}`);
    } catch (error) {
        payload.logger.warn(`Revalidasi dilewati (di luar runtime Next.js): ${(error as Error).message}`);
    }
};

const HOME_PATHS = ['/', '/llms.txt'];
const PORTFOLIO_PATHS = ['/', '/portofolio/[slug]', '/sitemap.xml', '/llms.txt'];

export const revalidateStatistics: CollectionAfterChangeHook = ({ doc, req, context }) => {
    invalidate(req.payload, context, CMS_TAGS.statistics, HOME_PATHS);
    return doc;
};
export const revalidateStatisticsDelete: CollectionAfterDeleteHook = ({ doc, req, context }) => {
    invalidate(req.payload, context, CMS_TAGS.statistics, HOME_PATHS);
    return doc;
};

export const revalidatePricing: CollectionAfterChangeHook = ({ doc, req, context }) => {
    invalidate(req.payload, context, CMS_TAGS.pricing, HOME_PATHS);
    return doc;
};
export const revalidatePricingDelete: CollectionAfterDeleteHook = ({ doc, req, context }) => {
    invalidate(req.payload, context, CMS_TAGS.pricing, HOME_PATHS);
    return doc;
};

export const revalidatePortfolio: CollectionAfterChangeHook = ({ doc, req, context }) => {
    invalidate(req.payload, context, CMS_TAGS.portfolio, PORTFOLIO_PATHS);
    return doc;
};
export const revalidatePortfolioDelete: CollectionAfterDeleteHook = ({ doc, req, context }) => {
    invalidate(req.payload, context, CMS_TAGS.portfolio, PORTFOLIO_PATHS);
    return doc;
};
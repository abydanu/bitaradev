import 'server-only';

import config from '@/payload.config';
import { unstable_cache } from 'next/cache';
import { cache } from 'react';
import { getPayload } from 'payload';
import type { Media } from '@/payload-types';
import { CMS_TAGS } from './tags';
import type { CmsImage, LocalizedText, PortfolioItem, PricingPackage, StatItem } from './types';

/**
 * Semua data diambil lewat Payload Local API (tanpa HTTP), dengan `overrideAccess: false`
 * sehingga aturan akses berlaku: publik hanya mendapat konten aktif / berstatus published.
 *
 * Teks diambil untuk SEMUA bahasa sekaligus (`locale: 'all'`) karena pilihan bahasa di website
 * ada di sisi klien; komponen memilih `id` atau `en` sesuai preferensi pengunjung.
 *
 * Hasilnya di-cache dengan tag; hook di payload/hooks/revalidate.ts membuang tag saat konten
 * berubah di CMS. `revalidate` hanyalah jaring pengaman bila revalidasi tag terlewat.
 */
const SAFETY_REVALIDATE_SECONDS = 60 * 60;

type Raw = Record<string, unknown>;

const text = (value: unknown): string => (typeof value === 'string' ? value.trim() : '');

/** Nilai field lokal pada `locale: 'all'` berbentuk { id, en }. */
const localized = (value: unknown): LocalizedText | undefined => {
    if (!value || typeof value !== 'object') return undefined;
    const raw = value as Raw;
    const id = text(raw.id);
    const en = text(raw.en);
    if (!id && !en) return undefined;
    return { id: id || en, en: en || id };
};

const requiredText = (value: unknown): LocalizedText => localized(value) ?? { id: '', en: '' };

const rows = (value: unknown): Raw[] => (Array.isArray(value) ? (value as Raw[]) : []);

const compact = <T>(items: (T | undefined)[]): T[] => items.filter((item): item is T => item !== undefined);

const normalizeImageUrl = (url: string): string => {
    try {
        const parsed = new URL(url);
        return parsed.hostname.endsWith('.public.blob.vercel-storage.com') ? url : parsed.pathname + parsed.search;
    } catch {
        return url;
    }
};

const toImage = (value: unknown): CmsImage | null => {
    if (!value || typeof value !== 'object') return null;
    const media = value as Partial<Media>;
    if (!media.url) return null;
    return { url: normalizeImageUrl(media.url) };
};

const ICONS = ['computer', 'thumbUp', 'workHistory'] as const;

const loadStatistics = async (): Promise<StatItem[]> => {
    const payload = await getPayload({ config });
    const { docs } = await payload.find({
        collection: 'statistics',
        locale: 'all',
        sort: 'order',
        limit: 50,
        pagination: false,
        overrideAccess: false,
    });
    return docs.map((doc) => {
        const raw = doc as unknown as Raw;
        return {
            id: String(doc.id),
            label: requiredText(raw.label),
            value: doc.value,
            suffix: doc.suffix ?? '',
            description: localized(raw.description),
            icon: ICONS.find((icon) => icon === doc.icon),
        };
    });
};

const loadPricingPackages = async (): Promise<PricingPackage[]> => {
    const payload = await getPayload({ config });
    const { docs } = await payload.find({
        collection: 'pricing-packages',
        locale: 'all',
        sort: 'order',
        limit: 50,
        pagination: false,
        overrideAccess: false,
    });
    return docs.map((doc) => {
        const raw = doc as unknown as Raw;
        return {
            id: String(doc.id),
            name: requiredText(raw.name),
            description: requiredText(raw.description),
            price: doc.price ?? null,
            ctaLabel: requiredText(raw.ctaLabel),
            whatsappMessage: localized(raw.whatsappMessage),
            features: compact(rows(raw.features).map((row) => localized(row.text))),
        };
    });
};

const loadPortfolio = async (): Promise<PortfolioItem[]> => {
    const payload = await getPayload({ config });
    const { docs } = await payload.find({
        collection: 'portfolio',
        locale: 'all',
        sort: 'order',
        depth: 1,
        limit: 200,
        pagination: false,
        overrideAccess: false,
    });

    return compact(
        docs.map((doc): PortfolioItem | undefined => {
            const raw = doc as unknown as Raw;
            const image = toImage(doc.thumbnail);
            if (!image) return undefined; // portofolio tanpa gambar tidak ditampilkan

            const description = requiredText(raw.shortDescription);
            const results = (raw.results ?? {}) as Raw;
            const projectUrl = text(doc.projectUrl);

            return {
                id: String(doc.id),
                slug: doc.slug,
                category: doc.category,
                title: requiredText(raw.title),
                description,
                about: localized(raw.about),
                problem: localized(raw.problem),
                // Kosong = memakai deskripsi singkat (sama seperti tampilan sebelum migrasi).
                solution: localized(raw.solution) ?? description,
                results: compact([localized(results.first), localized(results.second), localized(results.third)]),
                features: compact(rows(raw.features).map((row) => localized(row.text))),
                image,
                projectUrl: /^https?:\/\//.test(projectUrl) ? projectUrl : undefined,
            };
        }),
    );
};

const cached = <T>(fn: () => Promise<T>, key: string, tag: string) =>
    cache(unstable_cache(fn, [key], { tags: [tag], revalidate: SAFETY_REVALIDATE_SECONDS }));

export const getStatistics = cached(loadStatistics, 'cms-statistics', CMS_TAGS.statistics);
export const getPricingPackages = cached(loadPricingPackages, 'cms-pricing-packages', CMS_TAGS.pricing);
export const getPortfolioList = cached(loadPortfolio, 'cms-portfolio', CMS_TAGS.portfolio);

export const getPortfolioBySlug = async (slug: string) =>
    (await getPortfolioList()).find((item) => item.slug === slug);
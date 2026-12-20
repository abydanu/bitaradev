import type { Locale } from '@/app/i18n/config';

/** Teks dwibahasa. Bahasa yang kosong di CMS sudah diisi dengan bahasa Indonesia (fallback). */
export interface LocalizedText {
    id: string;
    en: string;
}

export const pick = (text: LocalizedText | undefined, locale: Locale): string => text?.[locale] || text?.id || '';

export type PortfolioCategory = 'companyProfile' | 'ecommerce' | 'other';

export type StatIcon = 'computer' | 'thumbUp' | 'workHistory';

export interface CmsImage {
    url: string;
}

export interface StatItem {
    id: string;
    label: LocalizedText;
    value: number;
    suffix: string;
    description?: LocalizedText;
    icon?: StatIcon;
}

export interface PricingPackage {
    id: string;
    name: LocalizedText;
    description: LocalizedText;
    /** Harga dalam Rupiah. null berarti harga berdasarkan konsultasi. */
    price: number | null;
    ctaLabel: LocalizedText;
    /** Template pesan WhatsApp: placeholder {name}, {price}, {period}. Kosong = pesan bawaan. */
    whatsappMessage?: LocalizedText;
    features: LocalizedText[];
}

export interface PortfolioItem {
    id: string;
    slug: string;
    category: PortfolioCategory;
    title: LocalizedText;
    description: LocalizedText;
    about?: LocalizedText;
    problem?: LocalizedText;
    solution: LocalizedText;
    /** Hasil terisi saja (maks. 3), sudah berurutan. */
    results: LocalizedText[];
    features: LocalizedText[];
    image: CmsImage;
    /** Hanya URL http(s); proyek tanpa URL publik bernilai undefined. */
    projectUrl?: string;
}
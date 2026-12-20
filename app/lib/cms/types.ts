import type { Locale } from '@/app/i18n/config';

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
    price: number | null;
    ctaLabel: LocalizedText;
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
    results: LocalizedText[];
    features: LocalizedText[];
    image: CmsImage;
    projectUrl?: string;
}
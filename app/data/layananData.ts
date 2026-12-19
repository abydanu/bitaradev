import type { Dictionary } from '@/app/i18n/dictionaries';

export type ServiceKey = keyof Dictionary['services']['items'];

export interface ServiceEntry {
    key: ServiceKey;
    /** Slug portofolio yang relevan sebagai contoh (opsional). */
    exampleSlug?: string;
}

export const layananData: ServiceEntry[] = [
    { key: 'companyProfile', exampleSlug: 'website-kontraktor-bangunan' },
    { key: 'ecommerce' },
    { key: 'mobile' },
    { key: 'seo' },
    { key: 'systems', exampleSlug: 'sistem-pengaduan-masyarakat' },
    { key: 'maintenance' },
];

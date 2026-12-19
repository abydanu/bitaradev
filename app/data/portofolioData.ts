import type { Dictionary } from '@/app/i18n/dictionaries';

export type PortfolioCategory = Exclude<keyof Dictionary['portfolio']['categories'], 'all'>;

export interface PortfolioItem {
    id: number;
    slug: string;
    key: keyof Dictionary['portfolio']['items'];
    category: PortfolioCategory;
    image: string;
    link: string;
}

export const portofolioData: PortfolioItem[] = [
    { id: 1, slug: 'danu-rent-car', key: 'rentCar', category: 'companyProfile', image: '/portofolio/rental-mobil.webp', link: 'https://rental-mobil-danu.vercel.app' },
    { id: 2, slug: 'sistem-pengaduan-masyarakat', key: 'complaints', category: 'other', image: '/portofolio/sipengmas.webp', link: 'https://sistem-pengaduan-masyarakat-bice.vercel.app' },
    { id: 3, slug: 'sistem-manajemen-indibiz-telkom', key: 'indibiz', category: 'other', image: '/portofolio/telkom.webp', link: 'https://indibizrayamadiun.vercel.app' },
    { id: 4, slug: 'website-booking-bus-ad-trans', key: 'busBooking', category: 'companyProfile', image: '/portofolio/booking-bus.webp', link: '#' },
    { id: 5, slug: 'sistem-absensi-karyawan', key: 'attendance', category: 'other', image: '/portofolio/absensi.webp', link: 'https://internal.asadreamland.com' },
    { id: 6, slug: 'website-promosi-perumahan', key: 'housing', category: 'companyProfile', image: '/portofolio/mockup-perumahan.webp', link: 'https://asadreamland.com' },
    { id: 7, slug: 'website-rental-mobil', key: 'rentCar2', category: 'companyProfile', image: '/portofolio/sewa-mobil.webp', link: '#' },
    { id: 8, slug: 'website-klinik-kesehatan', key: 'clinic', category: 'companyProfile', image: '/portofolio/clinic.webp', link: '#' },
    { id: 9, slug: 'website-travel-tour', key: 'travel', category: 'companyProfile', image: '/portofolio/travel.webp', link: '#' },
    { id: 10, slug: 'website-kontraktor-bangunan', key: 'contractor', category: 'companyProfile', image: '/portofolio/jasa-kontraktor.webp', link: '#' },
];

export const IMAGE_SIZE = { width: 1600, height: 1127 } as const;

export const portfolioPath = (slug: string) => `/portofolio/${slug}`;

export const getPortfolioBySlug = (slug: string) => portofolioData.find((item) => item.slug === slug);

export const getProjectUrl = (item: PortfolioItem) => (item.link.startsWith('http') ? item.link : undefined);

export function getRelatedPortfolio(slug: string, limit = 3): PortfolioItem[] {
    const current = getPortfolioBySlug(slug);
    const others = portofolioData.filter((item) => item.slug !== slug);
    return [
        ...others.filter((item) => item.category === current?.category),
        ...others.filter((item) => item.category !== current?.category),
    ].slice(0, limit);
}

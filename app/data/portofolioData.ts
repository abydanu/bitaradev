import type { Dictionary } from '@/app/i18n/dictionaries';

export type PortfolioCategory = Exclude<keyof Dictionary['portfolio']['categories'], 'all'>;

export interface PortfolioItem {
    id: number;
    key: keyof Dictionary['portfolio']['items'];
    category: PortfolioCategory;
    image: string;
    link: string;
}

/** Judul dan deskripsi ada di app/i18n/dictionaries. */
export const portofolioData: PortfolioItem[] = [
    { id: 1, key: 'rentCar', category: 'companyProfile', image: '/portofolio/rental-mobil.png', link: 'https://rental-mobil-danu.vercel.app' },
    { id: 2, key: 'complaints', category: 'other', image: '/portofolio/sipengmas.png', link: 'https://sistem-pengaduan-masyarakat-bice.vercel.app' },
    { id: 3, key: 'indibiz', category: 'other', image: '/portofolio/telkom.png', link: 'https://indibizrayamadiun.vercel.app' },
    { id: 4, key: 'busBooking', category: 'companyProfile', image: '/portofolio/booking-bus.jpeg', link: '#' },
    { id: 5, key: 'attendance', category: 'other', image: '/portofolio/absensi.jpeg', link: 'https://internal.asadreamland.com' },
    { id: 6, key: 'housing', category: 'companyProfile', image: '/portofolio/mockup-perumahan.jpeg', link: 'https://asadreamland.com' },
    { id: 7, key: 'rentCar2', category: 'companyProfile', image: '/portofolio/sewa-mobil.png', link: '#' },
    { id: 8, key: 'clinic', category: 'companyProfile', image: '/portofolio/clinic.png', link: '#' },
    { id: 9, key: 'travel', category: 'companyProfile', image: '/portofolio/travel.png', link: '#' },
    { id: 10, key: 'contractor', category: 'companyProfile', image: '/portofolio/jasa-kontraktor.png', link: '#' },
];

import type { Dictionary } from '@/app/i18n/dictionaries';

export interface PaketTier {
    id: keyof Dictionary['pricing']['packages'];
    /** Harga dalam Rupiah. null berarti harga berdasarkan konsultasi. */
    harga: number | null;
}

/** Nama, deskripsi, fitur, dan teks tombol ada di app/i18n/dictionaries. */
export const paketHarga: PaketTier[] = [
    { id: 'companyProfile', harga: 1_200_000 },
    { id: 'ecommerce', harga: 8_000_000 },
    { id: 'custom', harga: null },
];

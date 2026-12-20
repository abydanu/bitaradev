/**
 * Untuk field dwibahasa: wajib diisi hanya pada bahasa Indonesia (bahasa default).
 * Terjemahan Inggris boleh kosong; website otomatis memakai teks Indonesia sebagai cadangan.
 */
export const requiredInIndonesian = (value: unknown, { req }: { req: { locale?: string | null } }) => {
    if (req.locale && req.locale !== 'id') return true;
    return typeof value === 'string' && value.trim() ? true : 'Wajib diisi (bahasa Indonesia).';
};
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { CollectionConfig } from 'payload';
import { isStaff } from '../access';

const dirname = path.dirname(fileURLToPath(import.meta.url));

export const Media: CollectionConfig = {
    slug: 'media',
    labels: { singular: 'Media', plural: 'Media' },
    admin: { group: 'Konten Website' },
    access: {
        read: () => true,
        create: isStaff,
        update: isStaff,
        delete: isStaff,
    },
    upload: {
        // Hanya dipakai saat development tanpa BLOB_READ_WRITE_TOKEN.
        // Di production file disimpan di Vercel Blob oleh plugin storage (lihat payload.config.ts).
        staticDir: path.resolve(dirname, '../../media'),
        mimeTypes: ['image/*'],
    },
    fields: [
        {
            name: 'alt',
            type: 'text',
            label: 'Teks alternatif',
            admin: { description: 'Deskripsi singkat gambar (opsional, untuk keperluan internal).' },
        },
    ],
};
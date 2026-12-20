import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { CollectionConfig } from 'payload';
import { isStaff } from '../access';

const dirname = path.dirname(fileURLToPath(import.meta.url));

export const Media: CollectionConfig = {
    slug: 'media',
    labels: { singular: 'Galeri', plural: 'Galeri' },
    admin: { group: 'Konten Website' },
    access: {
        read: () => true,
        create: isStaff,
        update: isStaff,
        delete: isStaff,
    },
    upload: {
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
import type { CollectionConfig } from 'payload';
import { requiredInIndonesian } from '../validators';
import { isStaff, readActiveOnly } from '../access';
import { revalidateStatistics, revalidateStatisticsDelete } from '../hooks/revalidate';

export const STAT_ICONS = ['computer', 'thumbUp', 'workHistory'] as const;

export const Statistics: CollectionConfig = {
    slug: 'statistics',
    labels: { singular: 'Statistik', plural: 'Statistik' },
    admin: {
        useAsTitle: 'label',
        defaultColumns: ['label', 'value', 'suffix', 'order', 'active'],
        group: 'Konten Website',
    },
    defaultSort: 'order',
    access: {
        read: readActiveOnly,
        create: isStaff,
        update: isStaff,
        delete: isStaff,
    },
    hooks: {
        afterChange: [revalidateStatistics],
        afterDelete: [revalidateStatisticsDelete],
    },
    fields: [
        {
            name: 'label',
            type: 'text',
            label: 'Judul / Label',
            localized: true,
            validate: requiredInIndonesian,
            admin: { description: 'Contoh: "Proyek Selesai" (ID) / "Projects Delivered" (EN).' },
        },
        {
            name: 'value',
            type: 'number',
            label: 'Nilai (angka)',
            required: true,
            min: 0,
            admin: { description: 'Angka tujuan counter animasi. Contoh: 10, 98, 2.' },
        },
        {
            name: 'suffix',
            type: 'text',
            label: 'Suffix / Satuan',
            admin: { description: 'Opsional. Contoh: "+" atau "%". Kosongkan jika tidak ada.' },
        },
        {
            name: 'description',
            type: 'textarea',
            label: 'Deskripsi singkat',
            localized: true,
            admin: { description: 'Opsional. Tersedia untuk kebutuhan ke depan; belum ditampilkan di desain saat ini.' },
        },
        {
            name: 'icon',
            type: 'select',
            label: 'Ikon',
            options: [
                { label: 'Komputer', value: 'computer' },
                { label: 'Jempol', value: 'thumbUp' },
                { label: 'Riwayat kerja', value: 'workHistory' },
            ],
            admin: { description: 'Kosongkan untuk memakai ikon default berdasarkan urutan.' },
        },
        {
            name: 'order',
            type: 'number',
            label: 'Urutan tampil',
            required: true,
            defaultValue: 0,
            index: true,
            admin: { position: 'sidebar', description: 'Angka kecil tampil lebih dulu.' },
        },
        {
            name: 'active',
            type: 'checkbox',
            label: 'Aktif',
            defaultValue: true,
            index: true,
            admin: { position: 'sidebar', description: 'Nonaktif = tidak tampil di website.' },
        },
    ],
};
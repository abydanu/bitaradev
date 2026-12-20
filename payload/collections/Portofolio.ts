import type { CollectionConfig } from 'payload';
import { requiredInIndonesian } from '../validators';
import { isStaff, readPublishedOnly } from '../access';
import { revalidatePortfolio, revalidatePortfolioDelete } from '../hooks/revalidate';

const slugify = (value: string) =>
    value
        .toLowerCase()
        .normalize('NFKD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');

const resultField = (name: string, label: string) =>
    ({ name, type: 'textarea', label, localized: true }) as const;

export const Portfolio: CollectionConfig = {
    slug: 'portfolio',
    labels: { singular: 'Portofolio', plural: 'Portofolio' },
    admin: {
        useAsTitle: 'title',
        defaultColumns: ['title', 'category', 'order', '_status', 'updatedAt'],
        group: 'Konten Website',
    },
    defaultSort: 'order',
    // Status publikasi: Draft / Published. Publik hanya melihat yang Published.
    versions: { drafts: true, maxPerDoc: 10 },
    access: {
        read: readPublishedOnly,
        create: isStaff,
        update: isStaff,
        delete: isStaff,
    },
    hooks: {
        afterChange: [revalidatePortfolio],
        afterDelete: [revalidatePortfolioDelete],
    },
    fields: [
        {
            type: 'tabs',
            tabs: [
                {
                    label: 'Informasi Utama',
                    fields: [
                        { name: 'title', type: 'text', label: 'Nama proyek', localized: true, validate: requiredInIndonesian },
                        {
                            name: 'thumbnail',
                            type: 'upload',
                            relationTo: 'media',
                            label: 'Gambar utama / thumbnail',
                            required: true,
                            admin: { description: 'Disarankan rasio 1600 × 1127 px (WebP) agar tampilan konsisten.' },
                        },
                        {
                            name: 'shortDescription',
                            type: 'textarea',
                            label: 'Deskripsi singkat',
                            localized: true,
            validate: requiredInIndonesian,
                            admin: { description: 'Tampil di kartu portofolio dan meta description halaman detail.' },
                        },
                        {
                            name: 'about',
                            type: 'textarea',
                            label: 'Tentang proyek (About)',
                            localized: true,
                            admin: { description: 'Opsional. Belum ditampilkan di desain halaman detail saat ini.' },
                        },
                    ],
                },
                {
                    label: 'Studi Kasus',
                    fields: [
                        { name: 'problem', type: 'textarea', label: 'Problem (permasalahan klien)', localized: true },
                        {
                            name: 'solution',
                            type: 'textarea',
                            label: 'Solution (solusi yang diberikan)',
                            localized: true,
                            admin: { description: 'Kosong = memakai Deskripsi singkat.' },
                        },
                        {
                            name: 'results',
                            type: 'group',
                            label: 'Results (hasil yang dicapai)',
                            admin: { description: 'Isi sampai tiga poin. Poin kosong tidak ditampilkan.' },
                            fields: [
                                resultField('first', 'Hasil pertama'),
                                resultField('second', 'Hasil kedua'),
                                resultField('third', 'Hasil ketiga'),
                            ],
                        },
                    ],
                },
                {
                    label: 'Informasi Tambahan',
                    fields: [
                        {
                            name: 'features',
                            type: 'array',
                            label: 'Fitur utama',
                            labels: { singular: 'Fitur', plural: 'Fitur' },
                            fields: [{ name: 'text', type: 'text', label: 'Teks fitur', localized: true, validate: requiredInIndonesian }],
                        },
                        {
                            name: 'projectUrl',
                            type: 'text',
                            label: 'URL proyek',
                            admin: { description: 'Opsional. Harus diawali https:// atau http://. Kosong = tombol "Kunjungi Website" disembunyikan.' },
                            validate: (value: string | null | undefined) =>
                                !value || /^https?:\/\/\S+$/.test(value) ? true : 'URL harus diawali http:// atau https://',
                        },
                    ],
                },
            ],
        },
        {
            name: 'slug',
            type: 'text',
            label: 'Slug (URL)',
            required: true,
            unique: true,
            index: true,
            admin: {
                position: 'sidebar',
                description: 'Alamat halaman: /portofolio/<slug>. Otomatis dari nama proyek jika dikosongkan. Mengubah slug mengubah URL.',
            },
            validate: (value: string | null | undefined) =>
                value && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)
                    ? true
                    : 'Slug hanya boleh huruf kecil, angka, dan tanda hubung.',
            hooks: {
                beforeValidate: [
                    ({ value, siblingData }) => {
                        if (value) return slugify(String(value));
                        return typeof siblingData?.title === 'string' ? slugify(siblingData.title) : value;
                    },
                ],
            },
        },
        {
            name: 'category',
            type: 'select',
            label: 'Kategori',
            required: true,
            defaultValue: 'other',
            options: [
                { label: 'Company Profile', value: 'companyProfile' },
                { label: 'Toko Online (E-Commerce)', value: 'ecommerce' },
                { label: 'Lainnya', value: 'other' },
            ],
            admin: { position: 'sidebar' },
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
    ],
};
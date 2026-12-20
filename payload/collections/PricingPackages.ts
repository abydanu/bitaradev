import type { CollectionConfig } from 'payload';
import { requiredInIndonesian } from '../validators';
import { isStaff, readActiveOnly } from '../access';
import { revalidatePricing, revalidatePricingDelete } from '../hooks/revalidate';

export const PricingPackages: CollectionConfig = {
    slug: 'pricing-packages',
    labels: { singular: 'Paket Harga', plural: 'Paket Harga' },
    admin: {
        useAsTitle: 'name',
        defaultColumns: ['name', 'price', 'order', 'active'],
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
        afterChange: [revalidatePricing],
        afterDelete: [revalidatePricingDelete],
    },
    fields: [
        { name: 'name', type: 'text', label: 'Nama / Judul paket', localized: true, validate: requiredInIndonesian },
        {
            name: 'price',
            type: 'number',
            label: 'Harga (Rupiah)',
            min: 0,
            admin: {
                description: 'Angka saja, tanpa titik. Contoh: 1200000. Kosongkan jika harga berdasarkan konsultasi.',
            },
        },
        { name: 'description', type: 'text', label: 'Deskripsi paket', localized: true, validate: requiredInIndonesian },
        {
            name: 'features',
            type: 'array',
            label: 'Fitur / Benefit',
            labels: { singular: 'Fitur', plural: 'Fitur' },
            fields: [{ name: 'text', type: 'text', label: 'Teks fitur', localized: true, validate: requiredInIndonesian }],
        },
        { name: 'ctaLabel', type: 'text', label: 'Teks tombol (CTA)', localized: true, validate: requiredInIndonesian },
        {
            name: 'whatsappMessage',
            type: 'textarea',
            label: 'Pesan WhatsApp saat tombol ditekan',
            localized: true,
            admin: {
                description:
                    'Placeholder yang tersedia: {name} (nama paket), {price} (harga terformat / "Konsultasi"), {period} ("/ project"). Contoh: Halo, saya tertarik dengan paket *{name}* ({price} {period}). Kosong = pesan bawaan website.',
            },
        },
        {
            name: 'order',
            type: 'number',
            label: 'Urutan tampil',
            required: true,
            defaultValue: 0,
            index: true,
            admin: { position: 'sidebar', description: 'Angka kecil tampil lebih dulu. Kartu ke-2 tampil sebagai kartu unggulan.' },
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
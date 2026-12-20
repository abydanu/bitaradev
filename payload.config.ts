import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { postgresAdapter } from '@payloadcms/db-postgres';
import { lexicalEditor } from '@payloadcms/richtext-lexical';
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob';
import { buildConfig } from 'payload';
import sharp from 'sharp';
import { Media } from './payload/collections/Media';
import { Portfolio } from './payload/collections/Portofolio';
import { PricingPackages } from './payload/collections/PricingPackages';
import { Statistics } from './payload/collections/Statistics';
import { Users } from './payload/collections/Users';

const dirname = path.dirname(fileURLToPath(import.meta.url));

const blobToken = process.env.BLOB_READ_WRITE_TOKEN;

if (process.env.VERCEL && !blobToken) {
    throw new Error('BLOB_READ_WRITE_TOKEN wajib diisi di Vercel agar upload gambar tersimpan permanen.');
}

export default buildConfig({
    secret: process.env.PAYLOAD_SECRET || '',
    admin: {
        user: Users.slug,
        meta: { titleSuffix: '— Bitara Dev CMS' },
        importMap: { baseDir: dirname },
    },
    collections: [Users, Media, Statistics, PricingPackages, Portfolio],
    localization: {
        locales: [
            { label: 'Indonesia', code: 'id' },
            { label: 'English', code: 'en' },
        ],
        defaultLocale: 'id',
        fallback: true,
    },
    editor: lexicalEditor(),
    db: postgresAdapter({
        pool: { connectionString: process.env.DATABASE_URL },
        migrationDir: path.resolve(dirname, 'migrations'),
    }),
    sharp,
    typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
    plugins: [
        vercelBlobStorage({
            enabled: Boolean(blobToken),
            token: blobToken,
            collections: { media: { disablePayloadAccessControl: true } },
            clientUploads: true,
        }),
    ],
});
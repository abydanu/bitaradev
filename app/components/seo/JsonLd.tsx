import { serializeJsonLd } from '@/app/lib/seo';

/** Menanam structured data. Server Component, tidak menambah JavaScript ke klien. */
export default function JsonLd({ data }: { data: unknown }) {
    return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}

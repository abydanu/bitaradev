import { dictionaries } from '@/app/i18n/dictionaries';
import { portfolioPath, type PortfolioItem } from '@/app/data/portofolioData';
import { SITE_URL, absoluteUrl } from './site';

const id = dictionaries.id;

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const serializeJsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');

export const faqGraph = () => ({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${SITE_URL}/#faq`,
    isPartOf: { '@id': WEBSITE_ID },
    mainEntity: id.faq.items.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
});

export const portfolioCopy = (item: PortfolioItem) => ({
    ...id.portfolio.items[item.key],
    categoryLabel: id.portfolio.categories[item.category],
});

const META_DESCRIPTION_MAX = 160;

const truncate = (text: string, max: number) => {
    if (text.length <= max) return text;
    const cut = text.slice(0, max - 1);
    return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,.;:\s]+$/, '')}…`;
};

export const portfolioMetadataText = (item: PortfolioItem) => {
    const copy = portfolioCopy(item);
    return {
        title: `${copy.title} — Studi Kasus ${copy.categoryLabel}`,
        description: truncate(`Studi kasus ${copy.title} oleh Bitara Dev. ${copy.description}`.replace(/\s+/g, ' ').trim(), META_DESCRIPTION_MAX),
    };
};

/** Halaman studi kasus: WebPage + CreativeWork + BreadcrumbList, terhubung lewat @id. */
export const portfolioGraph = (item: PortfolioItem) => {
    const copy = portfolioCopy(item);
    const url = absoluteUrl(portfolioPath(item.slug));
    const workId = `${url}#project`;

    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'WebPage',
                '@id': `${url}#webpage`,
                url,
                name: portfolioMetadataText(item).title,
                isPartOf: { '@id': WEBSITE_ID },
                inLanguage: 'id-ID',
                mainEntity: { '@id': workId },
                breadcrumb: { '@id': `${url}#breadcrumb` },
            },
            {
                '@type': 'CreativeWork',
                '@id': workId,
                name: copy.title,
                description: copy.description,
                url,
                image: absoluteUrl(item.image),
                genre: copy.categoryLabel,
                creator: { '@id': ORGANIZATION_ID },
                publisher: { '@id': ORGANIZATION_ID },
                inLanguage: 'id-ID',
            },
            {
                '@type': 'BreadcrumbList',
                '@id': `${url}#breadcrumb`,
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: id.detail.home, item: `${SITE_URL}/` },
                    { '@type': 'ListItem', position: 2, name: id.detail.portfolio, item: `${SITE_URL}/#portofolio` },
                    { '@type': 'ListItem', position: 3, name: copy.title, item: url },
                ],
            },
        ],
    };
};

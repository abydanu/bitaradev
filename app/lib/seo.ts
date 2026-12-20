import type { Metadata } from 'next';
import { dictionaries } from '@/app/i18n/dictionaries';
import { portfolioPath } from '@/app/lib/cms/portofolio';
import type { PortfolioItem } from '@/app/lib/cms/types';
import { layananData } from '@/app/data/layananData';
import { CONTACT, LOGO, SITE_NAME, SITE_URL, SOCIALS, absoluteUrl } from './site';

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
     title: item.title.id,
    description: item.description.id,
    categoryLabel: id.portfolio.categories[item.category],
});

const META_DESCRIPTION_MAX = 155;

const truncate = (text: string, max: number) => {
    if (text.length <= max) return text;
    const cut = text.slice(0, max - 1);
    return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,.;:\s]+$/, '')}…`;
};

export const portfolioMetadataText = (item: PortfolioItem) => {
    const copy = portfolioCopy(item);
    return {
        title: `${copy.title} — Studi Kasus`,
        description: truncate(`Studi kasus ${copy.title} oleh Bitara Dev. ${copy.description}`.replace(/\s+/g, ' ').trim(), META_DESCRIPTION_MAX),
    };
};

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
                image: absoluteUrl(item.image.url),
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

const INDONESIA = { '@type': 'Country', name: 'Indonesia' } as const;

type OpenGraph = NonNullable<Metadata['openGraph']>;

export const baseOpenGraph: OpenGraph = {
    type: 'website',
    locale: 'id_ID',
    siteName: SITE_NAME,
    title: 'Bitara Dev - Jasa Pembuatan Website & Software Development',
    description:
        'Solusi digital untuk bisnis dan UMKM. Jasa pembuatan website, web application, dan software development dengan layanan online seluruh Indonesia.',
    images: [
        {
            url: '/og-image.png',
            width: 1200,
            height: 630,
            alt: 'Bitara Dev - Website Development dan Digital Solutions',
            type: 'image/png',
        },
    ],
};

const LOGO_ID = `${SITE_URL}/#logo`;

export const siteGraph = () => ({
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'Organization',
            '@id': ORGANIZATION_ID,
            name: SITE_NAME,
            url: `${SITE_URL}/`,
            description:
                'Bitara Dev adalah penyedia layanan website development, web application development, dan digital solutions untuk bisnis, UMKM, serta kebutuhan personal di seluruh Indonesia.',
            logo: {
                '@type': 'ImageObject',
                '@id': LOGO_ID,
                url: absoluteUrl(LOGO.path),
                contentUrl: absoluteUrl(LOGO.path),
                width: LOGO.width,
                height: LOGO.height,
            },
            image: { '@id': LOGO_ID },
            email: CONTACT.email,
            telephone: CONTACT.telephone,
            areaServed: INDONESIA,
            sameAs: SOCIALS.map((social) => social.href),
            contactPoint: {
                '@type': 'ContactPoint',
                telephone: CONTACT.telephone,
                email: CONTACT.email,
                contactType: 'customer service',
                areaServed: 'ID',
                availableLanguage: ['Indonesian'],
            },
        },
        {
            '@type': 'WebSite',
            '@id': WEBSITE_ID,
            url: `${SITE_URL}/`,
            name: SITE_NAME,
            description: id.meta.description,
            publisher: { '@id': ORGANIZATION_ID },
            inLanguage: 'id-ID',
        },
    ],
});

const serviceId = (key: string) => `${SITE_URL}/#service-${key}`;

export const homeGraph = () => ({
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'WebPage',
            '@id': `${SITE_URL}/#webpage`,
            url: `${SITE_URL}/`,
            name: id.meta.title,
            description: id.meta.description,
            isPartOf: { '@id': WEBSITE_ID },
            about: { '@id': ORGANIZATION_ID },
            inLanguage: 'id-ID',
        },
        {
            '@type': 'Service',
            '@id': `${SITE_URL}/#service`,
            name: 'Website Development dan Software Solutions',
            serviceType: ['Website Development', 'Web Application Development', 'Software Development'],
            provider: { '@id': ORGANIZATION_ID },
            areaServed: INDONESIA,
            availableChannel: { '@type': 'ServiceChannel', serviceUrl: `${SITE_URL}/` },
            hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: 'Layanan Bitara Dev',
                itemListElement: layananData.map(({ key }) => ({ '@id': serviceId(key) })),
            },
        },
        ...layananData.map(({ key }) => ({
            '@type': 'Service',
            '@id': serviceId(key),
            name: id.services.items[key].title,
            description: id.services.items[key].desc,
            serviceType: id.services.items[key].title,
            provider: { '@id': ORGANIZATION_ID },
            areaServed: INDONESIA,
        })),
    ],
});
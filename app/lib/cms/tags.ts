export const CMS_TAGS = {
    statistics: 'cms:statistics',
    pricing: 'cms:pricing',
    portfolio: 'cms:portfolio',
} as const;

export type CmsTag = (typeof CMS_TAGS)[keyof typeof CMS_TAGS];
import type { Locale } from './config';

const INTL_LOCALE: Record<Locale, string> = { id: 'id-ID', en: 'en-US' };

export const formatCurrency = (amount: number, locale: Locale) =>
    new Intl.NumberFormat(INTL_LOCALE[locale], {
        style: 'currency',
        currency: 'IDR',
        maximumFractionDigits: 0,
        minimumFractionDigits: 0,
    }).format(amount);

export const formatNumber = (value: number, locale: Locale, options?: Intl.NumberFormatOptions) =>
    new Intl.NumberFormat(INTL_LOCALE[locale], options).format(value);

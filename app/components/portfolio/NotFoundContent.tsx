'use client';

import Link from 'next/link';
import { useLanguage } from '../providers/LanguageProvider';

export default function NotFoundContent({ variant = 'page' }: { variant?: 'page' | 'project' }) {
    const { t } = useLanguage();
    const title = variant === 'project' ? t.detail.notFoundTitle : t.detail.pageNotFoundTitle;
    const description = variant === 'project' ? t.detail.notFoundDesc : t.detail.pageNotFoundDesc;

    return (
        <section className="max-w-3xl mx-auto px-4 py-24 text-center sm:py-32">
            <p className="text-sm font-semibold tracking-widest text-bitara-primary">404</p>
            <h1 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight text-ink text-balance">{title}</h1>
            <p className="mx-auto mt-5 max-w-xl text-ink-soft">{description}</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link href="/" className="inline-flex items-center justify-center rounded-full bg-bitara-so-dark px-6 py-3 font-semibold text-white transition-colors hover:bg-bitara-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bitara-primary focus-visible:ring-offset-2">
                    {t.detail.backHome}
                </Link>
                <Link href="/#portofolio" className="inline-flex items-center justify-center rounded-full border border-line bg-surface/70 px-6 py-3 font-semibold text-ink transition-colors hover:border-bitara-primary/50 hover:text-bitara-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bitara-primary/40">
                    {t.detail.backPortfolio}
                </Link>
            </div>
        </section>
    );
}
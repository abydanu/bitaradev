'use client';

import Image from 'next/image';
import Link from 'next/link';
import CheckCircle from '@mui/icons-material/CheckCircle';
import { IMAGE_SIZE, portfolioPath } from '@/app/lib/cms/portofolio';
import { pick, type PortfolioItem } from '@/app/lib/cms/types';
import { fill, mailtoUrl, whatsappUrl } from '@/app/lib/site';
import { useLanguage } from '../providers/LanguageProvider';

const primaryButton =
    'inline-flex items-center justify-center gap-2 rounded-full bg-bitara-so-dark px-6 py-3 text-sm sm:text-base font-semibold text-white shadow-md transition-colors hover:bg-bitara-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bitara-primary focus-visible:ring-offset-2';
const secondaryButton =
    'inline-flex items-center justify-center gap-2 rounded-full border border-line bg-surface/70 px-6 py-3 text-sm sm:text-base font-semibold text-ink transition-colors hover:border-bitara-primary/50 hover:text-bitara-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bitara-primary/40';

const labelClass = 'text-sm font-medium text-ink-mute';

const hostname = (url: string) => new URL(url).hostname.replace(/^www\./, '');

export default function PortfolioDetail({ item, related }: { item: PortfolioItem; related: PortfolioItem[] }) {
    const { t, locale } = useLanguage();
    const d = t.detail;
    const copy = {
        title: pick(item.title, locale),
        solution: pick(item.solution, locale),
        features: item.features.map((feature) => pick(feature, locale)),
    };
    const description = pick(item.description, locale);
    const projectUrl = item.projectUrl;
    const problem = item.problem ? pick(item.problem, locale) : undefined;
    const results = item.results.map((result) => pick(result, locale));
    const waMessage = fill(d.waMessage, { title: copy.title });

    return (
        <article>
            <header className="max-w-7xl mx-auto px-4 pb-12 pt-8 sm:px-6 sm:pt-12 lg:px-8">
                <nav aria-label={d.breadcrumbLabel} className="mb-8">
                    <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-ink-mute">
                        <li>
                            <Link href="/" className="rounded transition-colors hover:text-bitara-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bitara-primary/40">
                                {d.home}
                            </Link>
                        </li>
                        <li aria-hidden="true">/</li>
                        <li>
                            <Link href="/#portofolio" className="rounded transition-colors hover:text-bitara-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bitara-primary/40">
                                {d.portfolio}
                            </Link>
                        </li>
                        <li aria-hidden="true">/</li>
                        <li aria-current="page" className="font-medium text-ink">
                            {copy.title}
                        </li>
                    </ol>
                </nav>

                <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
                    <div className="lg:col-span-5">
                        <span className="inline-block rounded-full border border-bitara-primary/30 bg-bitara-primary/10 px-3 py-1 text-xs font-semibold text-brand-ink">
                            {t.portfolio.categories[item.category]}
                        </span>
                        <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.1] tracking-[-0.03em] text-ink text-balance">
                            {copy.title}
                        </h1>
                        <p className="mt-5 text-base sm:text-lg leading-relaxed text-ink-soft">{copy.solution}</p>

                        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                            {projectUrl && (
                                <a href={projectUrl} target="_blank" rel="noopener noreferrer" className={primaryButton}>
                                    {d.visit}
                                    <span aria-hidden="true">↗</span>
                                </a>
                            )}
                            <a href={whatsappUrl(waMessage)} target="_blank" rel="noopener noreferrer" className={projectUrl ? secondaryButton : primaryButton}>
                                {d.ctaWhatsapp}
                            </a>
                        </div>
                    </div>

                    <div className="lg:col-span-7">
                        <div className="overflow-hidden rounded-3xl border border-line bg-surface shadow-[0_40px_90px_-40px_rgba(58,171,219,0.55)]">
                            <Image
                                src={item.image.url}
                                alt={fill(d.imageAlt, { title: copy.title })}
                                width={IMAGE_SIZE.width}
                                height={IMAGE_SIZE.height}
                                priority
                                sizes="(min-width: 1024px) 58vw, 100vw"
                                className="h-auto w-full"
                            />
                        </div>
                    </div>
                </div>
            </header>

            <div className="max-w-7xl mx-auto grid gap-12 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
                <div className="space-y-12 lg:col-span-8">
                    {problem && (
                        <section aria-labelledby="studi-kasus-heading">
                            <h2 id="studi-kasus-heading" className={labelClass}>
                                {d.caseStudy}
                            </h2>
                            <p className="mt-3 max-w-3xl text-2xl sm:text-3xl font-medium leading-snug tracking-tight text-ink text-balance">{problem}</p>
                        </section>
                    )}

                    <section aria-labelledby="solusi-heading">
                        <h2 id="solusi-heading" className={labelClass}>
                            {d.solution}
                        </h2>
                        <p className="mt-3 max-w-3xl text-lg sm:text-xl leading-relaxed text-ink">{description}</p>
                        <h3 className="mt-8 text-sm font-medium text-ink-mute">{d.features}</h3>
                        <ul className="mt-4 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                            {copy.features.map((feature) => (
                                <li key={feature} className="flex items-start gap-3 border-t border-line pt-4 text-[15px] font-medium leading-snug text-ink">
                                    <CheckCircle className="mt-px shrink-0 text-bitara-primary" sx={{ fontSize: 20 }} aria-hidden="true" />
                                    {feature}
                                </li>
                            ))}
                        </ul>
                    </section>

                    {results.length > 0 && (
                        <section aria-labelledby="hasil-heading">
                            <h2 id="hasil-heading" className={labelClass}>
                                {d.results}
                            </h2>
                            <ol className="mt-4 space-y-3">
                                {results.map((result, index) => (
                                    <li key={result} className="flex items-center gap-4 rounded-2xl border border-line bg-surface px-5 py-4 text-[15px] sm:text-base text-ink">
                                        <span aria-hidden="true" className="flex size-7 shrink-0 items-center justify-center rounded-full bg-bitara-primary text-xs font-bold text-bitara-so-dark">
                                            {index + 1}
                                        </span>
                                        {result}
                                    </li>
                                ))}
                            </ol>
                        </section>
                    )}
                </div>

                <aside aria-labelledby="info-heading" className="lg:col-span-4">
                    <div className="rounded-3xl border border-line bg-surface p-6 sm:p-8 lg:sticky lg:top-28">
                        <h2 id="info-heading" className="text-lg font-bold text-ink">
                            {d.info}
                        </h2>
                        <dl className="mt-5 divide-y divide-line text-sm">
                            <div className="py-3">
                                <dt className="text-ink-mute">{d.category}</dt>
                                <dd className="mt-1 font-semibold text-ink">{t.portfolio.categories[item.category]}</dd>
                            </div>
                            {projectUrl && (
                                <div className="py-3">
                                    <dt className="text-ink-mute">{d.website}</dt>
                                    <dd className="mt-1 break-all font-semibold">
                                        <a href={projectUrl} target="_blank" rel="noopener noreferrer" className="text-bitara-dark underline decoration-bitara-primary/40 underline-offset-4 hover:decoration-bitara-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bitara-primary/40 dark:text-bitara-primary">
                                            {hostname(projectUrl)}
                                        </a>
                                    </dd>
                                </div>
                            )}
                        </dl>
                    </div>
                </aside>
            </div>

            <section aria-labelledby="cta-heading" className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
                <div className="relative isolate overflow-hidden rounded-3xl bg-bitara-so-dark px-6 py-10 sm:px-12 sm:py-14">
                    <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[55%] -z-10 aspect-square w-[130%] -translate-x-1/2 rounded-full border-t border-bitara-primary/60 bg-linear-to-b from-bitara-primary/30 to-transparent to-15%" />
                    <h2 id="cta-heading" className="max-w-2xl text-2xl sm:text-4xl font-bold leading-tight tracking-tight text-white text-balance">
                        {d.ctaTitle}
                    </h2>
                    <p className="mt-4 max-w-xl text-[15px] sm:text-lg leading-relaxed text-gray-300">{d.ctaDesc}</p>
                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                        <a href={whatsappUrl(waMessage)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-bitara-primary px-6 py-3 font-semibold text-bitara-so-dark transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-bitara-so-dark">
                            {d.ctaWhatsapp}
                            <span aria-hidden="true">↗</span>
                        </a>
                        <a href={mailtoUrl(fill(d.emailSubject, { title: copy.title }))} className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-bitara-so-dark">
                            {d.ctaEmail}
                        </a>
                    </div>
                </div>
            </section>

            <section aria-labelledby="related-heading" className="max-w-7xl mx-auto px-4 pb-20 pt-12 sm:px-6 lg:px-8">
                <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <h2 id="related-heading" className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                            {d.related}
                        </h2>
                        <p className="mt-2 text-ink-soft">{d.relatedDesc}</p>
                    </div>
                    <Link href="/#portofolio" className="text-sm font-semibold text-bitara-dark underline decoration-bitara-primary/40 underline-offset-4 hover:decoration-bitara-primary dark:text-bitara-primary">
                        {d.backPortfolio} →
                    </Link>
                </div>
                <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {related.map((project) => (
                        <li key={project.slug}>
                            <Link
                                href={portfolioPath(project.slug)}
                                className="group block overflow-hidden rounded-2xl border border-line bg-surface transition-shadow hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bitara-primary"
                            >
                                <Image
                                    src={project.image.url}
                                    alt={fill(d.imageAlt, { title: pick(project.title, locale) })}
                                    width={IMAGE_SIZE.width}
                                    height={IMAGE_SIZE.height}
                                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                                    className="h-auto w-full"
                                />
                                <div className="p-5">
                                    <p className="text-xs font-semibold text-bitara-primary">{t.portfolio.categories[project.category]}</p>
                                    <h3 className="mt-1 text-lg font-bold text-ink group-hover:text-bitara-dark">{pick(project.title, locale)}</h3>
                                </div>
                            </Link>
                        </li>
                    ))}
                </ul>
            </section>
        </article>
    );
}

'use client';

import CodeIcon from '@mui/icons-material/Code';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import { formatCurrency, formatNumber } from '@/app/i18n/format';
import { useLanguage } from '../providers/LanguageProvider';

type ShowcaseTab = 'website' | 'ecommerce' | 'webapp';

interface ShowcaseOption {
    id: ShowcaseTab;
    url: string;
}

const SHOWCASE_TABS: ShowcaseOption[] = [
    { id: 'website', url: 'bitaradev.com/company-profile' },
    { id: 'ecommerce', url: 'bitaradev.com/storefront' },
    { id: 'webapp', url: 'bitaradev.com/dashboard' },
];

const WHATSAPP_URL = 'https://wa.me/6283136863620';

const HeroSection = () => {
    const { t, locale } = useLanguage();
    const h = t.hero;
    const [activeTab, setActiveTab] = useState<ShowcaseTab>('website');
    const prefersReducedMotion = useReducedMotion();

    const currentTab = SHOWCASE_TABS.find((tab) => tab.id === activeTab) ?? SHOWCASE_TABS[0];

    return (
        <section className="relative overflow-hidden scroll-mt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-20 lg:pb-24">
                <motion.div
                    className="mx-auto flex max-w-4xl flex-col items-center text-center"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-bitara-primary/20 bg-surface/70 py-1 pl-1 pr-4 backdrop-blur">
                        <span className="flex size-7 items-center justify-center rounded-full bg-bitara-so-dark text-white">
                            <CodeIcon sx={{ fontSize: 16 }} aria-hidden="true" />
                        </span>
                        <span className="text-xs sm:text-sm font-semibold tracking-tight text-brand-ink">{h.badge}</span>
                    </div>

                    <h1 className="text-4xl sm:text-5xl lg:text-[64px] font-bold tracking-[-0.035em] text-ink leading-[1.08] [text-balance]">
                        {h.titleBefore}{' '}
                        <span className="bg-linear-to-r from-bitara-primary via-bitara-primary to-bitara-dark bg-clip-text text-transparent">
                            {h.titleHighlight}
                        </span>{' '}
                        {h.titleAfter}
                    </h1>

                    <p className="mt-6 max-w-2xl text-[15px] sm:text-lg text-ink-soft leading-relaxed [text-pretty]">
                        {h.description}
                    </p>

                    <div className="mt-8 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center">
                        <a
                            href={WHATSAPP_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/btn inline-flex items-center justify-between gap-4 rounded-full bg-bitara-so-dark py-2 pl-7 pr-2 font-semibold text-white shadow-lg overflow-hidden relative shadow-bitara-primary/30 transition-all duration-500 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bitara-primary focus-visible:ring-offset-2"
                        >
                            <span aria-hidden="true" className="absolute inset-y-0 -left-full w-full group-hover/btn:left-full transition-all duration-700 bg-linear-to-r from-transparent via-white/30 to-transparent skew-x-12" />
                            <span className="relative z-10">{h.primaryCta}</span>
                            <span aria-hidden="true" className="flex size-10 items-center justify-center rounded-full bg-bitara-primary transition-transform duration-300 group-hover/btn:-rotate-45">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M5 12h14" />
                                    <path d="m12 5 7 7-7 7" />
                                </svg>
                            </span>
                        </a>
                        <a
                            href="#portofolio"
                            className="inline-flex items-center justify-center rounded-full border border-line bg-surface/70 px-8 py-4 font-semibold text-ink backdrop-blur transition-colors hover:border-bitara-primary/50 hover:text-bitara-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bitara-primary/40"
                        >
                            {h.secondaryCta}
                        </a>
                    </div>

                    <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm font-medium text-ink-soft">
                        {[h.points.pricing, h.points.responsive, h.points.delivery].map((point) => (
                            <li key={point} className="flex items-center gap-2">
                                <span aria-hidden="true" className="size-1.5 rounded-full bg-bitara-primary" />
                                {point}
                            </li>
                        ))}
                    </ul>
                </motion.div>

                <motion.div
                    className="mx-auto mt-14 min-w-0 max-w-4xl"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 32 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: prefersReducedMotion ? 0 : 0.6,
                        ease: [0.16, 1, 0.3, 1],
                        delay: prefersReducedMotion ? 0 : 0.12,
                    }}
                >
                    <div
                        role="tablist"
                        aria-label={h.showcaseLabel}
                        className="mx-auto mb-4 flex w-fit max-w-full gap-1 overflow-x-auto rounded-full border border-line bg-surface/70 p-1 shadow-sm backdrop-blur"
                    >
                        {SHOWCASE_TABS.map((tab) => {
                            const isActive = activeTab === tab.id;
                            return (
                                <button
                                    key={tab.id}
                                    role="tab"
                                    type="button"
                                    aria-selected={isActive}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`shrink-0 whitespace-nowrap rounded-full px-3 sm:px-5 py-2 text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-bitara-primary ${isActive ? 'bg-bitara-so-dark text-white' : 'text-ink-soft hover:text-bitara-primary'
                                        }`}
                                >
                                    {h.tabs[tab.id]}
                                </button>
                            );
                        })}
                    </div>

                    <div className="rounded-[1.75rem] border border-line bg-surface/40 p-2 sm:p-3 shadow-[0_40px_90px_-30px_rgba(58,171,219,0.55)] backdrop-blur-md">
                        <div className="overflow-hidden rounded-2xl border border-line bg-surface">
                            <div className="flex items-center gap-3 border-b border-line px-4 py-3">
                                <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
                                    <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                                    <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
                                </div>
                                <div className="min-w-0 flex-1 truncate rounded-full bg-surface-muted px-3 py-1 text-center text-[11px] sm:text-xs text-ink-mute">
                                    {currentTab.url}
                                </div>
                                <span className="hidden shrink-0 text-[11px] font-semibold text-bitara-primary sm:inline-block">
                                    {h.livePreview}
                                </span>
                            </div>

                            <div className="p-4 sm:p-6 bg-surface-tint min-h-[300px] sm:min-h-80 flex flex-col justify-between">
                                <AnimatePresence mode="wait">
                                    {activeTab === 'website' && (
                                        <motion.div
                                            key="website"
                                            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                                            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                                            className="space-y-4"
                                        >
                                            <div className="bg-surface rounded-xl border border-line p-3 flex items-center justify-between gap-2">
                                                <div className="flex items-center gap-2">
                                                    <span className="w-6 h-6 rounded-lg bg-linear-to-br from-bitara-primary to-bitara-dark shrink-0" />
                                                    <span className="text-xs font-bold text-ink">{h.website.company}</span>
                                                </div>
                                                <div className="hidden sm:flex items-center gap-3 text-[11px] text-ink-mute font-medium">
                                                    <span>{h.website.menu.services}</span>
                                                    <span>{h.website.menu.about}</span>
                                                    <span>{h.website.menu.contact}</span>
                                                </div>
                                                <span className="px-2.5 py-1 rounded-md bg-bitara-primary/10 text-bitara-primary text-[11px] font-semibold">
                                                    {h.website.consult}
                                                </span>
                                            </div>

                                            <div className="rounded-xl bg-linear-to-r from-bitara-primary via-bitara-primary to-bitara-dark p-4 sm:p-5 text-white">
                                                <p className="text-[11px] font-medium text-white/80">
                                                    {h.website.eyebrow}
                                                </p>
                                                <p className="mt-1 text-sm sm:text-base font-bold leading-snug max-w-xs">
                                                    {h.website.headline}
                                                </p>
                                                <div className="mt-3 flex items-center gap-2">
                                                    <span className="px-3 py-1 rounded-md bg-white text-bitara-primary text-[11px] font-semibold">
                                                        {h.website.start}
                                                    </span>
                                                    <span className="px-3 py-1 rounded-md border border-white/30 text-white text-[11px] font-medium">
                                                        {h.website.learn}
                                                    </span>
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                                                {[
                                                    { title: h.website.mobileTitle, desc: h.website.mobileDesc },
                                                    { title: h.website.seoTitle, desc: h.website.seoDesc },
                                                    { title: h.website.waTitle, desc: h.website.waDesc },
                                                ].map((item) => (
                                                    <div
                                                        key={item.title}
                                                        className="bg-surface rounded-xl border border-line p-3"
                                                    >
                                                        <p className="text-xs font-semibold text-ink">{item.title}</p>
                                                        <p className="mt-0.5 text-[11px] text-ink-mute">{item.desc}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        </motion.div>
                                    )}

                                    {activeTab === 'ecommerce' && (
                                        <motion.div
                                            key="ecommerce"
                                            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                                            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                                            className="space-y-4"
                                        >
                                            <div className="bg-surface rounded-xl border border-line p-3 flex items-center justify-between gap-3">
                                                <span className="text-xs font-bold text-ink">{h.store.catalog}</span>
                                                <div className="flex items-center gap-2">
                                                    <span className="px-2.5 py-1 rounded-md bg-surface-muted text-[11px] text-ink-soft font-medium">
                                                        {h.store.allCategories}
                                                    </span>
                                                    <span className="px-2.5 py-1 rounded-md bg-bitara-primary text-white text-[11px] font-semibold tabular-nums">
                                                        {h.store.cart} (2)
                                                    </span>
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-2 gap-3">
                                                {[
                                                    { name: h.store.coffee, price: formatCurrency(145000, locale), tag: h.store.bestSeller },
                                                    { name: h.store.gift, price: formatCurrency(289000, locale), tag: h.store.inStock },
                                                ].map((product) => (
                                                    <div
                                                        key={product.name}
                                                        className="bg-surface rounded-xl border border-line p-3 flex flex-col justify-between"
                                                    >
                                                        <div>
                                                            <div className="h-20 rounded-lg bg-linear-to-br from-surface-tint to-bitara-secondary/20 border border-bitara-primary/10 flex items-center justify-center">
                                                                <span className="text-[11px] font-semibold text-bitara-primary">
                                                                    {product.tag}
                                                                </span>
                                                            </div>
                                                            <p className="mt-2.5 text-xs font-semibold text-ink truncate">
                                                                {product.name}
                                                            </p>
                                                            <p className="mt-0.5 text-xs font-bold text-bitara-primary tabular-nums">
                                                                {product.price}
                                                            </p>
                                                        </div>
                                                        <span className="mt-2.5 block text-center py-1.5 rounded-lg bg-surface-muted text-ink text-[11px] font-semibold">
                                                            {h.store.addToCart}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>

                                            <div className="bg-surface rounded-xl border border-line px-3.5 py-2.5 flex items-center justify-between">
                                                <span className="text-[11px] text-ink-mute">{h.store.checkout}</span>
                                                <span className="text-xs font-bold text-ink tabular-nums">Rp 434.000</span>
                                            </div>
                                        </motion.div>
                                    )}

                                    {activeTab === 'webapp' && (
                                        <motion.div
                                            key="webapp"
                                            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                                            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                                            className="space-y-4"
                                        >
                                            <div className="grid grid-cols-3 gap-2.5">
                                                {[
                                                    { label: h.webapp.visitors, value: formatNumber(12480, locale) },
                                                    { label: h.webapp.conversion, value: `${formatNumber(4.8, locale)}%` },
                                                    { label: h.webapp.speed, value: `${formatNumber(0.6, locale)}s` },
                                                ].map((stat) => (
                                                    <div
                                                        key={stat.label}
                                                        className="bg-surface rounded-xl border border-line p-3"
                                                    >
                                                        <p className="text-[11px] text-ink-mute truncate">{stat.label}</p>
                                                        <p className="mt-1 text-sm sm:text-base font-bold text-ink tabular-nums">
                                                            {stat.value}
                                                        </p>
                                                    </div>
                                                ))}
                                            </div>

                                            <div className="bg-surface rounded-xl border border-line p-4">
                                                <div className="flex items-center justify-between mb-3">
                                                    <div>
                                                        <p className="text-xs font-bold text-ink">{h.webapp.performance}</p>
                                                        <p className="text-[11px] text-ink-mute">{h.webapp.summary}</p>
                                                    </div>
                                                    <span className="text-xs font-bold text-bitara-primary tabular-nums">+38%</span>
                                                </div>

                                                <div className="h-24 flex items-end gap-2 pt-2" aria-hidden="true">
                                                    {[38, 52, 46, 68, 82, 96].map((height, idx) => (
                                                        <div key={idx} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                                                            <div
                                                                className={`w-full rounded-t-md ${idx === 5
                                                                    ? 'bg-linear-to-t from-bitara-primary to-bitara-dark'
                                                                    : 'bg-bitara-primary/20'
                                                                    }`}
                                                                style={{ height: `${height}%` }}
                                                            />
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="bg-surface rounded-xl border border-line px-3.5 py-2.5 flex items-center justify-between">
                                                <span className="text-[11px] font-medium text-ink-soft">
                                                    {h.webapp.integrated}
                                                </span>
                                                <span className="text-[11px] font-semibold text-bitara-primary">
                                                    {h.webapp.ready}
                                                </span>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default HeroSection;
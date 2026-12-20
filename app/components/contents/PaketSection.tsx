'use client';

import { Check, CreditCard } from '@mui/icons-material';
import { fill } from '@/app/lib/site';
import { pick, type PricingPackage } from '@/app/lib/cms/types';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { formatCurrency } from '@/app/i18n/format';
import { useLanguage } from '../providers/LanguageProvider';

const PaketSection = ({ packages }: { packages: PricingPackage[] }) => {
    const prefersReducedMotion = useReducedMotion();
    const { t, locale } = useLanguage();
    const p = t.pricing;

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: prefersReducedMotion ? 0 : 0.1,
                delayChildren: prefersReducedMotion ? 0 : 0.08,
            },
        },
    };

    const cardVariants: Variants = {
        hidden: prefersReducedMotion
            ? { opacity: 0 }
            : { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: prefersReducedMotion ? 0.15 : 0.45,
                ease: [0.16, 1, 0.3, 1],
            },
        },
    };

    const getPrice = (paket: PricingPackage) =>
        paket.price === null ? p.custom : formatCurrency(paket.price, locale);

    const getWhatsAppLink = (paket: PricingPackage) => {
        const phoneNumber = '6283136863620';
        const name = pick(paket.name, locale);
        const template = pick(paket.whatsappMessage, locale);
        const message = template
            ? fill(template, { name, price: getPrice(paket), period: p.period })
            : `${p.whatsappMessage} *${name}* (${getPrice(paket)} ${p.period})`;

        return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    };

    return (
        <section id="harga" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    className="max-w-2xl mx-auto text-center mb-12 sm:mb-14 lg:mb-16"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: prefersReducedMotion ? 0 : 0.45,
                        ease: [0.16, 1, 0.3, 1],
                    }}
                    viewport={{ once: true, amount: 0.2 }}
                >

                    <div className="inline-flex items-center gap-2 rounded-full border border-bitara-primary/20 bg-surface/70 py-1 pl-1 pr-4">
                        <span className="flex size-7 items-center justify-center rounded-full bg-bitara-so-dark text-white">
                            <CreditCard sx={{ fontSize: 15 }} aria-hidden="true" />
                        </span>
                        <span className="text-xs sm:text-sm font-semibold tracking-tight text-brand-ink">{p.badge}</span>
                    </div>

                    <h2 className="mt-5 text-4xl sm:text-5xl font-bold tracking-[-0.035em] text-ink leading-[1.08] [text-balance]">
                        {p.titleBefore}{' '}
                        <span className="bg-linear-to-r from-bitara-primary via-bitara-primary to-bitara-dark bg-clip-text text-transparent">
                            {p.titleHighlight}
                        </span>
                    </h2>

                    <p className="mt-4 text-[15px] sm:text-base lg:text-lg text-ink-soft leading-relaxed">
                        {p.description}
                    </p>
                </motion.div>

                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.08 }}
                >
                    {packages.map((paket, index) => {
                        const featured = index === 1;

                        return (
                            <motion.article
                                key={paket.id}
                                variants={cardVariants}
                                className={`relative flex flex-col h-full rounded-4xl border p-7 sm:p-8 transition-shadow duration-300 ${featured
                                    ? 'border-bitara-so-dark bg-bitara-so-dark shadow-[0_40px_80px_-30px_rgba(58,171,219,0.8)] lg:-my-4 lg:py-12'
                                    : 'border-line bg-surface/75 backdrop-blur shadow-sm hover:shadow-xl hover:shadow-bitara-primary/20'
                                    }`}
                            >
                                <div className={`pb-6 border-b ${featured ? 'border-white/10' : 'border-line'}`}>
                                    <div className={`size-12 rounded-full flex items-center justify-center mb-6 ${featured ? 'bg-bitara-primary text-bitara-so-dark' : 'bg-bitara-primary/10 text-brand-ink'}`}>
                                        {index % 3 === 0 && (
                                            <svg
                                                className="w-6 h-6"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                                aria-hidden="true"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M13 10V3L4 14h7v7l9-11h-7z"
                                                />
                                            </svg>
                                        )}
                                        {index % 3 === 1 && (
                                            <svg
                                                className="w-6 h-6"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                                aria-hidden="true"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                                                />
                                            </svg>
                                        )}
                                        {index % 3 === 2 && (
                                            <svg
                                                className="w-6 h-6"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                                aria-hidden="true"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                                                />
                                            </svg>
                                        )}
                                    </div>

                                    <h3 className={`text-xl sm:text-2xl font-bold tracking-tight ${featured ? 'text-white' : 'text-ink'}`}>
                                        {pick(paket.name, locale)}
                                    </h3>

                                    <p className={`mt-2 text-sm leading-relaxed ${featured ? 'text-gray-300' : 'text-ink-soft'}`}>
                                        {pick(paket.description, locale)}
                                    </p>

                                    <div className="mt-5 flex flex-wrap items-baseline gap-x-1.5 gap-y-1">
                                        <span className={`text-4xl font-bold tracking-[-0.035em] tabular-nums ${featured ? 'text-white' : 'text-ink'}`}>
                                            {getPrice(paket)}
                                        </span>
                                        <span className={`text-sm font-medium ${featured ? 'text-gray-400' : 'text-ink-soft'}`}>
                                            {p.period}
                                        </span>
                                    </div>
                                </div>

                                <div className="py-6 flex-1">
                                    <ul className="space-y-3.5">
                                        {paket.features.map((fitur, fiturIndex) => (
                                            <li
                                                key={fiturIndex}
                                                className="flex items-start gap-3"
                                            >
                                                <span
                                                    className="size-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 bg-bitara-primary/15 text-bitara-primary"
                                                    aria-hidden="true"
                                                >
                                                    <Check sx={{ fontSize: 13 }} />
                                                </span>
                                                <span className={`text-sm leading-relaxed ${featured ? 'text-gray-200' : 'text-ink-soft'}`}>
                                                    {pick(fitur, locale)}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="pt-2 mt-auto">
                                    <a
                                        href={getWhatsAppLink(paket)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`group/btn relative overflow-hidden flex w-full items-center justify-between gap-3 rounded-full py-2 pl-6 pr-2 text-sm sm:text-base font-semibold shadow-md hover:shadow-xl transition-all duration-500 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bitara-primary focus-visible:ring-offset-2 ${featured ? 'bg-bitara-primary text-bitara-so-dark' : 'bg-bitara-so-dark text-white'
                                            }`}
                                    >
                                        <span aria-hidden="true" className="absolute inset-0 -left-full group-hover/btn:left-full transition-all duration-700 bg-linear-to-r from-transparent via-white/30 to-transparent skew-x-12" />
                                        <span className="relative z-10">{pick(paket.ctaLabel, locale)}</span>
                                        <span aria-hidden="true" className={`relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover/btn:rotate-45 ${featured ? 'bg-white text-bitara-so-dark' : 'bg-bitara-primary text-white'}`}>
                                            ↗
                                        </span>
                                    </a>
                                </div>
                            </motion.article>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
};

export default PaketSection;

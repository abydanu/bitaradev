'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Computer, ThumbUp, WorkHistory } from '@mui/icons-material';
import Counter from '@/app/utils/counter';
import { useLanguage } from '../providers/LanguageProvider';

const StatisticSection = () => {
    const prefersReducedMotion = useReducedMotion();
    const { t } = useLanguage();

    const stats = [
        { Icon: Computer, to: 10, suffix: '+', label: t.stats.projects },
        { Icon: ThumbUp, to: 98, suffix: '%', label: t.stats.satisfaction },
        { Icon: WorkHistory, to: 2, suffix: '', label: t.stats.experience },
    ];

    return (
        <section aria-label={t.stats.label} className="relative z-10 my-8 sm:my-12">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    className="relative isolate overflow-hidden rounded-2xl bg-bitara-so-dark shadow-[0_30px_70px_-30px_rgba(58,171,219,0.7)]"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: prefersReducedMotion ? 0 : 0.5,
                        ease: [0.16, 1, 0.3, 1],
                    }}
                    viewport={{ once: true, amount: 0.2 }}
                >
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute left-1/2 top-[55%] -z-10 aspect-square w-[130%] -translate-x-1/2 rounded-full border-t border-bitara-primary/60 bg-linear-to-b from-bitara-primary/30 to-transparent to-15%"
                    />
                    <dl className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-bitara-primary/10">
                        {stats.map(({ Icon, to, suffix, label }) => (
                            <div key={label} className="flex items-center md:justify-center gap-4 sm:gap-5 px-6 py-5 sm:py-6 md:px-8 md:py-8">
                                <dt
                                    className="flex items-center gap-2 text-sm font-medium text-white"
                                    aria-hidden="true"
                                >
                                    <Icon className="text-bitara-primary" fontSize="small" aria-hidden="true" />
                                    {label}
                                </dt>
                                <dd className="text-2xl sm:text-4xl font-bold tracking-tight leading-none tabular-nums text-white">
                                    <Counter to={to} />
                                    <span className="text-bitara-primary">{suffix}</span>
                                </dd>
                            </div>
                        ))}
                    </dl>
                </motion.div>
            </div>
        </section>
    );
};

export default StatisticSection;
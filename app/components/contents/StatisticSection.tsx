'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Computer, ThumbUp, WorkHistory } from '@mui/icons-material';
import Counter from '@/app/utils/counter';
import { pick, type StatIcon, type StatItem } from '@/app/lib/cms/types';
import { useLanguage } from '../providers/LanguageProvider';

const ICONS: Record<StatIcon, typeof Computer> = { computer: Computer, thumbUp: ThumbUp, workHistory: WorkHistory };
const DEFAULT_ICONS: StatIcon[] = ['computer', 'thumbUp', 'workHistory'];

const StatisticSection = ({ items }: { items: StatItem[] }) => {
    const prefersReducedMotion = useReducedMotion();
    const { t, locale } = useLanguage();

    if (items.length === 0) return null;

    const stats = items.map((item, index) => ({
        id: item.id,
        Icon: ICONS[item.icon ?? DEFAULT_ICONS[index % DEFAULT_ICONS.length]],
        to: item.value,
        suffix: item.suffix,
        label: pick(item.label, locale),
    }));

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
                        {stats.map(({ id, Icon, to, suffix, label }) => (
                            <div key={id} className="flex items-center md:justify-center gap-4 sm:gap-5 px-6 py-5 sm:py-6 md:px-8 md:py-8">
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

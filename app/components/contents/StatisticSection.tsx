'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Computer, ThumbUp, WorkHistory } from '@mui/icons-material';
import Counter from '@/app/utils/counter';

const StatisticSection = () => {
    const prefersReducedMotion = useReducedMotion();

    return (
        <section aria-label="Statistik pencapaian Bitara Dev" className="relative z-10 my-8 sm:my-12">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    className="bg-white rounded-2xl border border-bitara-primary/15 shadow-lg shadow-bitara-primary/5 overflow-hidden"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: prefersReducedMotion ? 0 : 0.5,
                        ease: [0.16, 1, 0.3, 1],
                    }}
                    viewport={{ once: true, amount: 0.2 }}
                >
                    <dl className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-bitara-primary/10">
                        <div className="flex items-center md:justify-center gap-4 sm:gap-5 px-6 py-5 sm:py-6 md:px-8 md:py-8">
                            <div
                                className="w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center bg-blue-50 border border-bitara-primary/15 rounded-xl shrink-0"
                                aria-hidden="true"
                            >
                                <Computer className="text-bitara-primary" fontSize="small" />
                            </div>
                            <div className="min-w-0 text-left">
                                <dd className="text-2xl sm:text-4xl font-bold tracking-tight text-bitara-primary leading-none tabular-nums">
                                    <Counter to={10} />
                                    <span className="ml-0.5">+</span>
                                </dd>
                                <dt className="mt-1.5 text-gray-600 text-sm font-medium leading-snug">
                                    Proyek Selesai
                                </dt>
                            </div>
                        </div>

                        <div className="flex items-center md:justify-center gap-4 sm:gap-5 px-6 py-5 sm:py-6 md:px-8 md:py-8">
                            <div
                                className="w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center bg-blue-50 border border-bitara-primary/15 rounded-xl shrink-0"
                                aria-hidden="true"
                            >
                                <ThumbUp className="text-bitara-primary" fontSize="small" />
                            </div>
                            <div className="min-w-0 text-left">
                                <dd className="text-2xl sm:text-4xl font-bold tracking-tight text-bitara-primary leading-none tabular-nums">
                                    <Counter to={98} />
                                    <span className="ml-0.5">%</span>
                                </dd>
                                <dt className="mt-1.5 text-gray-600 text-sm font-medium leading-snug">
                                    Kepuasan Klien
                                </dt>
                            </div>
                        </div>

                        <div className="flex items-center md:justify-center gap-4 sm:gap-5 px-6 py-5 sm:py-6 md:px-8 md:py-8">
                            <div
                                className="w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center bg-blue-50 border border-bitara-primary/15 rounded-xl shrink-0"
                                aria-hidden="true"
                            >
                                <WorkHistory className="text-bitara-primary" fontSize="small" />
                            </div>
                            <div className="min-w-0 text-left">
                                <dd className="text-2xl sm:text-4xl font-bold tracking-tight text-bitara-primary leading-none tabular-nums">
                                    <Counter to={2} />
                                </dd>
                                <dt className="mt-1.5 text-gray-600 text-sm font-medium leading-snug">
                                    Tahun Pengalaman
                                </dt>
                            </div>
                        </div>
                    </dl>
                </motion.div>
            </div>
        </section>
    );
};

export default StatisticSection;
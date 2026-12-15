import React, { useState } from 'react';
import { portofolioData } from '@/app/data/portofolioData';
import PortofolioCard from '../ui/PortofolioCard';
import { motion, AnimatePresence } from 'framer-motion';
import { Work } from '@mui/icons-material';
import type { Dictionary } from '@/app/i18n/dictionaries';
import { useLanguage } from '../providers/LanguageProvider';

type FilterKey = keyof Dictionary['portfolio']['categories'];

const filters: FilterKey[] = ['all', 'companyProfile', 'ecommerce', 'other'];

const PortfolioSection: React.FC = () => {
    const { t } = useLanguage();
    const pf = t.portfolio;
    const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

    const filteredItems = activeFilter === 'all'
        ? portofolioData
        : portofolioData.filter(item => item.category === activeFilter);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2
            }
        }
    };

    const cardVariants = {
        hidden: {
            opacity: 0,
            y: 30,
            scale: 0.95
        },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                type: "spring",
                stiffness: 100,
                damping: 15,
                duration: 0.5
            }
        } as const,
        exit: {
            opacity: 0,
            scale: 0.95,
            transition: {
                duration: 0.3
            }
        } as const
    };

    const filterVariants = {
        hidden: { opacity: 0, y: -10 },
        visible: (index: number) => ({
            opacity: 1,
            y: 0,
            transition: {
                delay: index * 0.1,
                duration: 0.4
            }
        })
    };

    return (
        <div className="px-4 py-24 scroll-mt-11" id='portofolio'>
            <div className="max-w-7xl md:max-w-10/12 mx-auto">
                <motion.div
                    className="mb-10 grid gap-6 lg:grid-cols-12 lg:items-end"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    viewport={{ once: true }}
                >
                    <div className="lg:col-span-7">
                        <div className="inline-flex items-center gap-2 rounded-full border border-bitara-primary/20 bg-surface/70 py-1 pl-1 pr-4">
                            <span className="flex size-7 items-center justify-center rounded-full bg-bitara-so-dark text-white">
                                <Work sx={{ fontSize: 15 }} aria-hidden="true" />
                            </span>
                            <span className="text-xs sm:text-sm font-semibold tracking-tight text-brand-ink">{pf.badge}</span>
                        </div>
                        <h2 className="mt-5 text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-[-0.035em] text-ink leading-[1.08] [text-balance]">
                            <span className="bg-linear-to-r from-bitara-primary via-bitara-primary to-bitara-dark bg-clip-text text-transparent">
                                {pf.titleHighlight}
                            </span>{' '}
                            {pf.titleAfter}
                        </h2>
                    </div>
                    <p className="max-w-md text-[15px] sm:text-lg text-ink-soft leading-relaxed lg:col-span-5 lg:justify-self-end">
                        {pf.description}
                    </p>
                </motion.div>

                <motion.div
                    className="mb-12 border-y border-bitara-primary/15 py-4"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                >
                    <div className="flex flex-wrap gap-2">
                        {filters.map((filter, index) => {
                            const isActive = activeFilter === filter;
                            return (
                                <motion.button
                                    key={filter}
                                    type="button"
                                    custom={index}
                                    variants={filterVariants}
                                    onClick={() => setActiveFilter(filter)}
                                    aria-pressed={isActive}
                                    className={`relative isolate rounded-full border px-4 md:px-5 py-2 md:py-2.5 text-xs md:text-sm font-semibold transition-colors hover:cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bitara-primary ${
                                        isActive ? 'border-transparent text-white' : 'border-line bg-surface/70 text-ink-soft hover:border-bitara-primary/50 hover:text-bitara-primary'
                                    }`}
                                >
                                    {isActive && (
                                        <motion.span
                                            layoutId="portfolio-filter-active"
                                            aria-hidden="true"
                                            className="absolute -inset-px -z-10 rounded-full bg-bitara-so-dark"
                                        />
                                    )}
                                    {pf.categories[filter]}
                                </motion.button>
                            );
                        })}
                    </div>
                </motion.div>

                <motion.div
                    className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                >
                    <AnimatePresence>
                        {filteredItems.map((item) => (
                            <motion.div
                                key={item.id}
                                variants={cardVariants}
                                initial="hidden"
                                animate="visible"
                                exit="exit"
                                className="min-w-0 transition-[translate] duration-300 hover:-translate-y-1.5"
                                layout
                            >
                                <PortofolioCard item={item} />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </div>
    );
};

export default PortfolioSection;
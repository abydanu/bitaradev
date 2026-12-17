import React, { useRef, useState } from 'react';
import { portofolioData } from '@/app/data/portofolioData';
import PortofolioCard from '../ui/PortofolioCard';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Work } from '@mui/icons-material';
import type { Dictionary } from '@/app/i18n/dictionaries';
import { useLanguage } from '../providers/LanguageProvider';

type FilterKey = keyof Dictionary['portfolio']['categories'];

const filters: FilterKey[] = ['all', 'companyProfile', 'ecommerce', 'other'];

const PAGE_SIZE = 6;

type PageItem = number | 'start-gap' | 'end-gap';

function getPageItems(current: number, total: number): PageItem[] {
    if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);
    const items: PageItem[] = [1];
    const from = Math.max(2, current - 1);
    const to = Math.min(total - 1, current + 1);
    if (from > 2) items.push('start-gap');
    for (let p = from; p <= to; p++) items.push(p);
    if (to < total - 1) items.push('end-gap');
    items.push(total);
    return items;
}

const pageButtonBase =
    'flex size-10 items-center justify-center rounded-full border text-sm font-semibold transition-colors hover:cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bitara-primary';
const pageButtonIdle =
    'border-line bg-surface/70 text-ink-soft hover:border-bitara-primary/50 hover:text-bitara-primary disabled:pointer-events-none disabled:opacity-40';

const PortfolioSection: React.FC = () => {
    const { t } = useLanguage();
    const pf = t.portfolio;
    const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
    const [page, setPage] = useState(1);
    const listTopRef = useRef<HTMLDivElement>(null);

    const filteredItems = activeFilter === 'all'
        ? portofolioData
        : portofolioData.filter(item => item.category === activeFilter);

    const totalPages = Math.max(1, Math.ceil(filteredItems.length / PAGE_SIZE));
    const currentPage = Math.min(page, totalPages);
    const startIndex = (currentPage - 1) * PAGE_SIZE;
    const pagedItems = filteredItems.slice(startIndex, startIndex + PAGE_SIZE);

    const handleFilterChange = (filter: FilterKey) => {
        setActiveFilter(filter);
        setPage(1);
    };

    const goToPage = (target: number) => {
        setPage(Math.min(Math.max(target, 1), totalPages));
        // Jika user sudah scroll melewati bar filter, kembalikan ke awal daftar.
        const top = listTopRef.current;
        if (top && top.getBoundingClientRect().top < 0) {
            const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            top.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
        }
    };

    const summary = pf.pagination.summary
        .replace('{from}', String(startIndex + 1))
        .replace('{to}', String(startIndex + pagedItems.length))
        .replace('{total}', String(filteredItems.length));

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
                    ref={listTopRef}
                    className="mb-12 scroll-mt-28 border-y border-bitara-primary/15 py-4"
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
                                    onClick={() => handleFilterChange(filter)}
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

                {/* key berubah saat filter/halaman berganti, sehingga card baru selalu beranimasi masuk */}
                <motion.div
                    key={`${activeFilter}-${currentPage}`}
                    className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                >
                    {pagedItems.map((item) => (
                        <motion.div
                            key={item.id}
                            variants={cardVariants}
                            className="min-w-0 transition-[translate] duration-300 hover:-translate-y-1.5"
                        >
                            <PortofolioCard item={item} />
                        </motion.div>
                    ))}
                </motion.div>

                {totalPages > 1 && (
                    <nav
                        aria-label={pf.pagination.label}
                        className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-between"
                    >
                        <p className="text-sm text-ink-mute" aria-live="polite">{summary}</p>

                        <div className="flex items-center gap-1.5">
                            <button
                                type="button"
                                onClick={() => goToPage(currentPage - 1)}
                                disabled={currentPage === 1}
                                aria-label={pf.pagination.previous}
                                className={`${pageButtonBase} ${pageButtonIdle}`}
                            >
                                <ChevronLeft sx={{ fontSize: 20 }} aria-hidden="true" />
                            </button>

                            {getPageItems(currentPage, totalPages).map((item) => {
                                if (typeof item !== 'number') {
                                    return (
                                        <span key={item} aria-hidden="true" className="flex size-10 items-center justify-center text-ink-mute">
                                            …
                                        </span>
                                    );
                                }
                                const isActive = item === currentPage;
                                return (
                                    <button
                                        key={item}
                                        type="button"
                                        onClick={() => goToPage(item)}
                                        aria-label={pf.pagination.page.replace('{page}', String(item))}
                                        aria-current={isActive ? 'page' : undefined}
                                        className={`${pageButtonBase} relative isolate ${
                                            isActive ? 'border-transparent text-white' : pageButtonIdle
                                        }`}
                                    >
                                        {isActive && (
                                            <motion.span
                                                layoutId="portfolio-page-active"
                                                aria-hidden="true"
                                                className="absolute -inset-px -z-10 rounded-full bg-bitara-so-dark"
                                            />
                                        )}
                                        {item}
                                    </button>
                                );
                            })}

                            <button
                                type="button"
                                onClick={() => goToPage(currentPage + 1)}
                                disabled={currentPage === totalPages}
                                aria-label={pf.pagination.next}
                                className={`${pageButtonBase} ${pageButtonIdle}`}
                            >
                                <ChevronRight sx={{ fontSize: 20 }} aria-hidden="true" />
                            </button>
                        </div>
                    </nav>
                )}
            </div>
        </div>
    );
};

export default PortfolioSection;
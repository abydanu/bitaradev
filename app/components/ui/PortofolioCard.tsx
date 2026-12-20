import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { portfolioPath } from '@/app/lib/cms/portofolio';
import { pick, type PortfolioItem } from '@/app/lib/cms/types';
import { useLanguage } from '../providers/LanguageProvider';

const MotionLink = motion.create(Link);

const PortofolioCard = ({ item }: { item: PortfolioItem }) => {
    const [isHovered, setIsHovered] = useState(false);
    const { t, locale } = useLanguage();
    const title = pick(item.title, locale);
    const description = pick(item.description, locale);

    return (
        <motion.div
            className="group relative rounded-3xl overflow-hidden shadow-xl cursor-pointer h-80 w-full max-w-7xl"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            transition={{ duration: 0.3 }}
        >
            <motion.div
                className="absolute inset-0"
                animate={isHovered ? { scale: 1.1, rotate: 2 } : { scale: 1, rotate: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
            >
                <Image
                    src={item.image.url}
                    alt={`Tampilan proyek ${title}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    loading='eager'
                />
            </motion.div>

            <motion.div
                className="absolute inset-0 bg-linear-to-br from-bitara-dark/45 via-bitara-secondary/25 to-bitara-primary/45 backdrop-blur-xs"
                initial={{ opacity: 0 }}
                animate={{ opacity: isHovered ? 1 : 0 }}
                transition={{ duration: 0.4 }}
            />

            <motion.div
                className="absolute inset-0 flex flex-col justify-between p-8"
                animate={{ opacity: isHovered ? 0 : 1 }}
                transition={{ duration: 0.3 }}
            >
            </motion.div>

            <motion.div
                className="absolute inset-0 flex flex-col justify-between p-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: isHovered ? 1 : 0 }}
                transition={{ duration: 0.3 }}
            >
                <motion.div
                    initial={{ y: -20, opacity: 0 }}
                    animate={isHovered ? { y: 0, opacity: 1 } : { y: -20, opacity: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 }}
                >
                    <span className="inline-block px-2 py-1 bg-bitara-primary/30 backdrop-blur-md rounded-full text-[12px] text-white font-bold border border-bitara-secondary/40">
                        {t.portfolio.categories[item.category]}
                    </span>
                </motion.div>

                <div className="space-y-4">
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={isHovered ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
                        transition={{ duration: 0.4, delay: 0.15 }}
                    >
                        <h3 className="text-xl md:text-2xl font-bold text-white leading-tight inline-block relative">
                            {title}
                            <motion.span
                                className="absolute left-0 -bottom-1 h-1 bg-white rounded-full"
                                initial={{ width: 0 }}
                                animate={isHovered ? { width: '100%' } : { width: 0 }}
                                transition={{ duration: 0.5, delay: 0.1 }}
                            />
                        </h3>
                    </motion.div>

                    <motion.p
                        className="text-white text-sm leading-relaxed line-clamp-3"
                        initial={{ y: 20, opacity: 0 }}
                        animate={isHovered ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
                        transition={{ duration: 0.4, delay: 0.2 }}
                    >
                        {description}
                    </motion.p>

                    <MotionLink
                        className="group/btn relative overflow-hidden flex w-full items-center justify-between gap-3 rounded-full py-2 pl-6 pr-2 bg-bitara-so-dark text-sm sm:text-base font-semibold shadow-md hover:shadow-xl transition-all duration-500 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bitara-primary focus-visible:ring-offset-2"
                        initial={{ y: 20, opacity: 0 }}
                        animate={isHovered ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        href={portfolioPath(item.slug)}
                    >
                        <span aria-hidden="true" className="absolute inset-0 -left-full group-hover/btn:left-full transition-all duration-700 bg-linear-to-r from-transparent via-white/30 to-transparent skew-x-12" />
                        <span className="relative z-10">{t.portfolio.viewDetail}</span>
                        <span aria-hidden="true" className="relative z-10 flex size-9 shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover/btn:rotate-45 text-white bg-bitara-primary">
                            ↗
                        </span>
                    </MotionLink>
                </div>
            </motion.div>
        </motion.div>
    );
};

export default PortofolioCard;

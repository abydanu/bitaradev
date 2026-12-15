'use client';

import { motion, useReducedMotion, type Variants } from 'framer-motion';
import LayananCard from '../ui/LayananCard';
import LanguageIcon from '@mui/icons-material/Language';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import SmartphoneIcon from '@mui/icons-material/Smartphone';
import SearchIcon from '@mui/icons-material/Search';
import StorageIcon from '@mui/icons-material/Storage';
import BuildIcon from '@mui/icons-material/Build';
import { AccessTimeFilled, ElectricBolt, VerifiedUser } from '@mui/icons-material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CallIcon from '@mui/icons-material/Call';
import { useLanguage } from '../providers/LanguageProvider';

const LayananSection = () => {
    const prefersReducedMotion = useReducedMotion();
    const { t } = useLanguage();
    const s = t.services;

    const bottomItems = [
        { icon: <VerifiedUser className="text-bitara-primary text-2xl shrink-0" />, text: s.guarantees.security },
        { icon: <CheckCircleIcon className="text-bitara-primary text-2xl shrink-0" />, text: s.guarantees.quality },
        { icon: <AccessTimeFilled className="text-bitara-primary text-2xl shrink-0" />, text: s.guarantees.onTime },
        { icon: <CallIcon className="text-bitara-primary text-2xl shrink-0" />, text: s.guarantees.support },
    ];

    const services = [
        {
            icon: <LanguageIcon className="text-bitara-primary text-3xl" />,
            title: s.items.companyProfile.title,
            desc: s.items.companyProfile.desc,
        },
        {
            icon: <ShoppingCartIcon className="text-bitara-primary text-3xl" />,
            title: s.items.ecommerce.title,
            desc: s.items.ecommerce.desc,
        },
        {
            icon: <SmartphoneIcon className="text-bitara-primary text-3xl" />,
            title: s.items.mobile.title,
            desc: s.items.mobile.desc,
        },
        {
            icon: <SearchIcon className="text-bitara-primary text-3xl" />,
            title: s.items.seo.title,
            desc: s.items.seo.desc,
        },
        {
            icon: <StorageIcon className="text-bitara-primary text-3xl" />,
            title: s.items.systems.title,
            desc: s.items.systems.desc,
        },
        {
            icon: <BuildIcon className="text-bitara-primary text-3xl" />,
            title: s.items.maintenance.title,
            desc: s.items.maintenance.desc,
        },
    ];

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: prefersReducedMotion ? 0 : 0.08,
                delayChildren: prefersReducedMotion ? 0 : 0.1,
            },
        },
    };

    const cardVariants: Variants = {
        hidden: prefersReducedMotion
            ? { opacity: 0 }
            : { opacity: 0, y: 20, scale: 0.98 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                duration: prefersReducedMotion ? 0.15 : 0.45,
                ease: [0.16, 1, 0.3, 1],
            },
        },
    };

    const bottomItemVariants: Variants = {
        hidden: prefersReducedMotion
            ? { opacity: 0 }
            : { opacity: 0, y: 14 },
        visible: (index: number) => ({
            opacity: 1,
            y: 0,
            transition: {
                delay: prefersReducedMotion ? 0 : index * 0.06,
                duration: prefersReducedMotion ? 0.15 : 0.4,
                ease: [0.16, 1, 0.3, 1],
            },
        }),
    };

    return (
        <section id="layanan" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: prefersReducedMotion ? 0 : 0.45,
                        ease: [0.16, 1, 0.3, 1],
                    }}
                    viewport={{ once: true, amount: 0.2 }}
                    className="mb-12 grid gap-6 lg:mb-16 lg:grid-cols-12 lg:items-end"
                >
                    <div className="lg:col-span-7">
                    <div className="inline-flex items-center gap-2 rounded-full border border-bitara-primary/20 bg-surface/70 py-1 pl-1 pr-4">
                        <span className="flex size-7 items-center justify-center rounded-full bg-bitara-so-dark text-white">
                            <ElectricBolt sx={{ fontSize: 15 }} aria-hidden="true" />
                        </span>
                        <span className="text-xs sm:text-sm font-semibold tracking-tight text-brand-ink">{s.badge}</span>
                    </div>

                    <h2 className="mt-5 text-4xl sm:text-5xl font-bold tracking-[-0.035em] text-ink leading-[1.08] [text-balance]">
                        <span className="bg-linear-to-r from-bitara-primary via-bitara-primary to-bitara-dark bg-clip-text text-transparent">
                            {s.titleHighlight}
                        </span>{' '}
                        {s.titleAfter}
                    </h2>
                    </div>

                    <p className="max-w-md text-[15px] sm:text-lg text-ink-soft leading-relaxed lg:col-span-5 lg:justify-self-end">
                        {s.description}
                    </p>
                </motion.div>

                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.08 }}
                >
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            variants={cardVariants}
                            className="h-full"
                        >
                            <LayananCard
                                icon={service.icon}
                                title={service.title}
                                desc={service.desc}
                            />
                        </motion.div>
                    ))}
                </motion.div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-3xl bg-white/10 sm:grid-cols-2 lg:grid-cols-4"
                >
                    {bottomItems.map((item, index) => (
                        <motion.div
                            key={index}
                            custom={index}
                            variants={bottomItemVariants}
                            className="flex items-center gap-3 bg-bitara-so-dark px-6 py-5"
                        >
                            {item.icon}
                            <span className="text-sm font-medium leading-snug text-white">{item.text}</span>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default LayananSection;
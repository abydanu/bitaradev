'use client';

import { Check, CreditCard } from '@mui/icons-material';
import { paketHarga } from '@/app/data/paketHarga';
import { motion, useReducedMotion, type Variants } from 'framer-motion';

const PaketSection = () => {
    const prefersReducedMotion = useReducedMotion();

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

    const getWhatsAppLink = (paket: (typeof paketHarga)[0]) => {
        const phoneNumber = '6283136863620';
        const message = `Halo, saya tertarik dengan paket *${paket.nama}* (${paket.harga}${paket.periode})`;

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

                    <motion.div
                        className="inline-flex items-center gap-2 bg-blue-50 border border-bitara-primary/15 text-bitara-primary px-3.5 py-1.5 rounded-full text-sm font-medium"
                        animate={{ y: [0, -6, 0] }}
                        transition={{
                            duration: 2,
                            ease: "easeInOut",
                            repeat: Infinity,
                            repeatType: "mirror"
                        }}
                    >
                        <CreditCard fontSize='small' className="shrink-0" aria-hidden="true" />
                        <span className='text-xs sm:text-sm font-semibold tracking-tight text-bitara-5'>Harga Paket Kami</span>
                    </motion.div>

                    <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-gray-900 leading-[1.18] [text-balance]">
                        Solusi Digital untuk{' '}
                        <span className="bg-linear-to-r from-bitara-primary via-bitara-primary to-bitara-dark bg-clip-text text-transparent">
                            Setiap Kebutuhan
                        </span>
                    </h2>

                    <p className="mt-4 text-[15px] sm:text-base lg:text-lg text-gray-600 leading-relaxed">
                        Pilih paket yang sesuai dengan kebutuhan dan anggaran bisnis Anda untuk meningkatkan
                        kehadiran digital Anda dengan hasil terbaik.
                    </p>
                </motion.div>

                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.08 }}
                >
                    {paketHarga.map((paket, index) => (
                        <motion.article
                            key={paket.nama}
                            variants={cardVariants}
                            className="group relative flex flex-col h-full bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm hover:shadow-xl hover:border-bitara-primary/30 transition-all duration-300"
                        >
                            <div className="pb-6 border-b border-gray-200/70">
                                <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-bitara-primary/10 text-bitara-5 mb-5">
                                    {index === 0 && (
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
                                    {index === 1 && (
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
                                    {index === 2 && (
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

                                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-gray-900">
                                    {paket.nama}
                                </h3>

                                <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                                    {paket.deskripsi}
                                </p>

                                <div className="mt-5 flex flex-wrap items-baseline gap-x-1.5 gap-y-1">
                                    <span className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 tabular-nums">
                                        {paket.harga}
                                    </span>
                                    {paket.periode && (
                                        <span className="text-sm font-medium text-gray-600">
                                            {paket.periode}
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div className="py-6 flex-1">
                                <ul className="space-y-3.5">
                                    {paket.fitur.map((fitur, fiturIndex) => (
                                        <li
                                            key={fiturIndex}
                                            className="flex items-start gap-3"
                                        >
                                            <span
                                                className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 bg-green-100 text-green-600"
                                                aria-hidden="true"
                                            >
                                                <Check className="w-3 h-3" />
                                            </span>
                                            <span className="text-gray-700 text-sm leading-relaxed">
                                                {fitur}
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
                                    className="relative overflow-hidden w-full py-3.5 px-6 rounded-xl text-sm sm:text-base font-semibold transition-all duration-200 group/btn shadow-sm hover:shadow-md hover:brightness-105 active:scale-[0.98] bg-linear-to-r from-bitara-primary via-bitara-primary to-bitara-dark text-white flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bitara-primary/40 focus-visible:ring-offset-2"
                                >
                                    <span
                                        aria-hidden="true"
                                        className="absolute inset-0 -left-full group-hover/btn:left-full transition-all duration-700 bg-white/20 skew-x-12"
                                    />
                                    <span className="relative z-10">{paket.textTombol}</span>
                                </a>
                            </div>
                        </motion.article>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default PaketSection;
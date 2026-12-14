'use client';

import CodeIcon from '@mui/icons-material/Code';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useState } from 'react';

type ShowcaseTab = 'website' | 'ecommerce' | 'webapp';

interface ShowcaseOption {
    id: ShowcaseTab;
    label: string;
    url: string;
}

const SHOWCASE_TABS: ShowcaseOption[] = [
    { id: 'website', label: 'Website Bisnis', url: 'bitaradev.com/company-profile' },
    { id: 'ecommerce', label: 'Toko Online', url: 'bitaradev.com/storefront' },
    { id: 'webapp', label: 'Aplikasi Web', url: 'bitaradev.com/dashboard' },
];

const WHATSAPP_URL = 'https://wa.me/6283136863620';

const HeroSection = () => {
    const [activeTab, setActiveTab] = useState<ShowcaseTab>('website');
    const prefersReducedMotion = useReducedMotion();

    const currentTab = SHOWCASE_TABS.find((tab) => tab.id === activeTab) ?? SHOWCASE_TABS[0];

    return (
        <section className="relative overflow-hidden scroll-mt-20">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-full bg-linear-to-b from-blue-50/50 via-transparent to-transparent"
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 sm:pt-14 sm:pb-20 lg:py-24">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 xl:gap-16 items-center">
                    <motion.div
                        className="lg:col-span-6 relative z-10 flex flex-col items-center lg:items-start text-center lg:text-left"
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            duration: prefersReducedMotion ? 0 : 0.5,
                            ease: [0.16, 1, 0.3, 1],
                        }}
                    >
                        <motion.div
                            className="inline-flex items-center gap-2 bg-blue-50 border border-bitara-primary/15 text-bitara-primary px-3.5 py-1.5 rounded-full text-sm font-medium mb-3"
                            animate={{ y: [0, -6, 0] }}
                            transition={{
                                duration: 2,
                                ease: "easeInOut",
                                repeat: Infinity,
                                repeatType: "mirror"
                            }}
                        >
                            <CodeIcon fontSize='small' className="shrink-0" aria-hidden="true" />
                            <span className='text-xs sm:text-sm font-semibold tracking-tight text-bitara-5'>Website Profesional & Cepat</span>
                        </motion.div>

                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-black leading-[1.15] max-w-xl [text-balance]">
                            Wujudkan Impian Digitalmu Lewat{' '}
                            <span className="bg-linear-to-r from-bitara-primary via-bitara-primary to-bitara-dark bg-clip-text text-transparent">
                                Website
                            </span>{' '}
                            yang Terjangkau dan Profesional
                        </h1>

                        <p className="mt-5 text-[15px] sm:text-base lg:text-lg text-gray-600 leading-relaxed max-w-xl">
                            Kami bantu siapa pun dari anak muda hingga orang tua punya website profesional dan mudah digunakan. Dengan harga ramah dan proses cepat, kami wujudkan website dan aplikasi yang berkualitas agar bisnismu tampil percaya diri di dunia digital.
                        </p>

                        <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto">
                            <a
                                href={WHATSAPP_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="relative overflow-hidden inline-flex items-center justify-center gap-2.5 bg-linear-to-r from-bitara-primary via-bitara-primary to-bitara-dark text-white px-7 py-3.5 rounded-xl text-sm sm:text-base font-semibold shadow-md shadow-bitara-primary/20 hover:shadow-lg hover:shadow-bitara-primary/25 hover:brightness-105 active:scale-[0.98] transition-all duration-200 group/btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bitara-primary/40 focus-visible:ring-offset-2"
                            >
                                <span
                                    aria-hidden="true"
                                    className="absolute inset-0 -left-full group-hover/btn:left-full transition-all duration-700 bg-linear-to-r from-transparent via-white/30 to-transparent skew-x-12"
                                />
                                <span className="relative z-10">Pesan Sekarang</span>
                                <svg
                                    width="18"
                                    height="18"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                    className="relative z-10 transition-transform duration-200 group-hover/btn:translate-x-0.5"
                                >
                                    <path d="M5 12h14" />
                                    <path d="m12 5 7 7-7 7" />
                                </svg>
                            </a>

                            <a
                                href="#portofolio"
                                className="inline-flex items-center justify-center gap-2 bg-white text-gray-900 px-7 py-3.5 rounded-xl text-sm sm:text-base font-semibold border border-gray-200 hover:border-bitara-primary/40 hover:text-bitara-primary hover:bg-blue-50/50 active:scale-[0.98] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bitara-primary/40 focus-visible:ring-offset-2"
                            >
                                <span>Lihat Proyek</span>
                            </a>
                        </div>

                        <div className="mt-8 pt-6 border-t border-gray-200/80 flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2 text-xs sm:text-sm text-gray-500 font-medium">
                            <span>Harga Transparan</span>
                            <span aria-hidden="true" className="text-gray-200">·</span>
                            <span>Desain Responsif</span>
                            <span aria-hidden="true" className="text-gray-200">·</span>
                            <span>Pengerjaan Cepat &amp; Terarah</span>
                        </div>
                    </motion.div>

                    <motion.div
                        className="lg:col-span-6 relative z-0 min-w-0"
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            duration: prefersReducedMotion ? 0 : 0.55,
                            ease: [0.16, 1, 0.3, 1],
                            delay: prefersReducedMotion ? 0 : 0.12,
                        }}
                    >
                        <div className="bg-white rounded-2xl shadow-xl shadow-gray-900/5 border border-gray-200 overflow-hidden">
                            <div className="bg-gray-100/80 px-4 py-3 flex items-center justify-between gap-3 border-b border-gray-200">
                                <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                                    <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                                    <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
                                </div>

                                <div className="flex-1 min-w-0 bg-white border border-gray-200/80 rounded-lg px-3 py-1 text-[11px] sm:text-xs text-gray-500 truncate text-center">
                                    {currentTab.url}
                                </div>

                                <span className="hidden sm:inline-block text-[11px] font-semibold text-bitara-primary shrink-0">
                                    Live Preview
                                </span>
                            </div>

                            <div
                                role="tablist"
                                aria-label="Contoh produk digital Bitara Dev"
                                className="px-4 sm:px-5 pt-3.5 pb-3 border-b border-gray-100 bg-white flex items-center gap-1.5 overflow-x-auto"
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
                                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bitara-primary/40 ${isActive
                                                    ? 'bg-bitara-primary text-white shadow-xs'
                                                    : 'bg-gray-100/80 text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                                                }`}
                                        >
                                            {tab.label}
                                        </button>
                                    );
                                })}
                            </div>

                            <div className="p-4 sm:p-6 bg-blue-50/40 min-h-[300px] sm:min-h-80 flex flex-col justify-between">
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
                                            <div className="bg-white rounded-xl border border-gray-200/80 p-3 flex items-center justify-between gap-2">
                                                <div className="flex items-center gap-2">
                                                    <span className="w-6 h-6 rounded-lg bg-linear-to-br from-bitara-primary to-bitara-dark shrink-0" />
                                                    <span className="text-xs font-bold text-gray-900">Your Company</span>
                                                </div>
                                                <div className="hidden sm:flex items-center gap-3 text-[11px] text-gray-500 font-medium">
                                                    <span>Layanan</span>
                                                    <span>Tentang</span>
                                                    <span>Kontak</span>
                                                </div>
                                                <span className="px-2.5 py-1 rounded-md bg-bitara-primary/10 text-bitara-primary text-[11px] font-semibold">
                                                    Konsultasi
                                                </span>
                                            </div>

                                            <div className="rounded-xl bg-linear-to-r from-bitara-primary via-bitara-primary to-bitara-dark p-4 sm:p-5 text-white">
                                                <p className="text-[11px] font-medium text-white/80">
                                                    Solusi Bisnis Modern
                                                </p>
                                                <p className="mt-1 text-sm sm:text-base font-bold leading-snug max-w-xs">
                                                    Tingkatkan Kredibilitas Brand Anda Secara Online
                                                </p>
                                                <div className="mt-3 flex items-center gap-2">
                                                    <span className="px-3 py-1 rounded-md bg-white text-bitara-primary text-[11px] font-semibold">
                                                        Mulai Sekarang
                                                    </span>
                                                    <span className="px-3 py-1 rounded-md border border-white/30 text-white text-[11px] font-medium">
                                                        Pelajari
                                                    </span>
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                                                {[
                                                    { title: 'Mobile Ready', desc: 'Rapi di semua layar' },
                                                    { title: 'SEO Friendly', desc: 'Mudah ditemukan' },
                                                    { title: 'Integrasi WA', desc: 'Order lebih cepat' },
                                                ].map((item) => (
                                                    <div
                                                        key={item.title}
                                                        className="bg-white rounded-xl border border-gray-200/80 p-3"
                                                    >
                                                        <p className="text-xs font-semibold text-gray-900">{item.title}</p>
                                                        <p className="mt-0.5 text-[11px] text-gray-500">{item.desc}</p>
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
                                            <div className="bg-white rounded-xl border border-gray-200/80 p-3 flex items-center justify-between gap-3">
                                                <span className="text-xs font-bold text-gray-900">Katalog Produk</span>
                                                <div className="flex items-center gap-2">
                                                    <span className="px-2.5 py-1 rounded-md bg-gray-100 text-[11px] text-gray-600 font-medium">
                                                        Semua Kategori
                                                    </span>
                                                    <span className="px-2.5 py-1 rounded-md bg-bitara-primary text-white text-[11px] font-semibold tabular-nums">
                                                        Keranjang (2)
                                                    </span>
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-2 gap-3">
                                                {[
                                                    { name: 'Paket Kopi Artisan', price: 'Rp 145.000', tag: 'Terlaris' },
                                                    { name: 'Gift Box Premium', price: 'Rp 289.000', tag: 'Stok Tersedia' },
                                                ].map((product) => (
                                                    <div
                                                        key={product.name}
                                                        className="bg-white rounded-xl border border-gray-200/80 p-3 flex flex-col justify-between"
                                                    >
                                                        <div>
                                                            <div className="h-20 rounded-lg bg-linear-to-br from-blue-50 to-bitara-secondary/20 border border-bitara-primary/10 flex items-center justify-center">
                                                                <span className="text-[11px] font-semibold text-bitara-primary">
                                                                    {product.tag}
                                                                </span>
                                                            </div>
                                                            <p className="mt-2.5 text-xs font-semibold text-gray-900 truncate">
                                                                {product.name}
                                                            </p>
                                                            <p className="mt-0.5 text-xs font-bold text-bitara-primary tabular-nums">
                                                                {product.price}
                                                            </p>
                                                        </div>
                                                        <span className="mt-2.5 block text-center py-1.5 rounded-lg bg-gray-100 text-gray-900 text-[11px] font-semibold">
                                                            + Tambah ke Keranjang
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>

                                            <div className="bg-white rounded-xl border border-gray-200/80 px-3.5 py-2.5 flex items-center justify-between">
                                                <span className="text-[11px] text-gray-500">Pembayaran otomatis &amp; resi instan</span>
                                                <span className="text-xs font-bold text-gray-900 tabular-nums">Rp 434.000</span>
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
                                                    { label: 'Pengunjung', value: '12.480' },
                                                    { label: 'Konversi', value: '4.8%' },
                                                    { label: 'Kecepatan', value: '0.6s' },
                                                ].map((stat) => (
                                                    <div
                                                        key={stat.label}
                                                        className="bg-white rounded-xl border border-gray-200/80 p-3"
                                                    >
                                                        <p className="text-[11px] text-gray-500 truncate">{stat.label}</p>
                                                        <p className="mt-1 text-sm sm:text-base font-bold text-gray-900 tabular-nums">
                                                            {stat.value}
                                                        </p>
                                                    </div>
                                                ))}
                                            </div>

                                            <div className="bg-white rounded-xl border border-gray-200/80 p-4">
                                                <div className="flex items-center justify-between mb-3">
                                                    <div>
                                                        <p className="text-xs font-bold text-gray-900">Performa &amp; Pertumbuhan</p>
                                                        <p className="text-[11px] text-gray-500">Ringkasan aktivitas 6 bulan terakhir</p>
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

                                            <div className="bg-white rounded-xl border border-gray-200/80 px-3.5 py-2.5 flex items-center justify-between">
                                                <span className="text-[11px] font-medium text-gray-600">
                                                    Sistem terintegrasi database &amp; API
                                                </span>
                                                <span className="text-[11px] font-semibold text-bitara-primary">
                                                    Siap Pakai
                                                </span>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
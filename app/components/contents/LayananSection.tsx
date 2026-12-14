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

const LayananSection = () => {
    const prefersReducedMotion = useReducedMotion();

    const bottomItems = [
        { icon: <VerifiedUser className="text-bitara-primary text-2xl shrink-0" />, text: 'Jaminan Keamanan' },
        { icon: <CheckCircleIcon className="text-bitara-primary text-2xl shrink-0" />, text: 'Garansi Kualitas' },
        { icon: <AccessTimeFilled className="text-bitara-primary text-2xl shrink-0" />, text: 'Pengerjaan Tepat Waktu' },
        { icon: <CallIcon className="text-bitara-primary text-2xl shrink-0" />, text: 'Dukungan 24/7' },
    ];

    const services = [
        {
            icon: <LanguageIcon className="text-bitara-primary text-3xl" />,
            title: 'Website Company Profile',
            desc: 'Website profesional untuk memperkenalkan bisnis Anda kepada dunia. Ideal untuk UMKM dan perusahaan yang ingin tampil elegan.',
        },
        {
            icon: <ShoppingCartIcon className="text-bitara-primary text-3xl" />,
            title: 'Toko Online (E-Commerce)',
            desc: 'Bangun toko online lengkap dengan sistem pembayaran terintegrasi, termasuk QRIS, transfer bank, dan berbagai metode lain.',
        },
        {
            icon: <SmartphoneIcon className="text-bitara-primary text-3xl" />,
            title: 'Aplikasi Mobile Android & iOS',
            desc: 'Aplikasi user-friendly untuk menjangkau pelanggan lewat smartphone. Dibuat khusus sesuai kebutuhan bisnis Anda.',
        },
        {
            icon: <SearchIcon className="text-bitara-primary text-3xl" />,
            title: 'Optimasi SEO',
            desc: 'Naikkan peringkat website Anda di Google dengan strategi SEO yang terfokus pada kata kunci dan target pasar Indonesia.',
        },
        {
            icon: <StorageIcon className="text-bitara-primary text-3xl" />,
            title: 'Pengembangan Sistem Informasi',
            desc: 'Bangun sistem informasi custom untuk manajemen bisnis Anda — dari HR, CRM, hingga ERP skala kecil dan menengah.',
        },
        {
            icon: <BuildIcon className="text-bitara-primary text-3xl" />,
            title: 'Jasa Maintenance Website',
            desc: 'Kami bantu merawat website agar tetap cepat, aman, dan selalu up-to-date dengan teknologi terbaru.',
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
                    className="max-w-2xl mx-auto text-center mb-12 sm:mb-14 lg:mb-16"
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
                        <ElectricBolt fontSize='small' className="shrink-0" aria-hidden="true" />
                        <span className='text-xs sm:text-sm font-semibold tracking-tight text-bitara-5'>Layanan Kami</span>
                    </motion.div>

                    <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-gray-900 leading-[1.18] [text-balance]">
                        <span className="bg-linear-to-r from-bitara-primary via-bitara-primary to-bitara-dark bg-clip-text text-transparent">
                            Solusi Digital
                        </span>{' '}
                        Premium untuk Bisnis Anda
                    </h2>

                    <p className="mt-4 text-[15px] sm:text-base lg:text-lg text-gray-600 leading-relaxed">
                        Kami menyediakan berbagai layanan digital inovatif dan berkualitas tinggi
                        untuk membantu bisnis Anda berkembang dan sukses di era digital.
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
                            key={service.title || index}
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
                    className="mt-12 lg:mt-14 pt-10 lg:pt-12 border-t border-gray-200/70"
                >
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 lg:gap-5">
                        {bottomItems.map((item, index) => (
                            <motion.div
                                key={item.text || index}
                                custom={index}
                                variants={bottomItemVariants}
                                className="flex items-center gap-3.5 bg-white border px-5 py-3.5 sm:py-4 rounded-xl shadow-sm text-left"
                                style={{ borderColor: 'rgba(0, 119, 255, 0.15)' }}
                            >
                                {item.icon}
                                <span className="text-gray-700 font-medium text-sm leading-snug">
                                    {item.text}
                                </span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default LayananSection;
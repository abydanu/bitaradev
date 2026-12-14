import {
    Email,
    Phone,
    Code,
    DesignServices,
    ShoppingCart,
    PhoneIphone
} from '@mui/icons-material';
import Image from 'next/image';

const services = [
    { label: 'Desain Web', Icon: DesignServices },
    { label: 'Pengembangan Web', Icon: Code },
    { label: 'Pengembangan Aplikasi', Icon: PhoneIphone },
    { label: 'E-Commerce', Icon: ShoppingCart },
];

const contacts = [
    { label: 'Email', value: 'bitaradev@gmail.com', href: 'mailto:bitaradev@gmail.com', Icon: Email },
    { label: 'WhatsApp', value: '+62 831 3686 3620', href: 'https://wa.me/6283136863620', Icon: Phone },
];

const payments = [
    { alt: 'BRI', src: 'https://upload.wikimedia.org/wikipedia/commons/f/f5/BANK_BRI_logo_%28vertical%29.svg' },
    { alt: 'BCA', src: 'https://upload.wikimedia.org/wikipedia/commons/5/5c/Bank_Central_Asia.svg' },
    { alt: 'Mandiri', src: 'https://upload.wikimedia.org/wikipedia/commons/a/ad/Bank_Mandiri_logo_2016.svg' },
    { alt: 'QRIS', src: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/QRIS_Logo.svg' },
    { alt: 'Dana', src: 'https://upload.wikimedia.org/wikipedia/commons/7/72/Logo_dana_blue.svg' },
    { alt: 'Gopay', src: 'https://upload.wikimedia.org/wikipedia/commons/6/65/Gopay_logo_%282019%29.svg' },
];

const socials = [
    {
        label: 'TikTok',
        href: 'https://tiktok.com/@bitara.dev',
        path: 'M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z',
    },
    {
        label: 'Instagram',
        href: 'https://instagram.com/bitara.dev',
        path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z',
    },
    {
        label: 'Facebook',
        href: 'https://www.facebook.com/profile.php?id=61583968942990',
        path: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z',
    },
];

const Footer = () => {
    return (
        <footer className="relative isolate overflow-hidden rounded-t-4xl md:rounded-t-[3rem] bg-linear-to-tl from-bitara-so-dark to-bitara-5 text-gray-300">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-24 -z-10 aspect-square w-[max(160%,64rem)] -translate-x-1/2 rounded-full border-t border-bitara-primary/40 bg-linear-to-b from-bitara-primary/15 to-transparent to-20%"
            />

            <div className="max-w-7xl md:max-w-9/12 mx-auto px-6 pt-16 md:pt-20">
                <div className="flex flex-col items-start gap-8 pb-16 lg:flex-row lg:items-end lg:justify-between">
                    <h2 className="max-w-xl text-3xl md:text-5xl font-bold leading-tight tracking-tight text-white">
                        Punya ide? <span className="text-bitara-primary">Mari kita wujudkan.</span>
                    </h2>
                    <a
                        href="https://wa.me/6283136863620"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex shrink-0 items-center gap-4 rounded-full bg-bitara-primary py-2 pl-6 pr-2 font-semibold text-bitara-so-dark"
                    >
                        Mulai Konsultasi
                        <span aria-hidden="true" className="flex size-10 items-center justify-center rounded-full bg-white transition-transform group-hover:rotate-45">
                            ↗
                        </span>
                    </a>
                </div>

                <div className="grid grid-cols-1 gap-12 border-t border-white/10 py-14 lg:grid-cols-12">
                    <div className="lg:col-span-5">
                        <div className="flex items-center gap-2 mb-4">
                            <Image src="/logo.png" width={30} height={30} alt="logo" />
                            <h3 className="text-xl font-bold text-white">
                                Bitara<span className="text-bitara-primary">Dev</span>
                            </h3>
                        </div>
                        <p className="max-w-sm text-sm leading-relaxed text-gray-400">
                            Bitara Dev adalah agensi digital premier yang berfokus pada pembuatan solusi web yang kreatif dan efektif untuk membantu bisnis Anda tumbuh dan berkembang di era digital.
                        </p>
                    </div>

                    <div className="lg:col-span-3">
                        <h4 className="mb-5 text-sm font-semibold text-white">Layanan Kami</h4>
                        <ul className="space-y-3">
                            {services.map(({ label, Icon }) => (
                                <li key={label} className="flex items-center gap-3 text-sm text-gray-400">
                                    <Icon className="text-blue-400" fontSize="small" />
                                    {label}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="lg:col-span-4">
                        <h4 className="mb-2 text-sm font-semibold text-white">Hubungi Kami</h4>
                        <ul className="divide-y divide-white/10">
                            {contacts.map(({ label, value, href, Icon }) => (
                                <li key={label}>
                                    <a href={href} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 py-4">
                                        <Icon className="shrink-0 text-blue-400" fontSize="small" />
                                        <span className="min-w-0 flex-1">
                                            <span className="block text-xs text-gray-500">{label}</span>
                                            <span className="block break-all text-gray-300 transition-colors group-hover:text-blue-400">{value}</span>
                                        </span>
                                        <span aria-hidden="true" className="text-gray-500 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="flex flex-col gap-4 border-t border-white/10 py-8 md:flex-row md:items-center md:justify-between">
                    <p className="text-sm font-semibold text-bitara-primary">Mendukung Pembayaran</p>
                    <ul className="flex flex-wrap gap-2">
                        {payments.map(({ alt, src }) => (
                            <li key={alt} className="flex h-11 w-16 items-center justify-center rounded-lg bg-white px-2">
                                <Image src={src} alt={alt} width={48} height={28} className="h-7 w-12 object-contain" />
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-8 md:flex-row">
                    <p className="text-sm text-gray-500">
                        © {new Date().getFullYear()} Bitara Dev. All Rights Reserved.
                    </p>
                    <div className="flex gap-3">
                        {socials.map(({ label, href, path }) => (
                            <a
                                key={label}
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={label}
                                className="flex size-10 items-center justify-center rounded-full bg-[#1a2332] transition-colors hover:bg-blue-500"
                            >
                                <svg className="size-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path d={path} />
                                </svg>
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            <p
                aria-hidden="true"
                className="pointer-events-none select-none whitespace-nowrap bg-linear-to-b from-bitara-primary/35 to-transparent bg-clip-text text-center text-[17vw] font-black leading-[0.8] tracking-tighter text-transparent"
            >
                BitaraDev
            </p>
        </footer>
    );
};

export default Footer;
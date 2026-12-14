'use client';

import Image from 'next/image';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useState, useEffect, useRef, useCallback } from 'react';

interface NavLink {
    label: string;
    href: string;
}

const links: NavLink[] = [
    { label: 'Beranda', href: '#' },
    { label: 'Layanan', href: '#layanan' },
    { label: 'Harga', href: '#harga' },
    { label: 'Portofolio', href: '#portofolio' },
    { label: 'Alur Kerja', href: '#alur-kerja' },
    { label: 'Testimoni', href: '#testimoni' },
];

const primaryBottomLinks: NavLink[] = links.slice(0, 4);
const sheetLinks: NavLink[] = links.slice(4);
const WHATSAPP_URL = 'https://wa.me/6283136863620';

const NavIcon = ({ href, active }: { href: string; active: boolean }) => {
    const strokeWidth = active ? 2.2 : 1.8;

    switch (href) {
        case '#':
            return (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 10.5 12 3l9 7.5" />
                    <path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5" />
                </svg>
            );
        case '#layanan':
            return (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="3" width="7" height="7" rx="1.5" />
                    <rect x="14" y="3" width="7" height="7" rx="1.5" />
                    <rect x="3" y="14" width="7" height="7" rx="1.5" />
                    <rect x="14" y="14" width="7" height="7" rx="1.5" />
                </svg>
            );
        case '#harga':
            return (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 2H4a2 2 0 0 0-2 2v8l9.5 9.5a2 2 0 0 0 2.8 0l7.2-7.2a2 2 0 0 0 0-2.8L12 2Z" />
                    <circle cx="7.5" cy="7.5" r="1.5" />
                </svg>
            );
        case '#portofolio':
            return (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="2" y="7" width="20" height="14" rx="2" />
                    <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                    <path d="M2 13h20" />
                </svg>
            );
        case '#alur-kerja':
            return (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="6" cy="6" r="3" />
                    <circle cx="18" cy="18" r="3" />
                    <path d="M6 9v3a3 3 0 0 0 3 3h6a3 3 0 0 1 3 3" />
                </svg>
            );
        case '#testimoni':
            return (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
            );
        default:
            return null;
    }
};

const Navbar = () => {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeHref, setActiveHref] = useState('#');

    const prefersReducedMotion = useReducedMotion();
    const moreButtonRef = useRef<HTMLButtonElement>(null);
    const closeButtonRef = useRef<HTMLButtonElement>(null);

    const handleLinkClick = useCallback((href?: string) => {
        if (href) {
            setActiveHref(href);
        }
        setOpen(false);
    }, []);

    const updateActiveSection = useCallback(() => {
        const scrollY = window.scrollY;
        setScrolled(scrollY > 20);

        if (scrollY < 80) {
            setActiveHref('#');
            return;
        }

        const sectionLinks = links.filter((item) => item.href.startsWith('#') && item.href.length > 1);
        let currentActive = '#';

        for (const item of sectionLinks) {
            const target = document.getElementById(item.href.slice(1));
            if (target) {
                const rect = target.getBoundingClientRect();
                if (rect.top <= 140) {
                    currentActive = item.href;
                }
            }
        }

        setActiveHref(currentActive);
    }, []);

    useEffect(() => {
        let ticking = false;

        const handleScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    updateActiveSection();
                    ticking = false;
                });
                ticking = true;
            }
        };

        const handleHashChange = () => {
            const hash = window.location.hash || '#';
            if (links.some((item) => item.href === hash)) {
                setActiveHref(hash);
            }
        };

        const initialFrame = window.requestAnimationFrame(() => {
            updateActiveSection();
            handleHashChange();
        });

        window.addEventListener('scroll', handleScroll, { passive: true });
        window.addEventListener('hashchange', handleHashChange);

        return () => {
            window.cancelAnimationFrame(initialFrame);
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('hashchange', handleHashChange);
        };
    }, [updateActiveSection]);

    useEffect(() => {
        if (open) {
            document.body.style.overflow = 'hidden';
            const focusTimer = window.setTimeout(() => {
                closeButtonRef.current?.focus();
            }, 50);

            const handleKeyDown = (event: KeyboardEvent) => {
                if (event.key === 'Escape') {
                    setOpen(false);
                    moreButtonRef.current?.focus();
                }
            };

            const handleResize = () => {
                if (window.innerWidth >= 1024) {
                    setOpen(false);
                }
            };

            window.addEventListener('keydown', handleKeyDown);
            window.addEventListener('resize', handleResize);

            return () => {
                window.clearTimeout(focusTimer);
                window.removeEventListener('keydown', handleKeyDown);
                window.removeEventListener('resize', handleResize);
                document.body.style.overflow = '';
            };
        }

        document.body.style.overflow = '';
        return () => {
            document.body.style.overflow = '';
        };
    }, [open]);

    const isSheetSectionActive = sheetLinks.some((item) => item.href === activeHref);

    return (
        <>
            <header
                className={`sticky top-0 z-40 w-full transition-all duration-300 ${
                    scrolled
                        ? 'bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm'
                        : 'bg-transparent border-b border-transparent'
                }`}
            >
                <nav
                    aria-label="Navigasi utama"
                    className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
                >
                    <div className="flex items-center justify-between gap-4 lg:gap-8 py-3 lg:py-4">
                        <a
                            href="#"
                            onClick={() => handleLinkClick('#')}
                            className="inline-flex items-center gap-2.5 shrink-0 rounded-lg py-1 pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bitara-primary/40 focus-visible:ring-offset-2"
                        >
                            <Image
                                src="/logo.png"
                                alt="Bitara Dev"
                                width={35}
                                height={35}
                                className="shrink-0"
                                priority
                            />
                            <span className="text-lg sm:text-xl font-bold tracking-tight text-gray-900 whitespace-nowrap">
                                Bitara Dev
                            </span>
                        </a>

                        <ul className="hidden lg:flex items-center gap-1 xl:gap-2">
                            {links.map((item) => {
                                const isActive = activeHref === item.href;

                                return (
                                    <li key={item.label} className="shrink-0">
                                        <a
                                            href={item.href}
                                            onClick={() => handleLinkClick(item.href)}
                                            aria-current={isActive ? 'location' : undefined}
                                            className={`group relative inline-flex items-center px-3.5 py-2 text-sm font-semibold whitespace-nowrap rounded-lg transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bitara-primary/40 focus-visible:ring-offset-2 ${
                                                isActive
                                                    ? 'text-bitara-primary bg-bitara-primary/5'
                                                    : 'text-gray-700 hover:text-bitara-primary hover:bg-gray-50'
                                            }`}
                                        >
                                            <span>{item.label}</span>

                                            {isActive ? (
                                                <motion.span
                                                    layoutId="desktop-nav-active"
                                                    aria-hidden="true"
                                                    className="absolute left-3.5 right-3.5 bottom-1 h-0.5 bg-bitara-primary rounded-full"
                                                    transition={
                                                        prefersReducedMotion
                                                            ? { duration: 0 }
                                                            : { type: 'spring', stiffness: 380, damping: 32 }
                                                    }
                                                />
                                            ) : (
                                                <span
                                                    aria-hidden="true"
                                                    className="absolute left-3.5 right-3.5 bottom-1 h-0.5 bg-bitara-primary rounded-full origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-200"
                                                />
                                            )}
                                        </a>
                                    </li>
                                );
                            })}
                        </ul>

                        <div className="flex items-center shrink-0">
                            <a
                                href={WHATSAPP_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="relative overflow-hidden inline-flex items-center justify-center gap-2 bg-linear-to-r from-bitara-primary via-bitara-primary to-bitara-dark text-white px-4 py-2 lg:px-5 lg:py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shadow-sm hover:shadow-md hover:brightness-105 active:scale-[0.98] transition-all duration-200 group/btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bitara-primary/40 focus-visible:ring-offset-2"
                            >
                                <span
                                    aria-hidden="true"
                                    className="absolute inset-0 -left-full group-hover/btn:left-full transition-all duration-700 bg-linear-to-r from-transparent via-white/30 to-transparent skew-x-12"
                                />
                                <SupportAgentIcon fontSize="small" className="relative z-10 shrink-0" aria-hidden="true" />
                                <span className="relative z-10">Hubungi Kami</span>
                            </a>
                        </div>
                    </div>
                </nav>
            </header>

            <nav
                aria-label="Navigasi aplikasi mobile"
                className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-white/95 backdrop-blur-md border-t border-gray-200/80 shadow-[0_-4px_20px_rgba(0,0,0,0.06)] pb-[env(safe-area-inset-bottom)] sm:bottom-4 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:w-full sm:max-w-lg sm:rounded-2xl sm:border sm:border-gray-200/80 sm:shadow-xl sm:pb-0"
            >
                <ul className="grid grid-cols-5 items-center h-16 px-1.5 sm:px-2">
                    {primaryBottomLinks.map((item) => {
                        const isActive = activeHref === item.href && !open;

                        return (
                            <li key={item.label} className="h-full flex items-center justify-center">
                                <a
                                    href={item.href}
                                    onClick={() => handleLinkClick(item.href)}
                                    aria-current={isActive ? 'location' : undefined}
                                    className={`relative flex flex-col items-center justify-center w-full min-h-12 px-1 py-1.5 rounded-xl transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bitara-primary/40 ${
                                        isActive
                                            ? 'text-bitara-primary'
                                            : 'text-gray-700/80 hover:text-bitara-primary hover:bg-gray-50'
                                    }`}
                                >
                                    {isActive && (
                                        <motion.span
                                            layoutId="bottom-nav-active-bg"
                                            aria-hidden="true"
                                            className="absolute inset-x-1.5 inset-y-1 bg-bitara-primary/10 rounded-xl -z-10"
                                            transition={
                                                prefersReducedMotion
                                                    ? { duration: 0 }
                                                    : { type: 'spring', stiffness: 400, damping: 32 }
                                            }
                                        />
                                    )}
                                    <NavIcon href={item.href} active={isActive} />
                                    <span className="mt-1 text-[11px] leading-none font-semibold tracking-tight whitespace-nowrap truncate max-w-full">
                                        {item.label}
                                    </span>
                                </a>
                            </li>
                        );
                    })}

                    <li className="h-full flex items-center justify-center">
                        <button
                            ref={moreButtonRef}
                            type="button"
                            onClick={() => setOpen((prev) => !prev)}
                            aria-expanded={open}
                            aria-controls="mobile-bottom-sheet"
                            aria-label={open ? 'Tutup menu lainnya' : 'Buka menu lainnya'}
                            className={`relative flex flex-col items-center justify-center w-full min-h-12 px-1 py-1.5 rounded-xl transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bitara-primary/40 ${
                                open || isSheetSectionActive
                                    ? 'text-bitara-primary'
                                    : 'text-gray-700/80 hover:text-bitara-primary hover:bg-gray-50'
                            }`}
                        >
                            {(open || isSheetSectionActive) && (
                                <motion.span
                                    layoutId="bottom-nav-active-bg"
                                    aria-hidden="true"
                                    className="absolute inset-x-1.5 inset-y-1 bg-bitara-primary/10 rounded-xl -z-10"
                                    transition={
                                        prefersReducedMotion
                                            ? { duration: 0 }
                                            : { type: 'spring', stiffness: 400, damping: 32 }
                                    }
                                />
                            )}
                            <svg
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth={open || isSheetSectionActive ? 2.2 : 1.8}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                            >
                                {open ? (
                                    <g>
                                        <line x1="18" y1="6" x2="6" y2="18" />
                                        <line x1="6" y1="6" x2="18" y2="18" />
                                    </g>
                                ) : (
                                    <g>
                                        <circle cx="5" cy="12" r="1.5" />
                                        <circle cx="12" cy="12" r="1.5" />
                                        <circle cx="19" cy="12" r="1.5" />
                                    </g>
                                )}
                            </svg>
                            <span className="mt-1 text-[11px] leading-none font-semibold tracking-tight whitespace-nowrap">
                                Lainnya
                            </span>
                        </button>
                    </li>
                </ul>
            </nav>

            <AnimatePresence>
                {open && (
                    <>
                        <motion.div
                            aria-hidden="true"
                            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                            onClick={() => setOpen(false)}
                        />

                        <motion.section
                            id="mobile-bottom-sheet"
                            role="dialog"
                            aria-modal="true"
                            aria-label="Menu navigasi lainnya"
                            className="fixed bottom-0 inset-x-0 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:w-full sm:max-w-lg sm:bottom-4 bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl z-50 lg:hidden border-t sm:border border-gray-100 overflow-hidden pb-[env(safe-area-inset-bottom)]"
                            initial={prefersReducedMotion ? { opacity: 0 } : { y: '100%' }}
                            animate={prefersReducedMotion ? { opacity: 1 } : { y: 0 }}
                            exit={prefersReducedMotion ? { opacity: 0 } : { y: '100%' }}
                            transition={
                                prefersReducedMotion
                                    ? { duration: 0.15 }
                                    : { type: 'spring', damping: 30, stiffness: 340 }
                            }
                        >
                            <div className="pt-3 pb-1 flex justify-center" aria-hidden="true">
                                <span className="w-10 h-1 rounded-full bg-gray-200" />
                            </div>

                            <div className="flex items-center justify-between px-6 py-3 border-b border-gray-100">
                                <span className="text-base font-bold text-gray-900">
                                    Menu Lainnya
                                </span>
                                <button
                                    ref={closeButtonRef}
                                    type="button"
                                    onClick={() => {
                                        setOpen(false);
                                        moreButtonRef.current?.focus();
                                    }}
                                    aria-label="Tutup menu lainnya"
                                    className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-gray-200 text-gray-700 hover:text-gray-900 hover:bg-gray-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bitara-primary/40"
                                >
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
                                    >
                                        <line x1="18" y1="6" x2="6" y2="18" />
                                        <line x1="6" y1="6" x2="18" y2="18" />
                                    </svg>
                                </button>
                            </div>

                            <div className="px-4 py-4 space-y-1.5">
                                {sheetLinks.map((item, index) => {
                                    const isActive = activeHref === item.href;

                                    return (
                                        <motion.a
                                            key={item.label}
                                            href={item.href}
                                            onClick={() => handleLinkClick(item.href)}
                                            aria-current={isActive ? 'location' : undefined}
                                            initial={prefersReducedMotion ? false : { y: 10, opacity: 0 }}
                                            animate={{ y: 0, opacity: 1 }}
                                            transition={{
                                                duration: prefersReducedMotion ? 0 : 0.18,
                                                delay: prefersReducedMotion ? 0 : index * 0.04,
                                            }}
                                            className={`flex items-center justify-between px-4 py-3.5 min-h-12 rounded-2xl text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bitara-primary/40 ${
                                                isActive
                                                    ? 'bg-bitara-primary/10 text-bitara-primary'
                                                    : 'text-gray-700 hover:text-bitara-primary hover:bg-gray-50'
                                            }`}
                                        >
                                            <span className="inline-flex items-center gap-3">
                                                <NavIcon href={item.href} active={isActive} />
                                                <span>{item.label}</span>
                                            </span>
                                            {isActive && (
                                                <span
                                                    aria-hidden="true"
                                                    className="w-1.5 h-5 rounded-full bg-bitara-primary"
                                                />
                                            )}
                                        </motion.a>
                                    );
                                })}
                            </div>
                        </motion.section>
                    </>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
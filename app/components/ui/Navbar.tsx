'use client';

import Image from 'next/image';
import { usePathname } from 'next/navigation';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useState, useEffect, useRef, useCallback } from 'react';
import type { Dictionary } from '@/app/i18n/dictionaries';
import { useLanguage } from '../providers/LanguageProvider';
import LanguageSwitcher from './LanguageSwitcher';
import ThemeSwitcher from './ThemeSwitcher';

interface NavLink {
    label: keyof Dictionary['nav']['links'];
    href: string;
}

const links: NavLink[] = [
    { label: 'home', href: '#' },
    { label: 'services', href: '#layanan' },
    { label: 'pricing', href: '#harga' },
    { label: 'portfolio', href: '#portofolio' },
    { label: 'process', href: '#alur-kerja' },
    { label: 'testimonials', href: '#testimoni' },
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
        case '#faq':
            return (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 2.5-3 4.5" />
                    <path d="M12 17.5h.01" />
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
    const { t } = useLanguage();
    const pathname = usePathname();
    const isHome = pathname === '/';
    const toHref = (href: string) => (isHome ? href : `/${href}`);
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [sectionHref, setSectionHref] = useState('#');
    const activeHref = isHome
        ? sectionHref
        : pathname.startsWith('/portofolio/')
            ? '#portofolio'
            : '';

    const prefersReducedMotion = useReducedMotion();
    const moreButtonRef = useRef<HTMLButtonElement>(null);
    const closeButtonRef = useRef<HTMLButtonElement>(null);

    const handleLinkClick = useCallback((href?: string) => {
        if (href) {
            setSectionHref(href);
        }
        setOpen(false);
    }, []);

    const updateActiveSection = useCallback(() => {
        const scrollY = window.scrollY;
        setScrolled(scrollY > 20);

        if (scrollY < 80) {
            setSectionHref('#');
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

        setSectionHref(currentActive);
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
                setSectionHref(hash);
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
            <header className="sticky top-0 z-40 w-full px-3 pt-3 sm:px-5">
                <nav
                    aria-label={t.nav.mainLabel}
                    className={`mx-auto rounded-full border backdrop-blur-xl transition-all duration-500 ${scrolled
                        ? 'max-w-5xl xl:max-w-6xl bg-surface/85 border-bitara-primary/20 shadow-[0_12px_40px_-12px_rgba(58,171,219,0.45)]'
                        : 'max-w-7xl bg-surface/50 border-line shadow-[0_4px_24px_-12px_rgba(58,171,219,0.25)]'
                        }`}
                >
                    <div className="flex items-center justify-between gap-3 py-2 pl-4 pr-2">
                        <a
                            href={toHref('#')}
                            onClick={() => handleLinkClick('#')}
                            className="inline-flex items-center gap-2.5 shrink-0 rounded-lg py-1 pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bitara-primary/40 focus-visible:ring-offset-2"
                        >
                            <Image
                                src="/logo.png"
                                alt=""
                                width={35}
                                height={35}
                                className="shrink-0"
                                priority
                            />
                            <span className="text-lg sm:text-xl font-bold tracking-tight text-ink whitespace-nowrap">
                                Bitara Dev
                            </span>
                        </a>

                        <ul className="hidden lg:flex items-center gap-0.5 rounded-full bg-bitara-primary/5 p-1">
                            {links.map((item) => {
                                const isActive = activeHref === item.href;

                                return (
                                    <li key={item.label} className="shrink-0">
                                        <a
                                            href={toHref(item.href)}
                                            onClick={() => handleLinkClick(item.href)}
                                            aria-current={isActive ? 'location' : undefined}
                                            className={`relative isolate inline-flex items-center rounded-full px-3 xl:px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bitara-primary/40 ${isActive
                                                ? 'text-white'
                                                : 'text-ink-soft hover:text-bitara-primary hover:bg-surface'
                                                }`}
                                        >
                                            <span>{t.nav.links[item.label]}</span>

                                            {isActive && (
                                                <motion.span
                                                    layoutId="desktop-nav-active"
                                                    aria-hidden="true"
                                                    className="absolute inset-0 -z-10 rounded-full bg-bitara-so-dark"
                                                    transition={
                                                        prefersReducedMotion
                                                            ? { duration: 0 }
                                                            : { type: 'spring', stiffness: 380, damping: 32 }
                                                    }
                                                />
                                            )}
                                        </a>
                                    </li>
                                );
                            })}
                        </ul>

                        <div className="flex items-center shrink-0 gap-1.5 sm:gap-2">
                            <LanguageSwitcher />
                            <ThemeSwitcher />
                            <a
                                href={WHATSAPP_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={t.nav.contact}
                                className="group/btn relative overflow-hidden inline-flex items-center gap-2.5 rounded-full bg-bitara-so-dark py-1 pl-1 pr-1 sm:py-1.5 sm:pl-4 sm:pr-1.5 text-xs sm:text-sm font-semibold text-white whitespace-nowrap shadow-md hover:shadow-xl transition-all duration-500 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bitara-primary focus-visible:ring-offset-2"
                            >
                                <span aria-hidden="true" className="absolute inset-y-0 -left-full w-full group-hover/btn:left-full transition-all duration-700 bg-linear-to-r from-transparent via-white/30 to-transparent skew-x-12" />
                                <span className="relative z-10 hidden sm:inline">{t.nav.contact}</span>
                                <span aria-hidden="true" className="relative z-10 flex size-7 sm:size-8 items-center justify-center rounded-full bg-bitara-primary text-white transition-transform duration-300 group-hover/btn:rotate-12">
                                    <SupportAgentIcon fontSize="small" />
                                </span>
                            </a>
                        </div>
                    </div>
                </nav>
            </header>

            <nav
                aria-label={t.nav.mobileLabel}
                className="fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-40 mx-auto max-w-lg rounded-[1.75rem] border border-white/10 bg-bitara-so-dark/95 backdrop-blur-xl shadow-[0_16px_40px_-12px_rgba(0,0,0,0.45)] lg:hidden"
            >
                <ul className="grid grid-cols-5 items-center h-16 px-1.5 sm:px-2">
                    {primaryBottomLinks.map((item) => {
                        const isActive = activeHref === item.href && !open;

                        return (
                            <li key={item.label} className="h-full flex items-center justify-center">
                                <a
                                    href={toHref(item.href)}
                                    onClick={() => handleLinkClick(item.href)}
                                    aria-current={isActive ? 'location' : undefined}
                                    className={`relative isolate flex flex-col items-center justify-center w-full min-h-12 px-1 py-1.5 rounded-xl transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bitara-primary/40 ${isActive
                                        ? 'text-bitara-so-dark'
                                        : 'text-gray-400 hover:text-white'
                                        }`}
                                >
                                    {isActive && (
                                        <motion.span
                                            layoutId="bottom-nav-active-bg"
                                            aria-hidden="true"
                                            className="absolute inset-x-0.5 inset-y-0 -z-10 rounded-2xl bg-bitara-primary"
                                            transition={
                                                prefersReducedMotion
                                                    ? { duration: 0 }
                                                    : { type: 'spring', stiffness: 400, damping: 32 }
                                            }
                                        />
                                    )}
                                    <NavIcon href={item.href} active={isActive} />
                                    <span className="mt-1 text-[11px] leading-none font-semibold tracking-tight whitespace-nowrap truncate max-w-full">
                                        {t.nav.links[item.label]}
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
                            aria-label={open ? t.nav.closeMore : t.nav.openMore}
                            className={`relative isolate flex flex-col items-center justify-center w-full min-h-12 px-1 py-1.5 rounded-xl transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bitara-primary/40 ${open || isSheetSectionActive
                                ? 'text-bitara-so-dark'
                                : 'text-gray-400 hover:text-white'
                                }`}
                        >
                            {(open || isSheetSectionActive) && (
                                <motion.span
                                    layoutId="bottom-nav-active-bg"
                                    aria-hidden="true"
                                    className="absolute inset-x-0.5 inset-y-0 -z-10 rounded-2xl bg-bitara-primary"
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
                                {t.nav.more}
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
                            aria-label={t.nav.sheetLabel}
                            className="fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-50 mx-auto max-w-lg overflow-hidden rounded-[1.75rem] border border-bitara-primary/20 bg-surface shadow-2xl lg:hidden"
                            initial={prefersReducedMotion ? { opacity: 0 } : { y: '110%' }}
                            animate={prefersReducedMotion ? { opacity: 1 } : { y: 0 }}
                            exit={prefersReducedMotion ? { opacity: 0 } : { y: '110%' }}
                            transition={
                                prefersReducedMotion
                                    ? { duration: 0.15 }
                                    : { type: 'spring', damping: 30, stiffness: 340 }
                            }
                        >
                            <div className="pt-3 pb-1 flex justify-center" aria-hidden="true">
                                <span className="w-10 h-1 rounded-full bg-line" />
                            </div>

                            <div className="flex items-center justify-between px-6 py-3 border-b border-line">
                                <span className="text-base font-bold text-ink">
                                    {t.nav.moreTitle}
                                </span>
                                <button
                                    ref={closeButtonRef}
                                    type="button"
                                    onClick={() => {
                                        setOpen(false);
                                        moreButtonRef.current?.focus();
                                    }}
                                    aria-label={t.nav.closeMore}
                                    className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-line text-ink-soft hover:text-ink hover:bg-surface-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bitara-primary/40"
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
                                            href={toHref(item.href)}
                                            onClick={() => handleLinkClick(item.href)}
                                            aria-current={isActive ? 'location' : undefined}
                                            initial={prefersReducedMotion ? false : { y: 10, opacity: 0 }}
                                            animate={{ y: 0, opacity: 1 }}
                                            transition={{
                                                duration: prefersReducedMotion ? 0 : 0.18,
                                                delay: prefersReducedMotion ? 0 : index * 0.04,
                                            }}
                                            className={`flex items-center justify-between px-4 py-3.5 min-h-12 rounded-2xl text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bitara-primary/40 ${isActive
                                                ? 'bg-bitara-primary/10 text-bitara-primary'
                                                : 'text-ink-soft hover:text-bitara-primary hover:bg-surface-muted'
                                                }`}
                                        >
                                            <span className="inline-flex items-center gap-3">
                                                <NavIcon href={item.href} active={isActive} />
                                                <span>{t.nav.links[item.label]}</span>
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

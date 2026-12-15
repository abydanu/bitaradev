'use client';

import { createContext, useCallback, useContext, useLayoutEffect, useMemo, useSyncExternalStore } from 'react';
import { DEFAULT_LOCALE, LOCALE_STORAGE_KEY, LOCALES, type Locale } from '@/app/i18n/config';
import { dictionaries, type Dictionary } from '@/app/i18n/dictionaries';
import { createPreferenceStore } from '@/app/utils/preference-store';

const localeStore = createPreferenceStore<Locale>(LOCALE_STORAGE_KEY, LOCALES, DEFAULT_LOCALE);

interface LanguageContextValue {
    locale: Locale;
    setLocale: (locale: Locale) => void;
    t: Dictionary;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
    const locale = useSyncExternalStore(localeStore.subscribe, localeStore.get, localeStore.getServer);
    const t = dictionaries[locale];

    useLayoutEffect(() => {
        const root = document.documentElement;
        root.lang = locale;
        document.title = t.meta.title;
        document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description);
        // Buka konten hanya setelah render sesuai bahasa tersimpan
        if (locale === localeStore.get()) root.removeAttribute('data-lang-pending');
    }, [locale, t]);

    const setLocale = useCallback((next: Locale) => localeStore.set(next), []);
    const value = useMemo(() => ({ locale, setLocale, t }), [locale, setLocale, t]);

    return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (!context) throw new Error('useLanguage harus dipakai di dalam LanguageProvider');
    return context;
}

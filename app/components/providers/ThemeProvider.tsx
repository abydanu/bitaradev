'use client';

import { createContext, useCallback, useContext, useLayoutEffect, useMemo, useSyncExternalStore } from 'react';
import {
    DARK_QUERY,
    DEFAULT_THEME,
    THEME_STORAGE_KEY,
    THEMES,
    type ResolvedTheme,
    type ThemePreference,
} from '@/app/i18n/config';
import { createPreferenceStore } from '@/app/utils/preference-store';

const themeStore = createPreferenceStore<ThemePreference>(THEME_STORAGE_KEY, THEMES, DEFAULT_THEME);

const subscribeSystem = (listener: () => void) => {
    const media = window.matchMedia(DARK_QUERY);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
};

const resolveTheme = (preference: ThemePreference): ResolvedTheme => {
    if (preference !== 'system') return preference;
    return window.matchMedia(DARK_QUERY).matches ? 'dark' : 'light';
};

interface ThemeContextValue {
    theme: ThemePreference;
    setTheme: (theme: ThemePreference) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const theme = useSyncExternalStore(themeStore.subscribe, themeStore.get, themeStore.getServer);
    const systemDark = useSyncExternalStore(
        subscribeSystem,
        () => window.matchMedia(DARK_QUERY).matches,
        () => false,
    );

    useLayoutEffect(() => {
        const root = document.documentElement;
        const next = resolveTheme(themeStore.get());
        if (root.dataset.theme === next) return;

        const isThemeChange = Boolean(root.dataset.theme);
        if (isThemeChange) root.classList.add('theme-transition');
        root.dataset.theme = next;
        if (isThemeChange) window.setTimeout(() => root.classList.remove('theme-transition'), 300);
    }, [theme, systemDark]);

    const setTheme = useCallback((next: ThemePreference) => themeStore.set(next), []);
    const value = useMemo(() => ({ theme, setTheme }), [theme, setTheme]);

    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (!context) throw new Error('useTheme harus dipakai di dalam ThemeProvider');
    return context;
}

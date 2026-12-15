export const LOCALES = ['id', 'en'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'id';
export const LOCALE_STORAGE_KEY = 'bitara-locale';

export const THEMES = ['light', 'dark', 'system'] as const;
export type ThemePreference = (typeof THEMES)[number];
export type ResolvedTheme = Exclude<ThemePreference, 'system'>;
export const DEFAULT_THEME: ThemePreference = 'system';
export const THEME_STORAGE_KEY = 'bitara-theme';

export const DARK_QUERY = '(prefers-color-scheme: dark)';

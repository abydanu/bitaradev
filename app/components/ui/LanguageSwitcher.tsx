'use client';

import { useLanguage } from '../providers/LanguageProvider';
import PreferenceMenu from './PreferenceMenu';

export default function LanguageSwitcher() {
    const { locale, setLocale, t } = useLanguage();

    return (
        <PreferenceMenu
            label={t.preferences.language}
            value={locale}
            onChange={setLocale}
            trigger={<span aria-hidden="true">{locale.toUpperCase()}</span>}
            options={[
                { value: 'id', label: 'Indonesia', icon: <span className="text-xs font-bold">ID</span> },
                { value: 'en', label: 'English', icon: <span className="text-xs font-bold">EN</span> },
            ]}
        />
    );
}

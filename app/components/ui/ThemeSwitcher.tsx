'use client';

import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import MonitorOutlinedIcon from '@mui/icons-material/MonitorOutlined';
import { useLanguage } from '../providers/LanguageProvider';
import { useTheme } from '../providers/ThemeProvider';
import PreferenceMenu from './PreferenceMenu';

export default function ThemeSwitcher() {
    const { theme, setTheme } = useTheme();
    const { t } = useLanguage();
    const icons = {
        light: <LightModeOutlinedIcon sx={{ fontSize: 18 }} />,
        dark: <DarkModeOutlinedIcon sx={{ fontSize: 18 }} />,
        system: <MonitorOutlinedIcon sx={{ fontSize: 18 }} />,
    };

    return (
        <PreferenceMenu
            label={t.preferences.theme}
            value={theme}
            onChange={setTheme}
            trigger={<span aria-hidden="true" className="flex">{icons[theme]}</span>}
            options={(['light', 'dark', 'system'] as const).map((value) => ({
                value,
                label: t.preferences.themes[value],
                icon: icons[value],
            }))}
        />
    );
}

import { createTheme, Theme } from '@mui/material/styles';
import type { ThemeColors, MenuConfig, WidgetConfig, MenuTranslation, WidgetTranslation } from './types';
import './mui-theme.d';

import themeColors from '../../../settings/theme_example/colors.json';
import menuConfig from '../../../settings/theme_example/menu.json';
import widgetsConfig from '../../../settings/theme_example/widgets.json';
import logoUrl from '../../../settings/theme_example/images/logo.svg?url';

import ruMenuTranslation from '../../../settings/theme_example/i18n/ru/menu.json';
import enMenuTranslation from '../../../settings/theme_example/i18n/en/menu.json';
import ptMenuTranslation from '../../../settings/theme_example/i18n/pt/menu.json';

import ruWidgetTranslation from '../../../settings/theme_example/i18n/ru/widgets.json';
import enWidgetTranslation from '../../../settings/theme_example/i18n/en/widgets.json';
import ptWidgetTranslation from '../../../settings/theme_example/i18n/pt/widgets.json';

const getColor = (path: Array<string>, fallback: string): string => {
    if (!themeColors) {
        return fallback;
    }

    let value: any = themeColors;
    for (const key of path) {
        value = value?.[key];
        if (!value) {
            return fallback;
        }
    }

    return typeof value === 'string' ? value : fallback;
};

const theme = createTheme({
    palette: {
        primary: {
            main: getColor(['primary', '600'], '#2563eb'),
            dark: getColor(['primary', '800'], '#1e40af'),
            light: getColor(['primary', '400'], '#60a5fa')
        },
        secondary: {
            main: getColor(['secondary', '400'], '#9ca3af'),
            light: getColor(['secondary', '200'], '#e5e7eb'),
            dark: getColor(['secondary', '600'], '#4b5563')
        },
        error: {
            main: getColor(['error', '600'], '#dc2626'),
            light: getColor(['error', '200'], '#fecaca'),
            dark: getColor(['error', '800'], '#991b1b')
        },
        warning: {
            main: getColor(['accent', '500'], '#f97316')
        },
        background: {
            default: getColor(['background', '50'], '#f9fafb'),
            paper: getColor(['white'], '#ffffff')
        },
        text: {
            primary: getColor(['text', '900'], '#111827'),
            secondary: getColor(['text', '500'], '#6b7280'),
            disabled: getColor(['text', '400'], '#9ca3af')
        },
        divider: getColor(['border', '300'], '#d1d5db')
    },
    shape: {
        borderRadius: 8
    },
    spacing: 4,
    typography: {
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif'
    }
}) as Theme & {
    custom: {
        colors: ThemeColors;
        getColor: (path: Array<string>, fallback: string) => string;
        menu: MenuConfig | null;
        widgets: WidgetConfig | null;
        menuTranslations: Record<string, MenuTranslation>;
        widgetTranslations: Record<string, WidgetTranslation>;
        logoUrl: string | null;
        getMenuTranslation: (lang: string) => MenuTranslation | null;
        getWidgetTranslation: (lang: string) => WidgetTranslation | null;
    };
};

theme.custom = {
    colors: themeColors as ThemeColors,
    getColor,
    menu: menuConfig as MenuConfig,
    widgets: widgetsConfig as WidgetConfig,
    menuTranslations: {
        ru: ruMenuTranslation as MenuTranslation,
        en: enMenuTranslation as MenuTranslation,
        pt: ptMenuTranslation as MenuTranslation
    },
    widgetTranslations: {
        ru: ruWidgetTranslation as WidgetTranslation,
        en: enWidgetTranslation as WidgetTranslation,
        pt: ptWidgetTranslation as WidgetTranslation
    },
    logoUrl: logoUrl as string,
    getMenuTranslation: (lang: string) => {
        const translations = {
            ru: ruMenuTranslation as MenuTranslation,
            en: enMenuTranslation as MenuTranslation,
            pt: ptMenuTranslation as MenuTranslation
        };

        return translations[lang as keyof typeof translations] || null;
    },
    getWidgetTranslation: (lang: string) => {
        const translations = {
            ru: ruWidgetTranslation as WidgetTranslation,
            en: enWidgetTranslation as WidgetTranslation,
            pt: ptWidgetTranslation as WidgetTranslation
        };

        return translations[lang as keyof typeof translations] || null;
    }
};

export default theme;

import { createTheme, Theme } from '@mui/material/styles';
import './mui-theme.d';

import themeColors from '../../../settings/theme_example/colors.json';
import enMenuTranslation from '../../../settings/theme_example/i18n/en/menu.json';
import enWidgetTranslation from '../../../settings/theme_example/i18n/en/widgets.json';
import ptMenuTranslation from '../../../settings/theme_example/i18n/pt/menu.json';
import ptWidgetTranslation from '../../../settings/theme_example/i18n/pt/widgets.json';
import ruMenuTranslation from '../../../settings/theme_example/i18n/ru/menu.json';
import ruWidgetTranslation from '../../../settings/theme_example/i18n/ru/widgets.json';
import logoUrl from '../../../settings/theme_example/images/logo.svg?url';
import menuConfig from '../../../settings/theme_example/menu.json';
import widgetsConfig from '../../../settings/theme_example/widgets.json';

import type { ThemeColors, MenuConfig, WidgetConfig, MenuTranslation, WidgetTranslation, ColorShades } from './types';

const getColor = (path: Array<string>, fallback: string): string => {
    if (!themeColors) {
        return fallback;
    }

    let value: ThemeColors | ColorShades | string | undefined = themeColors;
    for (const key of path) {
        if (typeof value === 'object' && value !== null && key in value) {
            value = value[key];
        } else {
            return fallback;
        }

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
});

interface ExtendedTheme extends Theme {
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
}

type ThemeValue = ThemeColors | MenuConfig | WidgetConfig | MenuTranslation | WidgetTranslation | string | null;

function isThemeColors(value: ThemeValue): value is ThemeColors {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isMenuConfig(value: ThemeValue): value is MenuConfig {
    return Array.isArray(value);
}

function isWidgetConfig(value: ThemeValue): value is WidgetConfig {
    return Array.isArray(value);
}

function isMenuTranslation(value: ThemeValue): value is MenuTranslation {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isWidgetTranslation(value: ThemeValue): value is WidgetTranslation {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}

const extendedTheme: ExtendedTheme = theme;

if (isThemeColors(themeColors)) {
    extendedTheme.custom = {
        colors: themeColors,
        getColor,
        menu: isMenuConfig(menuConfig) ? menuConfig : null,
        widgets: isWidgetConfig(widgetsConfig) ? widgetsConfig : null,
        menuTranslations: {
            ru: isMenuTranslation(ruMenuTranslation) ? ruMenuTranslation : {},
            en: isMenuTranslation(enMenuTranslation) ? enMenuTranslation : {},
            pt: isMenuTranslation(ptMenuTranslation) ? ptMenuTranslation : {}
        },
        widgetTranslations: {
            ru: isWidgetTranslation(ruWidgetTranslation) ? ruWidgetTranslation : {},
            en: isWidgetTranslation(enWidgetTranslation) ? enWidgetTranslation : {},
            pt: isWidgetTranslation(ptWidgetTranslation) ? ptWidgetTranslation : {}
        },
        logoUrl: typeof logoUrl === 'string' ? logoUrl : null,
        getMenuTranslation: (lang: string) => {
            const translations: Record<string, MenuTranslation> = {
                ru: isMenuTranslation(ruMenuTranslation) ? ruMenuTranslation : {},
                en: isMenuTranslation(enMenuTranslation) ? enMenuTranslation : {},
                pt: isMenuTranslation(ptMenuTranslation) ? ptMenuTranslation : {}
            };

            return translations[lang] || null;
        },
        getWidgetTranslation: (lang: string) => {
            const translations: Record<string, WidgetTranslation> = {
                ru: isWidgetTranslation(ruWidgetTranslation) ? ruWidgetTranslation : {},
                en: isWidgetTranslation(enWidgetTranslation) ? enWidgetTranslation : {},
                pt: isWidgetTranslation(ptWidgetTranslation) ? ptWidgetTranslation : {}
            };

            return translations[lang] || null;
        }
    };
} else {
    const emptyColors: ThemeColors = {};
    extendedTheme.custom = {
        colors: emptyColors,
        getColor,
        menu: null,
        widgets: null,
        menuTranslations: {},
        widgetTranslations: {},
        logoUrl: null,
        getMenuTranslation: () => null,
        getWidgetTranslation: () => null
    };
}

export default extendedTheme;

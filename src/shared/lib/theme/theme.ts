import { createTheme } from '@mui/material/styles';
import './mui-theme.d';

import themeColors from 'settings/theme/colors.json';
import logoConfig from 'settings/theme/logo.json';
import menuConfig from 'settings/theme/menu.json';
import widgetsConfig from 'settings/theme/widgets.json';

import type {
    ThemeColors,
    MenuConfig,
    WidgetConfig,
    ThemeColorValue,
    ExtendedTheme,
    ThemeValue,
    ThemeColorsValue
} from './types';

function isObjectWithKey(val: ThemeColorsValue, key: string): val is { [k: string]: ThemeColorsValue } {
    return typeof val === 'object' && val !== null && key in val;
}

const getColor = (path: Array<string>, fallback: string): string => {
    if (!themeColors) {
        return fallback;
    }

    let value: ThemeColorValue | undefined = themeColors;
    for (const key of path) {
        if (isObjectWithKey(value, key)) {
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
            main: getColor(['primary', 'main'], '#2563eb'),
            dark: getColor(['primary', 'dark'], '#1e40af'),
            light: getColor(['primary', 'light'], '#60a5fa')
        },
        secondary: {
            main: getColor(['secondary', 'main'], '#9ca3af'),
            light: getColor(['secondary', 'light'], '#e5e7eb'),
            dark: getColor(['secondary', 'dark'], '#4b5563')
        },
        error: {
            main: getColor(['error', 'main'], '#dc2626'),
            light: getColor(['error', 'light'], '#fecaca'),
            dark: getColor(['error', 'dark'], '#991b1b')
        },
        warning: {
            main: getColor(['accent', 'main'], '#f97316')
        },
        background: {
            default: getColor(['background', 'page'], '#111111'),
            paper: getColor(['card', 'fill'], '#1D1D1D'),
            header: getColor(['background', 'header'], '#0A0A0A'),
            menu: getColor(['background', 'menu'], '#0A0A0A')
        },
        text: {
            primary: getColor(['text', 'primary'], '#E0E0E0'),
            secondary: getColor(['text', 'secondary'], '#9CA3AF'),
            disabled: getColor(['text', 'disabled'], '#9ca3af')
        },
        divider: getColor(['card', 'stroke'], getColor(['border', 'main'], '#343434'))
    },
    shape: {
        borderRadius: 8
    },
    spacing: 4,
    typography: {
        fontFamily: '"Roboto", -apple-system, BlinkMacSystemFont, "Segoe UI", "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif',
        h4: {
            fontSize: 30,
            fontWeight: 700
        },
        h6: {
            fontSize: 20,
            fontWeight: 700
        },
        body1: {
            fontSize: 16,
            fontWeight: 400
        },
        body2: {
            fontSize: 14,
            fontWeight: 400
        },
        button: {
            fontSize: 16,
            fontWeight: 400
        }
    }
});

function isThemeColors(value: ThemeValue): value is ThemeColors {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isMenuConfig(value: ThemeValue): value is MenuConfig {
    return Array.isArray(value);
}

function isWidgetConfig(value: ThemeValue): value is WidgetConfig {
    return Array.isArray(value);
}

const extendedTheme: ExtendedTheme = theme;

extendedTheme.palette.text.headlinePrimary = getColor(['text', 'headlinePrimary'], '#C49F5F');
extendedTheme.palette.text.headlineSecondary = getColor(['text', 'headlineSecondary'], '#E0E0E0');

extendedTheme.palette.menu = {
    icons: getColor(['menu', 'icons'], '#C49F5F'),
    labels: getColor(['menu', 'labels'], '#E0E0E0')
};

extendedTheme.palette.buttons = {
    cta: {
        backgroundActive: getColor(['buttons', 'cta', 'backgroundActive'], '#F59E0B'),
        backgroundDisabled: getColor(['buttons', 'cta', 'backgroundDisabled'], '#C49F5F'),
        text: getColor(['buttons', 'cta', 'text'], '#1A1A1A')
    },
    secondary: {
        backgroundActive: getColor(['buttons', 'secondary', 'backgroundActive'], '#C49F5F'),
        backgroundDisabled: getColor(['buttons', 'secondary', 'backgroundDisabled'], '#1D1D1D'),
        border: getColor(['buttons', 'secondary', 'border'], '#C19E65'),
        textActive: getColor(['buttons', 'secondary', 'textActive'], '#FFFFFF'),
        textDisabled: getColor(['buttons', 'secondary', 'textDisabled'], '#C19E65')
    }
};

extendedTheme.palette.selector = {
    active: {
        background: getColor(['selector', 'active', 'background'], '#302618'),
        color: getColor(['selector', 'active', 'color'], '#FFFFFF')
    }
};

extendedTheme.palette.input = {
    fill: getColor(['input', 'fill'], '#222222'),
    stroke: getColor(['input', 'stroke'], '#374151')
};

interface LogoConfig {
    logoSrc?: string;
    logoMaxHeight?: number;
}

const logo: LogoConfig = logoConfig;
const DEFAULT_LOGO_MAX_HEIGHT = 40;
const logoMaxHeight = logo?.logoMaxHeight ?? DEFAULT_LOGO_MAX_HEIGHT;
const logoUrlResolved = typeof logo?.logoSrc === 'string' && logo.logoSrc ? logo.logoSrc : null;

if (isThemeColors(themeColors)) {
    extendedTheme.custom = {
        colors: themeColors,
        getColor,
        menu: isMenuConfig(menuConfig) ? menuConfig : null,
        widgets: isWidgetConfig(widgetsConfig) ? widgetsConfig : null,
        logoUrl: logoUrlResolved,
        logoMaxHeight
    };
} else {
    const emptyColors: ThemeColors = {};
    extendedTheme.custom = {
        colors: emptyColors,
        getColor,
        menu: null,
        widgets: null,
        logoUrl: logoUrlResolved,
        logoMaxHeight
    };
}

export default extendedTheme;

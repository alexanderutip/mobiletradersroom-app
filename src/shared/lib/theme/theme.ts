import { createTheme } from '@mui/material/styles';

import './mui-theme.d';
import { DEFAULT_SPACING } from 'shared/constants';

import themeColorsRaw from 'settings/theme/colors.json';
import logoConfigRaw from 'settings/theme/logo.json';
import menuConfigRaw from 'settings/theme/menu.json';
import spacingConfigRaw from 'settings/theme/spacing.json';
import typographyConfigRaw from 'settings/theme/typography.json';
import widgetsConfigRaw from 'settings/theme/widgets.json';

import type {
    ThemeColors,
    MenuConfig,
    WidgetConfig,
    ThemeColorValue,
    ThemeSpacingConfig,
    ExtendedTheme,
    ThemeValue,
    ThemeColorsValue
} from './types';

const themeColors = themeColorsRaw ?? undefined;
const logoConfig = logoConfigRaw ?? undefined;
const menuConfig: MenuConfig | undefined = Array.isArray(menuConfigRaw) ? menuConfigRaw : undefined;
const spacingConfig = spacingConfigRaw && typeof spacingConfigRaw === 'object' ? spacingConfigRaw : undefined;
const typographyConfig = typographyConfigRaw && typeof typographyConfigRaw === 'object' ? typographyConfigRaw : undefined;
const widgetsConfig: WidgetConfig | undefined = Array.isArray(widgetsConfigRaw)
    ? widgetsConfigRaw
    : undefined;

function isObjectWithKey(val: ThemeColorsValue | undefined, key: string): val is { [k: string]: ThemeColorsValue } {
    return val !== null && typeof val === 'object' && key in val;
}

const BORDER_RADIUS = 8;
const SPACING_UNIT = 4;

const DEFAULT_TYPOGRAPHY = {
    headlinePrimary: { fontSize: 30, fontWeight: 700 },
    headlineSecondary: { fontSize: 20, fontWeight: 700 },
    bodyPrimary: { fontSize: 16, fontWeight: 400 },
    bodySecondary: { fontSize: 14, fontWeight: 400 },
    button: { fontSize: 16, fontWeight: 400 }
} as const;

const DEFAULT_FONT_FAMILY
    = '"Roboto", -apple-system, BlinkMacSystemFont, "Segoe UI", "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif';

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
    components: {
        MuiCheckbox: {
            styleOverrides: {
                root: ({ theme }) => ({
                    color: theme.palette.text.secondary,
                    '&.Mui-checked': {
                        color: theme.palette.text.headlinePrimary
                    },
                    '&.Mui-disabled': {
                        color: theme.palette.text.disabled
                    }
                })
            }
        },
        MuiCircularProgress: {
            styleOverrides: {
                root: {
                    color: getColor(['text', 'headlinePrimary'], '#C49F5F')
                }
            }
        }
    },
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
        borderRadius: spacingConfig?.borderRadius ?? BORDER_RADIUS
    },
    spacing: spacingConfig?.baseUnit ?? SPACING_UNIT,
    typography: (() => ({
        fontFamily: typographyConfig?.fontFamily ?? DEFAULT_FONT_FAMILY,
        h4: {
            fontSize: typographyConfig?.headlinePrimary?.fontSize
                ?? DEFAULT_TYPOGRAPHY.headlinePrimary.fontSize,
            fontWeight: typographyConfig?.headlinePrimary?.fontWeight
                ?? DEFAULT_TYPOGRAPHY.headlinePrimary.fontWeight
        },
        h6: {
            fontSize: typographyConfig?.headlineSecondary?.fontSize
                ?? DEFAULT_TYPOGRAPHY.headlineSecondary.fontSize,
            fontWeight: typographyConfig?.headlineSecondary?.fontWeight
                ?? DEFAULT_TYPOGRAPHY.headlineSecondary.fontWeight
        },
        body1: {
            fontSize: typographyConfig?.bodyPrimary?.fontSize
                ?? DEFAULT_TYPOGRAPHY.bodyPrimary.fontSize,
            fontWeight: typographyConfig?.bodyPrimary?.fontWeight
                ?? DEFAULT_TYPOGRAPHY.bodyPrimary.fontWeight
        },
        body2: {
            fontSize: typographyConfig?.bodySecondary?.fontSize
                ?? DEFAULT_TYPOGRAPHY.bodySecondary.fontSize,
            fontWeight: typographyConfig?.bodySecondary?.fontWeight
                ?? DEFAULT_TYPOGRAPHY.bodySecondary.fontWeight
        },
        button: {
            fontSize: typographyConfig?.button?.fontSize
                ?? DEFAULT_TYPOGRAPHY.button.fontSize,
            fontWeight: typographyConfig?.button?.fontWeight
                ?? DEFAULT_TYPOGRAPHY.button.fontWeight
        }
    }))()
});

function isThemeColors(value: ThemeValue): value is ThemeColors {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}

const extendedTheme: ExtendedTheme = theme;

extendedTheme.palette.action = {
    ...extendedTheme.palette.action,
    hover: getColor(['action', 'hover'], 'rgba(255, 255, 255, 0.08)'),
    selected: getColor(['action', 'selected'], 'rgba(255, 255, 255, 0.12)')
};

extendedTheme.palette.text.headlinePrimary = getColor(['text', 'headlinePrimary'], '#C49F5F');
extendedTheme.palette.text.headlineSecondary = getColor(['text', 'headlineSecondary'], '#E0E0E0');

extendedTheme.palette.menu = {
    icons: getColor(['menu', 'icons'], '#C49F5F'),
    iconsDisabled: getColor(['menu', 'iconsDisabled'], '#A7AEB6'),
    labels: getColor(['menu', 'labels'], '#E0E0E0')
};

extendedTheme.palette.buttons = {
    cta: {
        background: getColor(['buttons', 'cta', 'background'], '#C49F5F'),
        backgroundActive: getColor(['buttons', 'cta', 'backgroundActive'], '#F59E0B'),
        backgroundDisabled: getColor(['buttons', 'cta', 'backgroundDisabled'], '#79684A'),
        text: getColor(['buttons', 'cta', 'text'], '#1A1A1A'),
        textDisabled: getColor(['buttons', 'cta', 'textDisabled'], '#9CA3AF')
    },
    secondary: {
        background: getColor(['buttons', 'secondary', 'background'], '#111111'),
        backgroundActive: getColor(['buttons', 'secondary', 'backgroundActive'], '#C49F5F'),
        backgroundDisabled: getColor(['buttons', 'secondary', 'backgroundDisabled'], '#1D1D1D'),
        border: getColor(['buttons', 'secondary', 'border'], '#C19E65'),
        text: getColor(['buttons', 'secondary', 'text'], '#C19E65'),
        textActive: getColor(['buttons', 'secondary', 'textActive'], '#1A1A1A'),
        textDisabled: getColor(['buttons', 'secondary', 'textDisabled'], '#9CA3AF')
    }
};

extendedTheme.palette.selector = {
    active: {
        background: getColor(['selector', 'active', 'background'], '#302618'),
        color: getColor(['selector', 'active', 'color'], '#FFFFFF')
    },
    disabled: {
        background: getColor(['selector', 'disabled', 'background'], '#FFFFFF'),
        color: getColor(['selector', 'disabled', 'color'], '#A6A6A6')
    }
};

extendedTheme.palette.input = {
    fill: getColor(['input', 'fill'], '#222222'),
    fillDisabled: getColor(['input', 'fillDisabled'], 'rgba(255, 255, 255, 0.04)'),
    stroke: getColor(['input', 'stroke'], '#374151'),
    iconBackground: getColor(['input', 'iconBackground'], '#656565'),
    iconColor: getColor(['input', 'iconColor'], '#000000')
};

interface LogoConfig {
    logoSrc?: string;
    logoMaxHeight?: number;
}

const logo: LogoConfig | undefined = logoConfig;
const DEFAULT_LOGO_MAX_HEIGHT = 40;
const logoMaxHeight = logo?.logoMaxHeight ?? DEFAULT_LOGO_MAX_HEIGHT;
const logoUrlResolved = typeof logo?.logoSrc === 'string' && logo.logoSrc ? logo.logoSrc : null;

const spacing: ThemeSpacingConfig = {
    baseUnit: spacingConfig?.baseUnit ?? SPACING_UNIT,
    borderRadius: spacingConfig?.borderRadius ?? BORDER_RADIUS,
    gapSmall: spacingConfig?.gapSmall ?? DEFAULT_SPACING.gapSmall,
    gapLarge: spacingConfig?.gapLarge ?? DEFAULT_SPACING.gapLarge,
    screen: { ...DEFAULT_SPACING.screen, ...spacingConfig?.screen },
    content: { ...DEFAULT_SPACING.content, ...spacingConfig?.content },
    layout: { ...DEFAULT_SPACING.layout, ...spacingConfig?.layout },
    gap: { ...DEFAULT_SPACING.gap, ...spacingConfig?.gap },
    button: { ...DEFAULT_SPACING.button, ...spacingConfig?.button },
    input: { ...DEFAULT_SPACING.input, ...spacingConfig?.input },
    footer: { ...DEFAULT_SPACING.footer, ...spacingConfig?.footer },
    link: { ...DEFAULT_SPACING.link, ...spacingConfig?.link },
    container: { ...DEFAULT_SPACING.container, ...spacingConfig?.container },
    title: { ...DEFAULT_SPACING.title, ...spacingConfig?.title },
    page: { ...DEFAULT_SPACING.page, ...spacingConfig?.page },
    list: { ...DEFAULT_SPACING.list, ...spacingConfig?.list },
    form: { ...DEFAULT_SPACING.form, ...spacingConfig?.form }
};

if (isThemeColors(themeColors)) {
    extendedTheme.custom = {
        colors: themeColors,
        getColor,
        menu: menuConfig ?? null,
        widgets: widgetsConfig ?? null,
        logoUrl: logoUrlResolved,
        logoMaxHeight,
        spacing
    };
} else {
    const emptyColors: ThemeColors = {};
    extendedTheme.custom = {
        colors: emptyColors,
        getColor,
        menu: null,
        widgets: null,
        logoUrl: logoUrlResolved,
        logoMaxHeight,
        spacing
    };
}

export default extendedTheme;

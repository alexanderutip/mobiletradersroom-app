import { createTheme } from '@mui/material/styles';
import './mui-theme.d';

import themeColors from 'settings/theme/colors.json';
import logoConfig from 'settings/theme/logo.json';
import menuConfig from 'settings/theme/menu.json';
import spacingConfig from 'settings/theme/spacing.json';
import typographyConfig from 'settings/theme/typography.json';
import widgetsConfig from 'settings/theme/widgets.json';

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

function isObjectWithKey(val: ThemeColorsValue, key: string): val is { [k: string]: ThemeColorsValue } {
    return typeof val === 'object' && val !== null && key in val;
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

const SPACING = {
    screenIndent: 4,
    contentPadding: 4,
    headerToContentGap: 2,
    gapHalf: 0.5,
    gapOne: 1,
    gapTwo: 2,
    gapThree: 3,
    gapFour: 4,
    buttonPaddingY: 1.5,
    buttonPaddingX: 3,
    inputPaddingY: 0.5,
    inputPaddingX: 1.5,
    inputPaddingXWithIcon: 4,
    inputLabelMarginBottom: 0.5,
    inputErrorMarginTop: 0.5,
    footerPaddingY: 4,
    linkMarginBottom: 2,
    containerGap: 3,
    titleMarginBottom: 1,
    pageBottomOffset: 14,
    listPaddingHorizontal: 4,
    listPaddingVertical: 1.5,
    formGap: 2,
    formMarginSmall: 1,
    formMarginMedium: 2,
    formSuggestionsOffsetTop: 0.5,
    formSuggestionsMaxHeight: 60,
    formSuggestionItemPaddingY: 1,
    formSuggestionItemPaddingX: 2
} as const;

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
        borderRadius: BORDER_RADIUS
    },
    spacing: SPACING_UNIT,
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

function isMenuConfig(value: ThemeValue): value is MenuConfig {
    return Array.isArray(value);
}

function isWidgetConfig(value: ThemeValue): value is WidgetConfig {
    return Array.isArray(value);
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

const DEFAULT_SPACING: ThemeSpacingConfig = {
    screen: { indent: SPACING.screenIndent },
    content: { padding: SPACING.contentPadding },
    layout: { headerToContentGap: SPACING.headerToContentGap },
    gap: {
        half: SPACING.gapHalf,
        one: SPACING.gapOne,
        two: SPACING.gapTwo,
        three: SPACING.gapThree,
        four: SPACING.gapFour
    },
    button: { paddingY: SPACING.buttonPaddingY, paddingX: SPACING.buttonPaddingX },
    input: {
        paddingY: SPACING.inputPaddingY,
        paddingX: SPACING.inputPaddingX,
        paddingXWithIcon: SPACING.inputPaddingXWithIcon,
        labelMarginBottom: SPACING.inputLabelMarginBottom,
        errorMarginTop: SPACING.inputErrorMarginTop
    },
    footer: { paddingY: SPACING.footerPaddingY },
    link: { marginBottom: SPACING.linkMarginBottom },
    container: { gap: SPACING.containerGap },
    title: { marginBottom: SPACING.titleMarginBottom },
    page: { bottomOffset: SPACING.pageBottomOffset },
    list: { paddingHorizontal: SPACING.listPaddingHorizontal, paddingVertical: SPACING.listPaddingVertical },
    form: {
        gap: SPACING.formGap,
        marginSmall: SPACING.formMarginSmall,
        marginMedium: SPACING.formMarginMedium,
        suggestionsOffsetTop: SPACING.formSuggestionsOffsetTop,
        suggestionsMaxHeight: SPACING.formSuggestionsMaxHeight,
        suggestionItemPaddingY: SPACING.formSuggestionItemPaddingY,
        suggestionItemPaddingX: SPACING.formSuggestionItemPaddingX
    }
};

const spacing: ThemeSpacingConfig = {
    screen: spacingConfig?.screen ?? DEFAULT_SPACING.screen,
    content: spacingConfig?.content ?? DEFAULT_SPACING.content,
    layout: spacingConfig?.layout ?? DEFAULT_SPACING.layout,
    gap: spacingConfig?.gap ?? DEFAULT_SPACING.gap,
    button: spacingConfig?.button ?? DEFAULT_SPACING.button,
    input: spacingConfig?.input ?? DEFAULT_SPACING.input,
    footer: spacingConfig?.footer ?? DEFAULT_SPACING.footer,
    link: spacingConfig?.link ?? DEFAULT_SPACING.link,
    container: spacingConfig?.container ?? DEFAULT_SPACING.container,
    title: spacingConfig?.title ?? DEFAULT_SPACING.title,
    page: spacingConfig?.page ?? DEFAULT_SPACING.page,
    list: spacingConfig?.list ?? DEFAULT_SPACING.list,
    form: spacingConfig?.form ?? DEFAULT_SPACING.form
};

if (isThemeColors(themeColors)) {
    extendedTheme.custom = {
        colors: themeColors,
        getColor,
        menu: isMenuConfig(menuConfig) ? menuConfig : null,
        widgets: isWidgetConfig(widgetsConfig) ? widgetsConfig : null,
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

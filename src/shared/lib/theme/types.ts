export interface ButtonCtaColors {
    background: string;
    backgroundActive: string;
    backgroundDisabled: string;
    text: string;
    textDisabled: string;
}

export interface ButtonSecondaryColors {
    background: string;
    backgroundActive: string;
    backgroundDisabled: string;
    border: string;
    text: string;
    textActive: string;
    textDisabled: string;
}

export interface SelectorColors {
    active: {
        background: string;
        color: string;
    };
    disabled?: {
        background: string;
        color: string;
    };
}

export interface ButtonColorsRaw {
    cta?: {
        active: { background: string; text: string };
        disabled: { background: string; text: string };
    };
    secondary?: {
        active: { background: string; text: string };
        disabled: { background: string; text: string; border: string };
    };
}

export interface SelectorColorsRaw {
    default?: { color: string; background: string };
    active?: { color: string; background: string };
    disabled?: { color: string; background: string };
}

export type ThemeColorValue = string | { [key: string]: ThemeColorValue };

export interface ThemeColors {
    primary?: ThemeColorValue;
    secondary?: ThemeColorValue;
    accent?: ThemeColorValue;
    background?: ThemeColorValue;
    text?: ThemeColorValue;
    border?: ThemeColorValue;
    error?: ThemeColorValue;
    white?: ThemeColorValue;
    menu?: ThemeColorValue;
    card?: ThemeColorValue;
    buttons?: ThemeColorValue;
    button?: ThemeColorValue;
    selector?: ThemeColorValue;
    input?: ThemeColorValue;
    [key: string]: ThemeColorValue | undefined;
}

export interface MenuItemConfig {
    key: string;
    order: number;
    enable: boolean;
}

export type MenuConfig = Array<MenuItemConfig>;

export interface WidgetItemConfig {
    key: string;
    order: number;
    enable: boolean;
    version: 'default' | 'list' | 'grid' | 'accordion';
}

export type WidgetConfig = Array<WidgetItemConfig>;

import type { Theme } from '@mui/material/styles';

export interface ExtendedTheme extends Theme {
    custom: {
        colors: ThemeColors;
        getColor: (path: Array<string>, fallback: string) => string;
        menu: MenuConfig | null;
        widgets: WidgetConfig | null;
        logoUrl: string | null;
        logoMaxHeight: number;
        spacing: ThemeSpacingConfig;
    };
}

export interface ThemeSpacingConfig {
    baseUnit?: number;
    borderRadius?: number;
    gapSmall: number;
    gapLarge: number;
    screen: { indent: number };
    content: { padding: number };
    layout: { headerToContentGap: number };
    gap: { half: number; one: number; two: number; three: number; four: number };
    button: { paddingY: number; paddingX: number };
    input: {
        paddingY: number;
        paddingX: number;
        paddingXWithIcon: number;
        labelMarginBottom: number;
        errorMarginTop: number;
    };
    footer: { paddingY: number };
    link: { marginBottom: number };
    container: { gap: number };
    title: { marginBottom: number };
    page: { bottomOffset: number; bottomOffsetWithMenu: number };
    list: { paddingHorizontal: number; paddingVertical: number };
    form: {
        gap: number;
        marginSmall: number;
        marginMedium: number;
        suggestionsOffsetTop: number;
        suggestionsMaxHeight: number;
        suggestionItemPaddingY: number;
        suggestionItemPaddingX: number;
    };
}

export type ThemeValue = ThemeColors | MenuConfig | WidgetConfig | string | null;

export type ThemeColorsValue = string | { [key: string]: ThemeColorsValue };

export interface ThemeTypographyConfig {
    fontFamily?: string;
    headlinePrimary?: { fontSize?: number; fontWeight?: number };
    headlineSecondary?: { fontSize?: number; fontWeight?: number };
    bodyPrimary?: { fontSize?: number; fontWeight?: number };
    bodySecondary?: { fontSize?: number; fontWeight?: number };
    button?: { fontSize?: number; fontWeight?: number };
}

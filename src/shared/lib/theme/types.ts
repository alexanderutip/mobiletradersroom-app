export interface ButtonCtaColors {
    backgroundActive: string;
    backgroundDisabled: string;
    text: string;
}

export interface ButtonSecondaryColors {
    backgroundActive: string;
    backgroundDisabled: string;
    border: string;
    textActive: string;
    textDisabled: string;
}

export interface SelectorColors {
    active: {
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
    };
}

export type ThemeValue = ThemeColors | MenuConfig | WidgetConfig | string | null;

export type ThemeColorsValue = string | { [key: string]: ThemeColorsValue };

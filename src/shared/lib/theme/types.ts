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

export interface ThemeColors {
    primary?: { [key: string]: string };
    secondary?: { [key: string]: string };
    accent?: { [key: string]: string };
    background?: { [key: string]: string };
    text?: { [key: string]: string };
    border?: { [key: string]: string };
    error?: { [key: string]: string };
    white?: string;
    menu?: { [key: string]: string };
    card?: { [key: string]: string };
    buttons?: {
        cta?: { [key: string]: string };
        secondary?: { [key: string]: string };
    };
    button?: ButtonColorsRaw;
    selector?: SelectorColorsRaw;
    input?: { color?: string; fill?: string; stroke?: string };
    [key: string]:
        | { [key: string]: string }
        | string
        | ButtonColorsRaw
        | SelectorColorsRaw
        | { cta?: { [key: string]: string }; secondary?: { [key: string]: string } }
        | { color?: string; fill?: string; stroke?: string }
        | undefined;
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
    };
}

export type ThemeValue = ThemeColors | MenuConfig | WidgetConfig | string | null;

export type ThemeColorsValue = string | { [key: string]: ThemeColorsValue };

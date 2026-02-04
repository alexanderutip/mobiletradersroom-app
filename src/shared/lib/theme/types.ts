export interface ColorShades {
    [key: string]: string;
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
    white?: string;
    menu?: ThemeColorValue;
    card?: ThemeColorValue;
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
    };
}

export type ThemeValue = ThemeColors | MenuConfig | WidgetConfig | string | null;

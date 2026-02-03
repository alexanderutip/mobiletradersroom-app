export interface ColorShades {
    [key: string]: string;
}

export interface ThemeColors {
    primary?: ColorShades;
    secondary?: ColorShades;
    accent?: ColorShades;
    background?: ColorShades;
    text?: ColorShades;
    border?: ColorShades;
    error?: ColorShades;
    white?: string;
    menu?: ColorShades;
    card?: ColorShades;
    [key: string]: ColorShades | string | undefined;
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

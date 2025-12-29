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
    [key: string]: ColorShades | string | undefined;
}

export interface MenuItemConfig {
    key: string;
    order: number;
    enable: boolean;
}

export type MenuConfig = Array<MenuItemConfig>;

export interface MenuTranslation {
    [key: string]: string;
}

export interface WidgetItemConfig {
    key: string;
    order: number;
    enable: boolean;
    version: 'default' | 'list' | 'grid' | 'accordion';
}

export type WidgetConfig = Array<WidgetItemConfig>;

export interface WidgetItemTranslation {
    name: string;
    [key: string]: unknown;
}

export interface WidgetTranslation {
    [key: string]: WidgetItemTranslation;
}


import '@mui/material/styles';
import type { ThemeColors, MenuConfig, WidgetConfig, MenuTranslation, WidgetTranslation } from './types';

declare module '@mui/material/styles' {

    interface Theme {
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
}

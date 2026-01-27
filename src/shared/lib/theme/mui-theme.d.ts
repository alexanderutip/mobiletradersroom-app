import '@mui/material/styles';
import type { ThemeColors, MenuConfig, WidgetConfig } from './types';

declare module '@mui/material/styles' {

    interface Theme {
        custom: {
            colors: ThemeColors;
            getColor: (path: Array<string>, fallback: string) => string;
            menu: MenuConfig | null;
            widgets: WidgetConfig | null;
            logoUrl: string | null;
        };
    }
}

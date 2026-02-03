import '@mui/material/styles';
import type { ThemeColors, MenuConfig, WidgetConfig } from './types';

declare module '@mui/material/styles' {

    interface TypeBackground {
        header?: string;
        menu?: string;
    }

    interface TypeText {
        headlinePrimary?: string;
        headlineSecondary?: string;
    }

    interface Palette {
        menu?: {
            icons: string;
            labels: string;
        };
    }

    interface PaletteOptions {
        menu?: {
            icons: string;
            labels: string;
        };
    }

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

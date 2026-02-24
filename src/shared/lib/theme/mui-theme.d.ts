import '@mui/material/styles';
import type { ThemeColors, MenuConfig, WidgetConfig, ThemeSpacingConfig, ButtonCtaColors, ButtonSecondaryColors, SelectorColors } from './types';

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
        menu: {
            icons: string;
            iconsDisabled?: string;
            labels: string;
        };
        buttons: {
            cta: ButtonCtaColors;
            secondary: ButtonSecondaryColors;
        };
        selector: SelectorColors;
        input: {
            fill: string;
            fillDisabled?: string;
            stroke: string;
            iconBackground?: string;
            iconColor?: string;
        };
    }

    interface PaletteOptions {
        menu?: Palette['menu'];
        buttons?: Palette['buttons'];
        selector?: Palette['selector'];
        input?: Palette['input'];
    }

    interface Theme {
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
}

import type { ThemeSpacingConfig, ThemeTypographyConfig } from './types';

declare module 'settings/theme/typography.json' {
    const value: ThemeTypographyConfig;
    export default value;
}

declare module 'settings/theme/spacing.json' {
    const value: Partial<ThemeSpacingConfig>;
    export default value;
}

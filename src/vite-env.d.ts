/// <reference types="vite/client" />
/// <reference types="vite-plugin-svgr/client" />

import { Translations } from 'shared/lib/i18n/types';

interface ImportMetaEnv {
    readonly VITE_API_URL: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}

declare module '*.json' {
    const value: Record<string, never> | Array<never> | string | number | boolean | null;
    export default value;
}

declare module '@constants/*.json' {
    const value: Translations;
    export default value;
}

export interface WebOfficeConfig {
    webofficeDomain: string;
    apiKey: string;
    mobileWebTerminal?: string;
    blockAccessByCountries?: {
        blockAccess: boolean;
        countries: Array<string>;
        geoServices: Array<string>;
        blockReg: boolean;
    };
}

declare global {
    interface Window {
        config?: WebOfficeConfig;
    }
}

export interface WebOfficeConfig {
    webofficeDomain: string;
    apiKey: string;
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

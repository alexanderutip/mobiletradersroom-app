interface WebOfficeConfig {
    webofficeDomain: string;
    apiKey: string;
    blockAccessByCountries?: {
        blockAccess: boolean;
        countries: Array<string>;
        geoServices: Array<string>;
        blockReg: boolean;
    };
    additionalLanguages?: {
        enableCzech: boolean;
    };
}

declare global {
    interface Window {
        config?: WebOfficeConfig;
    }
}

class ConfigService {
    private getConfig(): WebOfficeConfig {
        if (typeof window === 'undefined') {
            throw new Error('Config service can only be used in browser environment');
        }

        if (!window.config) {
            throw new Error('window.config is not defined. Make sure config.js is loaded before the application.');
        }

        return window.config;
    }

    getWebOfficeDomain(): string {
        const config = this.getConfig();
        if (!config.webofficeDomain) {
            throw new Error('webofficeDomain is not configured in config.js');
        }

        return config.webofficeDomain;
    }

    getApiKey(): string {
        const config = this.getConfig();
        if (!config.apiKey) {
            throw new Error('apiKey is not configured in config.js');
        }

        return config.apiKey;
    }

    getBlockAccessByCountries(): NonNullable<WebOfficeConfig['blockAccessByCountries']> {
        try {
            const config = this.getConfig();

            return config.blockAccessByCountries || {
                blockAccess: false,
                countries: [],
                geoServices: [],
                blockReg: false
            };
        } catch {
            return {
                blockAccess: false,
                countries: [],
                geoServices: [],
                blockReg: false
            };
        }
    }

    getAdditionalLanguages(): WebOfficeConfig['additionalLanguages'] {
        try {
            const config = this.getConfig();

            return config.additionalLanguages || {
                enableCzech: false
            };
        } catch {
            return {
                enableCzech: false
            };
        }
    }
}

export const configService = new ConfigService();

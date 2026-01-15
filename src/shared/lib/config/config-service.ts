interface WebOfficeConfig {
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

            const blockConfig = config.blockAccessByCountries;

            return {
                blockAccess: blockConfig?.blockAccess ?? false,
                countries: blockConfig?.countries && blockConfig.countries.length > 0
                    ? blockConfig.countries
                    : ['RU'],
                geoServices: blockConfig?.geoServices && blockConfig.geoServices.length > 0
                    ? blockConfig.geoServices
                    : [],
                blockReg: blockConfig?.blockReg ?? false
            };
        } catch {
            return {
                blockAccess: false,
                countries: ['RU'],
                geoServices: [],
                blockReg: false
            };
        }
    }
}

export const configService = new ConfigService();

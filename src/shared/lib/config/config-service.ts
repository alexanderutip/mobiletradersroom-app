import type { WebOfficeConfig } from './types';

const DEFAULT_CONFIG: WebOfficeConfig = {
    webofficeDomain: '',
    apiKey: '',
    blockAccessByCountries: {
        blockAccess: false,
        countries: ['RU'],
        geoServices: ['https://ipland.org/v1/countries', 'https://ipgeodata.org/v1/countries'],
        blockReg: false
    }
};

class ConfigService {
    private getConfig(): WebOfficeConfig {
        if (typeof window === 'undefined') {
            return DEFAULT_CONFIG;
        }

        if (!window.config || typeof window.config !== 'object') {
            return DEFAULT_CONFIG;
        }

        const defaultBlock = DEFAULT_CONFIG.blockAccessByCountries!;
        const userBlock = window.config.blockAccessByCountries;

        return {
            ...DEFAULT_CONFIG,
            ...window.config,
            blockAccessByCountries: userBlock
                ? {
                    blockAccess: userBlock.blockAccess ?? defaultBlock.blockAccess,
                    countries: userBlock.countries?.length ? userBlock.countries : defaultBlock.countries,
                    geoServices: userBlock.geoServices?.length ? userBlock.geoServices : defaultBlock.geoServices,
                    blockReg: userBlock.blockReg ?? defaultBlock.blockReg
                }
                : defaultBlock
        };
    }

    getWebOfficeDomain(): string {
        const config = this.getConfig();

        return config.webofficeDomain ?? DEFAULT_CONFIG.webofficeDomain;
    }

    getApiKey(): string {
        const config = this.getConfig();

        return config.apiKey ?? DEFAULT_CONFIG.apiKey;
    }

    getMobileWebTerminal(): string | undefined {
        return this.getConfig().mobileWebTerminal;
    }

    getBlockAccessByCountries(): NonNullable<WebOfficeConfig['blockAccessByCountries']> {
        const config = this.getConfig();

        return config.blockAccessByCountries ?? DEFAULT_CONFIG.blockAccessByCountries!;
    }
}

export const configService = new ConfigService();

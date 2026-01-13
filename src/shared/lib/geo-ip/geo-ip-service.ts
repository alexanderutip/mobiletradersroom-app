import axios, { AxiosError } from 'axios';
import { sessionStorage } from '../storage';

const CACHE_KEY = 'geoip_country_code';
const REQUEST_TIMEOUT = 5000;

interface GeoIpServiceAdapter {
    parseResponse(data: unknown): string | null;
}

const defaultAdapter: GeoIpServiceAdapter = {
    parseResponse: (data: unknown): string | null => {
        if (typeof data !== 'object' || data === null) {
            return null;
        }

        const obj = data as Record<string, unknown>;

        if (typeof obj.countryCode === 'string') {
            return obj.countryCode.toUpperCase();
        }

        if (typeof obj.country === 'string') {
            return obj.country.toUpperCase();
        }

        if (typeof obj.country_code === 'string') {
            return obj.country_code.toUpperCase();
        }

        return null;
    }
};

class GeoIpService {
    private async fetchFromService(url: string, adapter: GeoIpServiceAdapter = defaultAdapter): Promise<string | null> {
        try {
            const response = await axios.get<unknown>(url, {
                timeout: REQUEST_TIMEOUT,
                headers: {
                    Accept: 'application/json'
                }
            });

            return adapter.parseResponse(response.data);
        } catch (error) {
            if (error instanceof AxiosError && error.message) {
                // GeoIP service failed, will try next service
            }

            return null;
        }
    }

    async detectCountry(services: Array<string>): Promise<string | null> {
        const cached = sessionStorage.get<string>(CACHE_KEY);

        if (cached) {
            return cached;
        }

        if (!services || services.length === 0) {
            return null;
        }

        for (const serviceUrl of services) {
            const countryCode = await this.fetchFromService(serviceUrl);

            if (countryCode) {
                sessionStorage.set(CACHE_KEY, countryCode);

                return countryCode;
            }
        }

        return null;
    }

    clearCache(): void {
        sessionStorage.remove(CACHE_KEY);
    }
}

export const geoIpService = new GeoIpService();

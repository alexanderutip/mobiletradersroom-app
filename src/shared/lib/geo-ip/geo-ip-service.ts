import axios from 'axios';

import { sessionStorage } from '../storage';

import type { GeoIpApiResponse } from './types';

const CACHE_KEY = 'geoip_country_code';
const REQUEST_TIMEOUT = 5000;

const DEFAULT_FALLBACK_GEO_URL = 'https://ip-api.com/json/?fields=countryCode';

function parseGeoIpResponse(data: GeoIpApiResponse): string | null {
    if (typeof data.countryCode === 'string' && data.countryCode.length > 0) {
        return data.countryCode.toUpperCase();
    }

    if (typeof data.country === 'string' && data.country.length > 0) {
        return data.country;
    }

    if (typeof data.country_code === 'string' && data.country_code.length > 0) {
        return data.country_code;
    }

    return null;
}

class GeoIpService {
    private async fetchFromService(url: string): Promise<string | null> {
        try {
            const response = await axios.get<GeoIpApiResponse>(url, {
                timeout: REQUEST_TIMEOUT,
                headers: {
                    Accept: 'application/json'
                }
            });

            return parseGeoIpResponse(response.data);
        } catch {
            return null;
        }
    }

    async detectCountry(services: Array<string>): Promise<string | null> {
        const cached = sessionStorage.get<string>(CACHE_KEY);

        if (cached) {
            return cached;
        }

        const urls = services?.length > 0 ? services : [DEFAULT_FALLBACK_GEO_URL];

        for (const serviceUrl of urls) {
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

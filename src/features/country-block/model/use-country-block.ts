import { useQuery } from '@tanstack/react-query';

import { configService } from 'shared/lib/config';
import { geoIpService } from 'shared/lib/geo-ip';

interface CountryBlockResult {
    isBlocked: boolean;
    isLoading: boolean;
    error: Error | null;
}

export const useCountryBlock = (): CountryBlockResult => {
    const config = configService.getBlockAccessByCountries();

    const { data: countryCode, isLoading, error } = useQuery<string | null>({
        queryKey: ['country-block', 'detect-country'],
        queryFn: () => {
            if (!config.blockAccess) {
                return Promise.resolve(null);
            }

            if (!config.geoServices || config.geoServices.length === 0) {
                return Promise.resolve(null);
            }

            return geoIpService.detectCountry(config.geoServices);
        },
        enabled: config.blockAccess,
        staleTime: Infinity,
        gcTime: Infinity,
        retry: false
    });

    const isBlocked = (() => {
        if (!config.blockAccess) {
            return false;
        }

        if (isLoading || error) {
            return false;
        }

        if (!countryCode || typeof countryCode !== 'string') {
            return false;
        }

        const blockedCountries = config.countries || ['RU'];

        return blockedCountries.includes(countryCode);
    })();

    return {
        isBlocked,
        isLoading,
        error: error instanceof Error ? error : null
    };
};

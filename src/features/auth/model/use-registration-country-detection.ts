import { useQuery } from '@tanstack/react-query';

import { configService } from 'shared/lib/config';
import { geoIpService } from 'shared/lib/geo-ip';

const REGISTRATION_COUNTRY_QUERY_KEY = ['registration', 'detect-country'];

export const useRegistrationCountryDetection = () => {
    const blockAccessConfig = configService.getBlockAccessByCountries();
    const { geoServices } = blockAccessConfig;

    const { data: countryCode, isLoading } = useQuery<string | null>({
        queryKey: [...REGISTRATION_COUNTRY_QUERY_KEY, geoServices],
        queryFn: () => geoIpService.detectCountry(geoServices),
        staleTime: Infinity,
        gcTime: Infinity,
        retry: false
    });

    return {
        detectedCountryCode: countryCode ?? null,
        isDetectingCountry: isLoading
    };
};

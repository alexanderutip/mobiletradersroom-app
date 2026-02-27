import { getWebOfficeClient } from 'shared/api/weboffice-client';
import { buildApiPath } from 'shared/constants/api';
import { getAuthRequestParams } from 'shared/lib/api-request-params';
import { i18n } from 'shared/lib/i18n';

import type { Country } from '../types';

interface GetCountriesResponseRaw {
    result: string;
    description?: string;
    error_number?: number;
    values?: Array<{
        id: number;
        name: string;
        code: number | string;
        phone_code: string;
        use_patronymic?: number;
    }>;
}

export const fetchCountries = async (): Promise<Array<Country>> => {
    const params = getAuthRequestParams({
        isAuthRequired: false
    });

    const response = await getWebOfficeClient().get<GetCountriesResponseRaw>(
        buildApiPath('settings', 'GetCountries'),
        {
            params
        });

    if (response.data.result === 'success' && response.data.values) {
        return response.data.values.map((country) => ({
            id: String(country.id),
            name: country.name,
            code: String(country.code),
            phoneCode: country.phone_code
        }));
    }

    throw new Error(i18n.t('auth.serviceUnavailable'));
};

export const searchCountries = async (query: string): Promise<Array<Country>> => {
    const allCountries = await fetchCountries();
    const lowerQuery = query.toLowerCase().trim();

    if (!lowerQuery) {
        return [];
    }

    return allCountries.filter((country) =>
        country.name.toLowerCase().includes(lowerQuery)
        || country.code.toLowerCase().includes(lowerQuery)
    );
};

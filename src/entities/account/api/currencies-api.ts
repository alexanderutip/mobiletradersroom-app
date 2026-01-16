import { webofficeClient } from 'shared/api/weboffice-client';
import { buildApiPath } from 'shared/constants/api';
import { getAuthParams } from 'shared/lib/api-request-params';
import { localStorage } from 'shared/lib/storage';

export interface Currency {
    id: number;
    code: string;
    name?: string;
}

export interface GetCurrenciesResponse {
    result: string;
    description?: string;
    error_number?: number;
    values?: Record<string, Currency>;
}

export const fetchCurrencies = async (): Promise<Array<Currency>> => {
    const authParams = getAuthParams();
    const token = localStorage.get('token');
    const userId = localStorage.get('userId');

    const params: Record<string, string | number> = {
        ...authParams,
        allCurrency: 1
    };

    if (token) {
        params.auth_token = token;
    }
    if (userId) {
        params.user_id = userId;
    }

    const response = await webofficeClient.get<GetCurrenciesResponse>(
        buildApiPath('settings', 'GetCurrencies'),
        {
            params
        }
    );

    if (response.data.result === 'success' && response.data.values) {
        const currenciesArray = Object.entries(response.data.values)
            .map(([key, currency]) => ({
                ...currency,
                id: currency.id || Number(key)
            }));

        return currenciesArray;
    }

    throw new Error(response.data.description || 'Failed to fetch currencies');
};

import { webofficeClient } from 'shared/api/weboffice-client';
import type { Country } from '../types';

export const fetchCountries = async (): Promise<Array<Country>> => {
    const response = await webofficeClient.get<Array<Country>>('/api/countries');

    return response.data;
};

export const searchCountries = async (query: string): Promise<Array<Country>> => {
    const response = await webofficeClient.get<Array<Country>>('/api/countries/search', {
        params: { q: query }
    });

    return response.data;
};

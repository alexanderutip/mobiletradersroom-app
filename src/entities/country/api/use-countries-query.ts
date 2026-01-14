import { useQuery } from '@tanstack/react-query';

import { COUNTRIES_STALE_TIME_MS } from '../constants';

import { fetchCountries, searchCountries } from './countries-api';

import type { Country } from '../types';

const COUNTRIES_QUERY_KEY = ['countries'];

export const useCountriesQuery = () => useQuery<Array<Country>>({
    queryKey: COUNTRIES_QUERY_KEY,
    queryFn: fetchCountries,
    staleTime: COUNTRIES_STALE_TIME_MS
});

export const useCountriesSearchQuery = (query: string, enabled = true) => useQuery<Array<Country>>({
    queryKey: [...COUNTRIES_QUERY_KEY, 'search', query],
    queryFn: () => searchCountries(query),
    enabled: enabled && query.length > 0
});

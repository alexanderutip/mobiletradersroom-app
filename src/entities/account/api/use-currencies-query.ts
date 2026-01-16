import { useQuery } from '@tanstack/react-query';

import { fetchCurrencies } from './currencies-api';

export const useCurrenciesQuery = () => useQuery({
    queryKey: ['currencies'],
    queryFn: fetchCurrencies
});

import { useQuery } from '@tanstack/react-query';

import { fetchAccountTypes } from './account-types-api';

export const useAccountTypesQuery = () => useQuery({
    queryKey: ['accountTypes'],
    queryFn: fetchAccountTypes
});

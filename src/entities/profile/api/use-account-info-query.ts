import { useQuery } from '@tanstack/react-query';

import { useAuthStore } from 'features/auth';

import { STALE_TIME } from 'shared/constants';

import { fetchAccountInfo } from './profile-api';

export const ACCOUNT_INFO_QUERY_KEY = ['accountInfo'];

export const useAccountInfoQuery = () => {
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

    return useQuery({
        queryKey: ACCOUNT_INFO_QUERY_KEY,
        queryFn: fetchAccountInfo,
        enabled: isAuthenticated,
        staleTime: STALE_TIME
    });
};

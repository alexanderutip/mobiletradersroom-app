import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';

import { REFETCH_INTERVAL, STALE_TIME } from 'shared/constants';
import { localStorage } from 'shared/lib/storage';

import { fetchBalanceInfo } from './accounts-api';

import type { Account } from '../types';

const BALANCE_INFO_QUERY_KEY = ['balanceInfo'];

export const useBalanceInfoQuery = () => {
    const userId = useMemo(() => localStorage.get('userId'), []);

    return useQuery<Array<Account>>({
        queryKey: [...BALANCE_INFO_QUERY_KEY, userId],
        queryFn: () => {
            if (!userId) {
                throw new Error('User ID is missing');
            }

            return fetchBalanceInfo(userId);
        },
        enabled: !!userId,
        refetchInterval: REFETCH_INTERVAL,
        staleTime: STALE_TIME
    });
};

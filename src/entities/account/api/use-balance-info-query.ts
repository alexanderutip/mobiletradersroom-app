import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';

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
        refetchInterval: 60000,
        staleTime: 30000
    });
};

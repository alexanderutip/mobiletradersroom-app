import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';

import { useAuthStore } from 'features/auth';

import { REFETCH_INTERVAL, STALE_TIME } from 'shared/constants';
import { localStorage } from 'shared/lib/storage';

import { fetchBalanceInfo } from './accounts-api';

import type { Account } from '../types';

const BALANCE_INFO_QUERY_KEY = ['balanceInfo'];

export const useBalanceInfoQuery = () => {
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
    const [userId, setUserId] = useState<string | null>(() => localStorage.get('userId'));

    useEffect(() => {
        const updateUserId = () => {
            const currentUserId = localStorage.get('userId');
            setUserId(currentUserId);
        };

        updateUserId();

        const handleStorageChange = (e: StorageEvent) => {
            if (e.key === 'userId') {
                updateUserId();
            }
        };

        window.addEventListener('storage', handleStorageChange);

        return () => {
            window.removeEventListener('storage', handleStorageChange);
        };
    }, []);

    useEffect(() => {
        const currentUserId = localStorage.get('userId');
        setUserId(currentUserId);
    }, [isAuthenticated]);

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

import { useQuery } from '@tanstack/react-query';

import { REFETCH_INTERVAL, STALE_TIME } from 'shared/constants';

import { fetchAccountPayments } from './payments-api';

import type { FetchAccountPaymentsParams } from '../types';

const ACCOUNT_PAYMENTS_QUERY_KEY = ['accountPayments'];

export const useAccountPaymentsQuery = (params: FetchAccountPaymentsParams) => useQuery({
    queryKey: [...ACCOUNT_PAYMENTS_QUERY_KEY, params.accountId, params.archive, params.lastPeriod],
    queryFn: () => fetchAccountPayments(params),
    enabled: !!params.accountId,
    refetchInterval: REFETCH_INTERVAL,
    staleTime: STALE_TIME
});

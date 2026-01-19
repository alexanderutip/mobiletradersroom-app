import { webofficeClient } from 'shared/api/weboffice-client';
import { buildApiPath } from 'shared/constants/api';
import { getAuthRequestParams } from 'shared/lib/api-request-params';

import type { Account, GetBalanceInfoResponse } from '../types';

export const fetchBalanceInfo = async (userId: string): Promise<Array<Account>> => {
    const params = getAuthRequestParams({
        isAuthRequired: false,
        additionalParams: {
            user_id: userId,
            view_demo: 1,
            view_balance_out: 0
        }
    });

    const response = await webofficeClient.get<GetBalanceInfoResponse>(
        buildApiPath('trading', 'GetBalanceInfo'),
        {
            params
        });

    if (response.data.result === 'success' && response.data.values) {
        return response.data.values;
    }

    throw new Error(response.data.description || 'Failed to fetch balance info');
};

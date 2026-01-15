import { webofficeClient } from 'shared/api/weboffice-client';
import { buildApiPath } from 'shared/constants/api';
import { getAuthParams } from 'shared/lib/api-request-params';
import { localStorage } from 'shared/lib/storage';

import type { Account, GetBalanceInfoResponse } from '../types';

export const fetchBalanceInfo = async (userId: string): Promise<Array<Account>> => {
    const authParams = getAuthParams();
    const token = localStorage.get('token');

    if (!token) {
        throw new Error('Authentication token is missing');
    }

    const response = await webofficeClient.get<GetBalanceInfoResponse>(
        buildApiPath('trading', 'GetBalanceInfo'),
        {
            params: {
                ...authParams,
                auth_token: token,
                user_id: userId,
                view_demo: 1,
                view_balance_out: 0
            }
        });

    if (response.data.result === 'success' && response.data.values) {
        return response.data.values;
    }

    throw new Error(response.data.description || 'Failed to fetch balance info');
};

import { webofficeClient } from 'shared/api/weboffice-client';
import { buildApiPath } from 'shared/constants/api';
import { getAuthParams } from 'shared/lib/api-request-params';
import { localStorage } from 'shared/lib/storage';

import type { AccountType, GetGroupsResponse } from '../types/account-types';

interface RawAccountType {
    id: string;
    group_name: string;
    leverage: string;
    demo_group: string;
    currency_id: string;
    currency?: string;
    hidden: string;
    server_id: string;
    server_name?: string;
    server_type?: string;
}

export const fetchAccountTypes = async (): Promise<Array<AccountType>> => {
    const authParams = getAuthParams();
    const token = localStorage.get('token');
    const userId = localStorage.get('userId');

    const params: Record<string, string | number> = {
        ...authParams
    };

    if (token) {
        params.auth_token = token;
    }
    if (userId) {
        params.user_id = userId;
    }

    const response = await webofficeClient.get<GetGroupsResponse>(
        buildApiPath('trading', 'TradingTypesAccountsList'),
        {
            params
        }
    );

    const isSuccess = response.data.error_number === 0 || response.data.result === 'success';

    if (isSuccess && response.data.values) {
        const convertRawType = (type: RawAccountType, fallbackId?: string): AccountType => ({
            id: Number(type.id) || (fallbackId ? Number(fallbackId) : 0),
            group_name: String(type.group_name),
            leverage: Number(type.leverage),
            demo_group: Number(type.demo_group),
            currency_id: Number(type.currency_id),
            currency: type.currency ? String(type.currency) : undefined,
            hidden: Number(type.hidden),
            server_id: Number(type.server_id),
            server_name: type.server_name ? String(type.server_name) : undefined,
            server_type: type.server_type ? String(type.server_type) : undefined
        });

        let accountTypesArray: Array<AccountType>;

        if (Array.isArray(response.data.values)) {
            accountTypesArray = response.data.values.map((type) => convertRawType(type));
        } else {
            accountTypesArray = Object.entries(response.data.values)
                .map(([key, type]) => convertRawType(type, key));
        }

        const filtered = accountTypesArray.filter((type) => type.hidden === 0);

        return filtered;
    }

    throw new Error(response.data.description || 'Failed to fetch account types');
};

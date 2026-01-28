import { getWebOfficeClient } from 'shared/api/weboffice-client';
import { buildApiPath } from 'shared/constants/api';
import { getAuthRequestParams } from 'shared/lib/api-request-params';
import { applyInterfaceMask } from 'shared/lib/apply-interface-mask';

import type { Account, GetBalanceInfoResponse } from '../types';

const accountMask = {
    account_id: Number(),
    server_account: Number(),
    balance: Number(),
    bonus: Number(),
    show_bonuses: Number(),
    actives: Number(),
    freeBalance: Number(),
    margin: Number(),
    claimSum: Number(),
    group_id: Number(),
    group: String(),
    curr: String(),
    hidden: Number(),
    demo_group: Boolean(),
    leverage: Number(),
    server_name: String(),
    server_type: String(),
    hide_leverage: Number(),
    server_id: Number(),
    balance_out: Number()
};

export const fetchBalanceInfo = async (userId: string): Promise<Array<Account>> => {
    const params = getAuthRequestParams({
        isAuthRequired: true,
        additionalParams: {
            user_id: userId,
            view_demo: 1,
            view_balance_out: 0
        }
    });

    const response = await getWebOfficeClient().get<GetBalanceInfoResponse>(
        buildApiPath('trading', 'GetBalanceInfo'),
        {
            params
        });

    if (response.data.result === 'success' && response.data.values) {
        return response.data.values.map((account) => applyInterfaceMask<Account>(account, accountMask));
    }

    throw new Error(response.data.description || 'Failed to fetch balance info');
};

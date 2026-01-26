import { getWebOfficeClient } from 'shared/api/weboffice-client';
import { buildApiPath } from 'shared/constants/api';
import { getAuthRequestParams } from 'shared/lib/api-request-params';
import { applyInterfaceMask } from 'shared/lib/apply-interface-mask';

import type { AccountType, GetGroupsResponse, RawAccountType } from '../types/account-types';

const accountTypeMask = {
    id: Number(),
    group_name: String(),
    leverage: Number(),
    demo_group: Boolean(),
    currency_id: Number(),
    currency: String(),
    hidden: Number(),
    server_id: Number(),
    server_name: String(),
    server_type: String()
};

export const fetchAccountTypes = async (): Promise<Array<AccountType>> => {
    const params = getAuthRequestParams();

    const response = await getWebOfficeClient().get<GetGroupsResponse>(
        buildApiPath('trading', 'TradingTypesAccountsList'),
        {
            params
        }
    );

    const isSuccess = response.data.error_number === 0 || response.data.result === 'success';

    if (isSuccess && response.data.values) {
        const convertRawType = (type: RawAccountType, fallbackId?: string): AccountType => {
            const converted = applyInterfaceMask<AccountType>({ ...type }, accountTypeMask);

            if (!converted.id && fallbackId) {
                converted.id = Number(fallbackId) || 0;
            }

            return converted;
        };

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

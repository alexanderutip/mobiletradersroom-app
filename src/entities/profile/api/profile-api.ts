import { getWebOfficeClient } from 'shared/api/weboffice-client';
import { buildApiPath } from 'shared/constants/api';
import { getAuthRequestParams } from 'shared/lib/api-request-params';

import type { AccountInfo, GetAccountInfoResponse } from '../types';

export const fetchAccountInfo = async (): Promise<AccountInfo> => {
    const params = getAuthRequestParams({
        additionalParams: {}
    });

    const response = await getWebOfficeClient().get<GetAccountInfoResponse>(
        buildApiPath('page', 'GetAccountInfo'),
        {
            params
        }
    );

    if (response.data.result === 'success' && response.data.values) {
        return response.data.values;
    }

    throw new Error(response.data.description || 'Failed to fetch account info');
};

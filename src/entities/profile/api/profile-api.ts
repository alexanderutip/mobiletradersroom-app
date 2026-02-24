import { getWebOfficeClient } from 'shared/api/weboffice-client';
import { buildApiPath } from 'shared/constants/api';
import { getAuthRequestParams } from 'shared/lib/api-request-params';

import type {
    AccountInfo,
    GetAccountInfoResponse,
    UpdateAccountInfoRequest,
    UpdateAccountInfoResponse
} from '../types';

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

export const updateAccountInfo = async (
    data: UpdateAccountInfoRequest
): Promise<AccountInfo> => {
    const params = getAuthRequestParams({
        additionalParams: {
            first_name: data.first_name,
            second_name: data.second_name,
            date_of_birth: data.date_of_birth,
            gender: data.gender,
            ...(data.country !== undefined && data.country !== '' && { country: data.country }),
            ...(data.address !== undefined && data.address !== '' && { address: data.address }),
            ...(data.avatar !== undefined && data.avatar !== '' && { avatar: data.avatar })
        }
    });

    const response = await getWebOfficeClient().post<UpdateAccountInfoResponse>(
        buildApiPath('page', 'UpdateAccountInfo'),
        params
    );

    if (response.data.result === 'success' && response.data.values) {
        return response.data.values;
    }

    throw new Error(response.data.description || 'Failed to update account info');
};

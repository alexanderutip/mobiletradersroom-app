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

export interface ChangePasswordRequest {
    current_password: string;
    new_password: string;
    password_repeat: string;
}

export interface ChangePasswordResponse {
    result: string;
    description?: string;
    error_number?: number;
}

class ChangePasswordError extends Error {
    response?: { data?: { error_number?: number } };

    constructor(message: string, errorNumber?: number) {
        super(message);
        this.response = { data: { error_number: errorNumber } };
    }
}

export const changePassword = async (
    data: ChangePasswordRequest
): Promise<void> => {
    const params = getAuthRequestParams({
        additionalParams: {
            current_password: data.current_password,
            new_password: data.new_password,
            password_repeat: data.password_repeat
        }
    });

    const response = await getWebOfficeClient().post<ChangePasswordResponse>(
        buildApiPath('page', 'ChangePassword'),
        params
    );

    if (response.data.result !== 'success') {
        const error = new ChangePasswordError(
            response.data.description || 'Failed to change password',
            response.data.error_number
        );
        throw error;
    }
};

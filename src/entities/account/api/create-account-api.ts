import { getWebOfficeClient } from 'shared/api/weboffice-client';
import { buildApiPath } from 'shared/constants/api';
import { getAuthRequestParams } from 'shared/lib/api-request-params';

import type { CreateAccountRequest, CreateAccountResponse } from '../types/account-types';

export const createAccount = async (data: CreateAccountRequest): Promise<CreateAccountResponse['values']> => {
    const leverage = data.leverage_id || 0;
    const depositValue = data.deposit || 0;

    const requestData = getAuthRequestParams({
        isAuthRequired: true,
        additionalParams: {
            group_id: data.group_id,
            leverage: leverage,
            value: depositValue,
            send_email: 1,
            type_link_url: 0
        }
    });

    const response = await getWebOfficeClient().post<CreateAccountResponse>(
        buildApiPath('trading', 'RegisterTradeAccount'),
        requestData
    );

    if (response.data.result === 'success') {
        return response.data.values;
    }

    if (response.data.errors) {
        const errorMessages = Object.entries(response.data.errors)
            .map(([key, messages]) => `${key}: ${Array.isArray(messages) ? messages.join(', ') : messages}`)
            .join('; ');
        throw new Error(errorMessages || response.data.description || 'Failed to create account');
    }

    throw new Error(response.data.description || 'Failed to create account');
};

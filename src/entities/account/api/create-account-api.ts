import { webofficeClient } from 'shared/api/weboffice-client';
import { buildApiPath } from 'shared/constants/api';
import { getAuthParams } from 'shared/lib/api-request-params';
import { localStorage } from 'shared/lib/storage';

import type { CreateAccountRequest, CreateAccountResponse } from '../types/account-types';

export const createAccount = async (data: CreateAccountRequest): Promise<CreateAccountResponse['values']> => {
    const authParams = getAuthParams();
    const token = localStorage.get('token');
    const userId = localStorage.get('userId');

    if (!token || !userId) {
        throw new Error('Authentication token or user ID is missing');
    }

    const leverage = data.leverage_id || 0;
    const depositValue = data.deposit || 0;

    const requestData = {
        ...authParams,
        auth_token: token,
        user_id: userId,
        group_id: data.group_id,
        leverage: leverage,
        value: depositValue,
        send_email: 1,
        type_link_url: 0
    };

    const response = await webofficeClient.post<CreateAccountResponse>(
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

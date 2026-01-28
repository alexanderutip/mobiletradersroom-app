import { getWebOfficeClient } from 'shared/api/weboffice-client';
import { buildApiPath } from 'shared/constants/api';
import { getAuthRequestParams } from 'shared/lib/api-request-params';

import type { Settings, GetSettingsResponse } from '../types';

export const fetchSettings = async (): Promise<Settings> => {
    const params = getAuthRequestParams({
        isAuthRequired: false
    });

    const response = await getWebOfficeClient().get<GetSettingsResponse>(
        buildApiPath('settings', 'GetSettings'),
        {
            params
        }
    );

    if (response.data.result === 'success' && response.data.values) {
        return response.data.values;
    }

    throw new Error(response.data.description || 'Failed to fetch settings');
};

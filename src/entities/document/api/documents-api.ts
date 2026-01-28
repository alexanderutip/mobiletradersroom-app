import { getWebOfficeClient } from 'shared/api/weboffice-client';
import { buildApiPath } from 'shared/constants/api';
import { getAuthRequestParams } from 'shared/lib/api-request-params';

import type { Document } from '../types';

interface GetSystemDocumentsResponseRaw {
    result: string;
    description?: string;
    error_number?: number;
    values?: Record<string, {
        name: string;
        link: string;
        in_registration?: number;
        in_trade_account?: number;
        in_output?: number;
        in_pay?: number;
        in_footer?: number;
        size?: number;
    }>;
}

export const fetchDocuments = async (): Promise<Array<Document>> => {
    const params = getAuthRequestParams({
        isAuthRequired: false,
        additionalParams: {
            type: 'in_registration',
            limit: -1,
            offset: 0
        }
    });

    const response = await getWebOfficeClient().get<GetSystemDocumentsResponseRaw>(
        buildApiPath('page', 'GetSystemDocuments'),
        {
            params
        }
    );

    if (response.data.result === 'success' && response.data.values) {
        const documentsArray = Object.entries(response.data.values)
            .map(([sort, doc]) => ({
                id: sort,
                title: doc.name,
                url: doc.link
            }))
            .sort((a, b) => Number(a.id) - Number(b.id));

        return documentsArray;
    }

    throw new Error(response.data.description || 'Failed to fetch documents');
};

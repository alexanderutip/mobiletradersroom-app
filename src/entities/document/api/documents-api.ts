import { webofficeClient } from 'shared/api/weboffice-client';
import type { Document } from '../types';

export const fetchDocuments = async (): Promise<Array<Document>> => {
    const response = await webofficeClient.get<Array<Document>>('/api/documents');

    return response.data;
};

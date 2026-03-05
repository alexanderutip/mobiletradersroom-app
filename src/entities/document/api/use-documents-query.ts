import { useQuery } from '@tanstack/react-query';

import {
    MILLISECONDS_PER_SECOND,
    SECONDS_PER_MINUTE,
    MINUTES_PER_HOUR
} from 'shared/constants/api';
import { useLanguageStore } from 'shared/lib/i18n';

import { fetchDocuments } from './documents-api';

import type { Document } from '../types';

export const useDocumentsQuery = () => {
    const language = useLanguageStore((state) => state.language);

    return useQuery<Array<Document>>({
        queryKey: ['documents', language],
        queryFn: fetchDocuments,
        staleTime: MILLISECONDS_PER_SECOND * SECONDS_PER_MINUTE * MINUTES_PER_HOUR
    });
};

import { useQuery } from '@tanstack/react-query';

import {
    MILLISECONDS_PER_SECOND,
    SECONDS_PER_MINUTE,
    MINUTES_PER_HOUR
} from 'shared/constants/api';

import { fetchDocuments } from './documents-api';

import type { Document } from '../types';

export const useDocumentsQuery = () => useQuery<Array<Document>>({
    queryKey: ['documents'],
    queryFn: fetchDocuments,
    staleTime: MILLISECONDS_PER_SECOND * SECONDS_PER_MINUTE * MINUTES_PER_HOUR
});

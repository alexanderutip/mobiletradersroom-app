import { QueryClient, QueryClientProvider, MutationCache, QueryCache } from '@tanstack/react-query';
import { useRef, useEffect, type ReactNode } from 'react';

import { useNotification } from 'shared/lib/notifications';
import { createQueryErrorHandler, createMutationErrorHandler } from 'shared/lib/notifications/query-error-handler';

let globalShowError: ((message: string) => void) | null = null;

export const QueryProvider = ({ children }: { children: ReactNode }) => {
    const { showError } = useNotification();
    const queryClientRef = useRef<QueryClient | null>(null);

    useEffect(() => {
        globalShowError = showError;
    }, [showError]);

    if (!queryClientRef.current) {
        const queryErrorHandler = (error: unknown, query: { meta?: { skipGlobalErrorHandler?: boolean } }) => {
            if (!globalShowError) {
                return;
            }

            const handler = createQueryErrorHandler(globalShowError);
            handler(error, query);
        };

        const mutationErrorHandler = (
            error: unknown,
            variables: unknown,
            context: unknown,
            mutation: {
                meta?: {
                    skipGlobalErrorHandler?: boolean;
                };
            }) => {
            if (!globalShowError) {
                return;
            }

            const handler = createMutationErrorHandler(globalShowError);
            handler(error, variables, context, mutation);
        };

        const queryCache = new QueryCache({
            onError: queryErrorHandler
        });

        const mutationCache = new MutationCache({
            onError: mutationErrorHandler
        });

        queryClientRef.current = new QueryClient({
            queryCache,
            mutationCache,
            defaultOptions: {
                queries: {
                    refetchOnWindowFocus: false,
                    retry: 1
                }
            }
        });
    }

    return (
        <QueryClientProvider client={queryClientRef.current}>
            {children}
        </QueryClientProvider>
    );
};

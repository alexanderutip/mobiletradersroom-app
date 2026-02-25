import { AxiosError } from 'axios';

import { handleApiError } from '../error-handler/api-error-handler';
import { i18n } from '../i18n';

import type { QueryMeta } from './types';

const redirectToHome = () => {
    window.location.href = '/';
};

export const createQueryErrorHandler = (showError: (message: string) => void) =>
    (error: unknown, query?: { meta?: QueryMeta }) => {
        if (query?.meta?.skipGlobalErrorHandler) {
            return;
        }

        if (error instanceof AxiosError || error instanceof Error) {
            const apiError = handleApiError(error);

            if (apiError.code === 'AUTHORIZATION_REQUIRED') {
                return;
            }

            showError(apiError.message);
            redirectToHome();
        } else {
            showError(i18n.t('auth.serviceUnavailable'));
            redirectToHome();
        }
    };

export const createMutationErrorHandler = (showError: (message: string) => void) => (
    error: unknown,
    _variables: unknown,
    _context: unknown,
    mutation: {
        meta?: {
            skipGlobalErrorHandler?: boolean;
        };
    }) => {
    if (mutation?.meta?.skipGlobalErrorHandler) {
        return;
    }

    if (error instanceof AxiosError || error instanceof Error) {
        const apiError = handleApiError(error);

        if (apiError.code === 'AUTHORIZATION_REQUIRED') {
            return;
        }

        showError(apiError.message);
        redirectToHome();
    } else {
        showError(i18n.t('auth.serviceUnavailable'));
        redirectToHome();
    }
};

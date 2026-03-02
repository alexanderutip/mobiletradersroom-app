import { AxiosError } from 'axios';

import { handleApiError } from '../error-handler/api-error-handler';
import { i18n } from '../i18n';
import { sessionStorage } from '../storage';

import type { QueryMeta } from './types';

export const REDIRECT_ERROR_KEY = 'redirect_error_message';

const REGISTRATION_PATH = '/registration';

const redirectToHome = (errorMessage?: string) => {
    if (errorMessage) {
        sessionStorage.set(REDIRECT_ERROR_KEY, errorMessage);
    }
    window.location.href = '/';
};

const handleError = (showError: (message: string) => void, message: string) => {
    if (window.location.pathname === REGISTRATION_PATH) {
        redirectToHome(message);
    } else {
        showError(message);
    }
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

            handleError(showError, apiError.message);
        } else {
            handleError(showError, i18n.t('auth.serviceUnavailable'));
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

        handleError(showError, apiError.message);
    } else {
        handleError(showError, i18n.t('auth.serviceUnavailable'));
    }
};

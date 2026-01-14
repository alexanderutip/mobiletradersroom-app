import { AxiosError } from 'axios';

import {
    HTTP_STATUS_BAD_REQUEST,
    HTTP_STATUS_UNAUTHORIZED,
    HTTP_STATUS_FORBIDDEN,
    HTTP_STATUS_CONFLICT,
    HTTP_STATUS_INTERNAL_SERVER_ERROR,
    HTTP_STATUS_NO_RESPONSE,
    ERROR_NUMBER_INVALID_CREDENTIALS,
    ERROR_NUMBER_USER_NOT_ACTIVE
} from 'shared/constants';
import { i18n } from 'shared/lib/i18n';

import type { ApiError } from 'shared/types/errors';

export interface ApiErrorResponse {
    message: string;
    code?: string;
    status?: number;
}

export const handleApiError = (error: unknown): ApiErrorResponse => {
    if (error instanceof Error && 'response' in error) {
        const errorWithResponse = error as Error & {
            response?: {
                data?: {
                    result?: string;
                    error_number?: number;
                    description?: string;
                };
            };
        };

        const data = errorWithResponse.response?.data;
        if (data?.result === 'failed' && data.error_number !== undefined) {
            if (data.error_number === ERROR_NUMBER_USER_NOT_ACTIVE || data.description?.toLowerCase().includes('not active')) {
                return {
                    message: data.description || i18n.t('auth.activateAccount'),
                    code: 'USER_NOT_ACTIVE',
                    status: HTTP_STATUS_BAD_REQUEST
                };
            }

            if (data.error_number === ERROR_NUMBER_INVALID_CREDENTIALS || data.description?.toLowerCase().includes('password')) {
                return {
                    message: i18n.t('auth.invalidCredentials'),
                    code: 'INVALID_CREDENTIALS',
                    status: HTTP_STATUS_BAD_REQUEST
                };
            }

            return {
                message: data.description || i18n.t('auth.authorizationError'),
                code: 'UNKNOWN_ERROR',
                status: HTTP_STATUS_BAD_REQUEST
            };
        }
    }

    if (error instanceof AxiosError) {
        const status = error.response?.status;
        const data = error.response?.data as ApiError | undefined;

        if (data && typeof data === 'object' && 'result' in data && data.result === 'failed') {
            const oldApiData = data as { result: string; error_number?: number; description?: string };
            if (oldApiData.error_number === ERROR_NUMBER_USER_NOT_ACTIVE || oldApiData.description?.toLowerCase().includes('not active')) {
                return {
                    message: oldApiData.description || i18n.t('auth.activateAccount'),
                    code: 'USER_NOT_ACTIVE',
                    status: HTTP_STATUS_BAD_REQUEST
                };
            }

            if (oldApiData.error_number === ERROR_NUMBER_INVALID_CREDENTIALS || oldApiData.description?.toLowerCase().includes('password')) {
                return {
                    message: i18n.t('auth.invalidCredentials'),
                    code: 'INVALID_CREDENTIALS',
                    status: HTTP_STATUS_BAD_REQUEST
                };
            }

            return {
                message: oldApiData.description || i18n.t('auth.authorizationError'),
                code: 'UNKNOWN_ERROR',
                status: HTTP_STATUS_BAD_REQUEST
            };
        }

        const isServerError = status !== undefined && status >= HTTP_STATUS_INTERNAL_SERVER_ERROR;
        if (!error.response || status === HTTP_STATUS_NO_RESPONSE || isServerError) {
            if (status === HTTP_STATUS_INTERNAL_SERVER_ERROR && data?.result?.includes('User already exists')) {
                return {
                    message: 'Email уже занят',
                    code: 'EMAIL_TAKEN',
                    status: HTTP_STATUS_INTERNAL_SERVER_ERROR
                };
            }

            return {
                message: i18n.t('auth.serviceUnavailable'),
                code: 'SERVICE_UNAVAILABLE',
                status: status || HTTP_STATUS_NO_RESPONSE
            };
        }

        if (status === HTTP_STATUS_BAD_REQUEST && data?.result) {
            const result = data.result as string;

            if (result === 'Incorrect password' || result?.includes('password')) {
                return {
                    message: i18n.t('auth.invalidCredentials'),
                    code: 'INVALID_CREDENTIALS',
                    status: HTTP_STATUS_BAD_REQUEST
                };
            }
            if (result === 'User not activated') {
                return {
                    message: i18n.t('auth.activateAccount'),
                    code: 'EMAIL_NOT_VERIFIED',
                    status: HTTP_STATUS_BAD_REQUEST
                };
            }
            if (result === 'User does not exist') {
                return {
                    message: i18n.t('auth.invalidCredentials'),
                    code: 'INVALID_CREDENTIALS',
                    status: HTTP_STATUS_BAD_REQUEST
                };
            }

            if (result.includes('Invalid activation code')) {
                return {
                    message: 'Неверный код активации',
                    code: 'INVALID_ACTIVATION_CODE',
                    status: HTTP_STATUS_BAD_REQUEST
                };
            }
            if (result.includes('Activation code has expired')) {
                return {
                    message: 'Код активации истек',
                    code: 'ACTIVATION_CODE_EXPIRED',
                    status: HTTP_STATUS_BAD_REQUEST
                };
            }
            if (result.includes('User already activated')) {
                return {
                    message: 'Пользователь уже активирован',
                    code: 'USER_ALREADY_ACTIVATED',
                    status: HTTP_STATUS_BAD_REQUEST
                };
            }

            if (result.includes('Field value validation Error')) {
                return {
                    message: result,
                    code: 'VALIDATION_ERROR',
                    status: HTTP_STATUS_BAD_REQUEST
                };
            }

            if (data?.message) {
                return {
                    message: data.message,
                    code: data.code,
                    status: HTTP_STATUS_BAD_REQUEST
                };
            }

            return {
                message: result || i18n.t('auth.validationError'),
                code: 'VALIDATION_ERROR',
                status: HTTP_STATUS_BAD_REQUEST
            };
        }

        if (status === HTTP_STATUS_UNAUTHORIZED) {
            return {
                message: i18n.t('auth.invalidCredentials'),
                code: 'INVALID_CREDENTIALS',
                status: HTTP_STATUS_UNAUTHORIZED
            };
        }

        if (status === HTTP_STATUS_FORBIDDEN && data?.code === 'EMAIL_NOT_VERIFIED') {
            return {
                message: i18n.t('auth.activateAccount'),
                code: 'EMAIL_NOT_VERIFIED',
                status: HTTP_STATUS_FORBIDDEN
            };
        }

        if (status === HTTP_STATUS_CONFLICT || (status === HTTP_STATUS_BAD_REQUEST && data?.code === 'EMAIL_TAKEN')) {
            return {
                message: 'Email уже занят',
                code: 'EMAIL_TAKEN',
                status: status || HTTP_STATUS_CONFLICT
            };
        }

        if (data?.message) {
            return {
                message: data.message,
                code: data.code,
                status: status || HTTP_STATUS_BAD_REQUEST
            };
        }

        return {
            message: i18n.t('auth.serviceUnavailable'),
            code: 'UNKNOWN_ERROR',
            status: status || HTTP_STATUS_NO_RESPONSE
        };
    }

    if (error instanceof Error) {
        return {
            message: error.message || i18n.t('auth.serviceUnavailable'),
            code: 'UNKNOWN_ERROR'
        };
    }

    return {
        message: i18n.t('auth.serviceUnavailable'),
        code: 'UNKNOWN_ERROR'
    };
};

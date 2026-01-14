import { AxiosError } from 'axios';

import {
    HTTP_STATUS_BAD_REQUEST,
    HTTP_STATUS_UNAUTHORIZED,
    HTTP_STATUS_FORBIDDEN,
    HTTP_STATUS_CONFLICT,
    HTTP_STATUS_INTERNAL_SERVER_ERROR,
    HTTP_STATUS_NO_RESPONSE,
    ERROR_NUMBER_INVALID_CREDENTIALS,
    ERROR_NUMBER_USER_NOT_EXIST,
    ERROR_NUMBER_USER_NOT_ACTIVE
} from 'shared/constants';
import { i18n } from 'shared/lib/i18n';

import type { ApiError } from 'shared/types/errors';

export interface ApiErrorResponse {
    message: string;
    code?: string;
    status?: number;
}

function isApiErrorData(data: ApiError | string | null | undefined): data is ApiError {
    return typeof data === 'object' && data !== null;
}

function isOldApiErrorData(data: ApiError): data is ApiError & { result: string } {
    return 'result' in data && typeof data.result === 'string';
}

export const handleApiError = (error: Error | AxiosError): ApiErrorResponse => {
    if (error instanceof AxiosError) {
        const status = error.response?.status;
        const data = isApiErrorData(error.response?.data) ? error.response.data : undefined;

        if (data && isOldApiErrorData(data) && data.result === 'failed') {
            if (data.error_number === ERROR_NUMBER_USER_NOT_ACTIVE) {
                return {
                    message: data.description || i18n.t('auth.activateAccount'),
                    code: 'USER_NOT_ACTIVE',
                    status: HTTP_STATUS_BAD_REQUEST
                };
            }

            if (
                data.error_number === ERROR_NUMBER_INVALID_CREDENTIALS
                || data.error_number === ERROR_NUMBER_USER_NOT_EXIST
            ) {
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

        if (status === HTTP_STATUS_BAD_REQUEST && data && isOldApiErrorData(data)) {
            const { result } = data;

            if (result === 'User not activated') {
                return {
                    message: i18n.t('auth.activateAccount'),
                    code: 'EMAIL_NOT_VERIFIED',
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

    return {
        message: error.message || i18n.t('auth.serviceUnavailable'),
        code: 'UNKNOWN_ERROR'
    };
};

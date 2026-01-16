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
    ERROR_NUMBER_USER_NOT_ACTIVE,
    ERROR_NUMBER_AUTHORIZATION_REQUIRED,
    ERROR_NUMBER_WRONG_AUTHENTICATION_TOKEN
} from 'shared/constants';
import { isErrorResponse, type ErrorResponse } from 'shared/lib/forms/types';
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

export const handleApiError = (error: Error | AxiosError | ErrorResponse): ApiErrorResponse => {
    if (error instanceof AxiosError) {
        const status = error.response?.status;
        const responseData = error.response?.data;
        const data = isApiErrorData(responseData) ? responseData : undefined;

        if (data?.error_number !== undefined) {
            if (data.error_number === ERROR_NUMBER_INVALID_CREDENTIALS) {
                return {
                    message: i18n.t('auth.invalidCredentials'),
                    code: 'INVALID_CREDENTIALS',
                    status: status || HTTP_STATUS_BAD_REQUEST
                };
            }

            if (data.error_number === ERROR_NUMBER_USER_NOT_EXIST) {
                return {
                    message: i18n.t('auth.invalidCredentials'),
                    code: 'INVALID_CREDENTIALS',
                    status: status || HTTP_STATUS_BAD_REQUEST
                };
            }

            if (data.error_number === ERROR_NUMBER_USER_NOT_ACTIVE) {
                return {
                    message: i18n.t('auth.activateAccount'),
                    code: 'USER_NOT_ACTIVE',
                    status: status || HTTP_STATUS_FORBIDDEN
                };
            }

            if (data.error_number === ERROR_NUMBER_AUTHORIZATION_REQUIRED) {
                return {
                    message: i18n.t('auth.invalidCredentials'),
                    code: 'AUTHORIZATION_REQUIRED',
                    status: status || HTTP_STATUS_UNAUTHORIZED
                };
            }

            if (data.error_number === ERROR_NUMBER_WRONG_AUTHENTICATION_TOKEN) {
                return {
                    message: i18n.t('auth.invalidCredentials'),
                    code: 'WRONG_AUTHENTICATION_TOKEN',
                    status: status || HTTP_STATUS_UNAUTHORIZED
                };
            }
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

        if (status === HTTP_STATUS_UNAUTHORIZED) {
            return {
                message: i18n.t('auth.invalidCredentials'),
                code: 'INVALID_CREDENTIALS',
                status: HTTP_STATUS_UNAUTHORIZED
            };
        }

        if (status === HTTP_STATUS_FORBIDDEN) {
            return {
                message: i18n.t('auth.activateAccount'),
                code: 'EMAIL_NOT_VERIFIED',
                status: HTTP_STATUS_FORBIDDEN
            };
        }

        if (status === HTTP_STATUS_CONFLICT) {
            return {
                message: 'Email уже занят',
                code: 'EMAIL_TAKEN',
                status: HTTP_STATUS_CONFLICT
            };
        }

        return {
            message: i18n.t('auth.serviceUnavailable'),
            code: 'UNKNOWN_ERROR',
            status: status || HTTP_STATUS_NO_RESPONSE
        };
    }

    if (isErrorResponse(error)) {
        const responseData = error.response?.data;
        const data = isApiErrorData(responseData) ? responseData : undefined;

        if (data?.error_number !== undefined) {
            if (data.error_number === ERROR_NUMBER_INVALID_CREDENTIALS) {
                return {
                    message: i18n.t('auth.invalidCredentials'),
                    code: 'INVALID_CREDENTIALS',
                    status: HTTP_STATUS_BAD_REQUEST
                };
            }

            if (data.error_number === ERROR_NUMBER_USER_NOT_EXIST) {
                return {
                    message: i18n.t('auth.invalidCredentials'),
                    code: 'INVALID_CREDENTIALS',
                    status: HTTP_STATUS_BAD_REQUEST
                };
            }

            if (data.error_number === ERROR_NUMBER_USER_NOT_ACTIVE) {
                return {
                    message: i18n.t('auth.activateAccount'),
                    code: 'USER_NOT_ACTIVE',
                    status: HTTP_STATUS_FORBIDDEN
                };
            }

            if (data.error_number === ERROR_NUMBER_AUTHORIZATION_REQUIRED) {
                return {
                    message: i18n.t('auth.invalidCredentials'),
                    code: 'AUTHORIZATION_REQUIRED',
                    status: HTTP_STATUS_UNAUTHORIZED
                };
            }

            if (data.error_number === ERROR_NUMBER_WRONG_AUTHENTICATION_TOKEN) {
                return {
                    message: i18n.t('auth.invalidCredentials'),
                    code: 'WRONG_AUTHENTICATION_TOKEN',
                    status: HTTP_STATUS_UNAUTHORIZED
                };
            }
        }

        return {
            message: i18n.t('auth.serviceUnavailable'),
            code: 'UNKNOWN_ERROR',
            status: HTTP_STATUS_NO_RESPONSE
        };
    }

    return {
        message: error.message || i18n.t('auth.serviceUnavailable'),
        code: 'UNKNOWN_ERROR'
    };
};

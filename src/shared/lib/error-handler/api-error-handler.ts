import { AxiosError } from 'axios';

import {
    HTTP_STATUS_BAD_REQUEST,
    HTTP_STATUS_UNAUTHORIZED,
    HTTP_STATUS_FORBIDDEN,
    HTTP_STATUS_CONFLICT,
    HTTP_STATUS_INTERNAL_SERVER_ERROR,
    HTTP_STATUS_NO_RESPONSE,
    ERROR_NUMBER_INVALID_CREDENTIALS,
    ERROR_NUMBER_INCORRECT_LOGIN_OR_PASSWORD,
    ERROR_NUMBER_USER_NOT_EXIST,
    ERROR_NUMBER_USER_NOT_ACTIVE,
    ERROR_NUMBER_WRONG_ACTIVATION_KEY
} from 'shared/constants';
import { isErrorResponse, type ErrorResponse } from 'shared/lib/forms/types';
import { i18n } from 'shared/lib/i18n';

import { isAuthorizationError, handleAuthorizationError } from '../auth-error-handler';

import type { ApiError } from 'shared/types/errors';

export interface ApiErrorResponse {
    message: string;
    code?: string;
    status?: number;
}

function isApiErrorData(data: unknown): data is ApiError {
    return typeof data === 'object' && data !== null;
}

function handleErrorNumber(
    errorNumber: number,
    defaultStatus: number = HTTP_STATUS_BAD_REQUEST
): ApiErrorResponse | null {
    if (errorNumber === ERROR_NUMBER_INVALID_CREDENTIALS || errorNumber === ERROR_NUMBER_INCORRECT_LOGIN_OR_PASSWORD) {
        return {
            message: i18n.t('auth.invalidCredentials'),
            code: 'INVALID_CREDENTIALS',
            status: defaultStatus
        };
    }

    if (errorNumber === ERROR_NUMBER_USER_NOT_EXIST) {
        return {
            message: i18n.t('auth.invalidCredentials'),
            code: 'INVALID_CREDENTIALS',
            status: defaultStatus
        };
    }

    if (errorNumber === ERROR_NUMBER_USER_NOT_ACTIVE) {
        return {
            message: i18n.t('auth.activateAccount'),
            code: 'USER_NOT_ACTIVE',
            status: HTTP_STATUS_FORBIDDEN
        };
    }

    if (errorNumber === ERROR_NUMBER_WRONG_ACTIVATION_KEY) {
        return {
            message: i18n.t('auth.wrongConfirmationCode'),
            code: 'WRONG_ACTIVATION_KEY',
            status: HTTP_STATUS_BAD_REQUEST
        };
    }

    return null;
}

function handleAuthError(status?: number): ApiErrorResponse {
    handleAuthorizationError();

    return {
        message: i18n.t('auth.invalidCredentials'),
        code: 'AUTHORIZATION_REQUIRED',
        status: status || HTTP_STATUS_UNAUTHORIZED
    };
}

function processResponseData(
    responseData: unknown,
    status?: number
): ApiErrorResponse | null {
    if (isAuthorizationError(responseData)) {
        return handleAuthError(status);
    }

    const data = isApiErrorData(responseData) ? responseData : undefined;

    const rawErrorNumber = data?.error_number;
    const errorNumber = typeof rawErrorNumber === 'number'
        ? rawErrorNumber
        : Number(rawErrorNumber);
    if (!Number.isNaN(errorNumber)) {
        const errorNumberResult = handleErrorNumber(
            errorNumber,
            status || HTTP_STATUS_BAD_REQUEST
        );

        if (errorNumberResult) {
            return errorNumberResult;
        }
    }

    return null;
}

export const handleApiError = (error: Error | AxiosError | ErrorResponse): ApiErrorResponse => {
    if (error instanceof AxiosError) {
        const status = error.response?.status;
        const responseData = error.response?.data;
        const data = isApiErrorData(responseData) ? responseData : undefined;

        const processedError = processResponseData(responseData, status);

        if (processedError) {
            return processedError;
        }

        const isServerError = status !== undefined && status >= HTTP_STATUS_INTERNAL_SERVER_ERROR;
        if (!error.response || status === HTTP_STATUS_NO_RESPONSE || isServerError) {
            if (status === HTTP_STATUS_INTERNAL_SERVER_ERROR && data?.result?.includes('User already exists')) {
                return {
                    message: i18n.t('auth.emailTaken'),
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
                message: i18n.t('auth.emailTaken'),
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
        const processedError = processResponseData(responseData);

        if (processedError) {
            return processedError;
        }

        const data = isApiErrorData(responseData) ? responseData : undefined;
        const description = typeof data?.description === 'string' ? data.description.toLowerCase() : '';
        if (description.includes('incorrect login') || description.includes('incorrect password') || description.includes('invalid credential')) {
            return {
                message: i18n.t('auth.invalidCredentials'),
                code: 'INVALID_CREDENTIALS',
                status: HTTP_STATUS_BAD_REQUEST
            };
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

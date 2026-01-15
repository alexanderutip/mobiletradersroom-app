import type { ApiError } from 'shared/types/errors';

export interface ServerValidationErrors {
    [fieldName: string]: Array<string>;
}

export interface FieldNameMapping {
    [serverFieldName: string]: string;
}

export interface ServerValidationResult {
    hasFieldErrors: boolean;
    description?: string;
}

export interface ErrorResponse {
    response?: {
        data?: ApiError;
    };
}

export function isErrorResponse(error: Error | ErrorResponse | null | undefined): error is ErrorResponse {
    return (
        typeof error === 'object'
        && error !== null
        && 'response' in error
        && typeof error.response === 'object'
        && error.response !== null
    );
}

export function isServerErrorResponse(
    data: object | null | undefined
): data is ApiError {
    if (typeof data !== 'object' || data === null || Array.isArray(data)) {
        return false;
    }

    if (!('result' in data) || typeof data.result !== 'string') {
        return false;
    }

    if ('errors' in data && data.errors !== undefined) {
        const { errors } = data;

        return (
            typeof errors === 'object'
            && errors !== null
            && !Array.isArray(errors)
        );
    }

    return true;
}

export function isValidationMessages(
    value: string | Array<string> | null | undefined
): value is string | Array<string> {
    if (value === null || value === undefined) {
        return false;
    }

    if (Array.isArray(value)) {
        return value.length > 0 && value.some((msg) => typeof msg === 'string' && msg.trim().length > 0);
    }

    return typeof value === 'string' && value.trim().length > 0;
}

export function extractErrorMessage(messages: string | Array<string>): string {
    if (Array.isArray(messages)) {
        return messages.length > 0 ? messages[0] : 'Ошибка валидации';
    }

    return messages;
}

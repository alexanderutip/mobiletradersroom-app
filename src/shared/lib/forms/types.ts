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
        data?: ServerErrorResponse;
    };
}

export interface ServerErrorResponse {
    description?: string;
    errors?: Record<string, string | Array<string>>;
}

export function isErrorResponse(error: Error | ErrorResponse | unknown): error is ErrorResponse {
    return (
        typeof error === 'object'
        && error !== null
        && 'response' in error
        && typeof error.response === 'object'
        && error.response !== null
    );
}

export function isServerErrorResponse(data: unknown): data is ServerErrorResponse {
    if (typeof data !== 'object' || data === null || Array.isArray(data)) {
        return false;
    }

    if ('errors' in data) {
        const errorData: { errors?: unknown } = data;
        const { errors } = errorData;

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

import { AxiosError } from 'axios';
import { UseFormSetError, FieldValues, FieldPath } from 'react-hook-form';

import {
    isErrorResponse,
    isServerErrorResponse,
    isValidationMessages,
    extractErrorMessage,
    type ErrorResponse,
    type FieldNameMapping,
    type ServerErrorResponse,
    type ServerValidationResult
} from './types';

function isError(error: unknown): error is Error {
    return error instanceof Error;
}

function isAxiosError(error: unknown): error is AxiosError {
    return error instanceof AxiosError;
}

function getResponseData(error: Error | AxiosError | ErrorResponse): ServerErrorResponse | null {
    if (error instanceof AxiosError) {
        const data = error.response?.data;
        if (data && typeof data === 'object' && data !== null && isServerErrorResponse(data)) {
            return data;
        }
    } else if (isErrorResponse(error)) {
        const data = error.response?.data;
        if (data && isServerErrorResponse(data)) {
            return data;
        }
    }

    return null;
}

function isValidFieldPath<TFieldValues extends FieldValues>(
    fieldName: string,
    fieldMapping?: FieldNameMapping
): fieldName is FieldPath<TFieldValues> {
    const mappedName = fieldMapping?.[fieldName] || fieldName;

    return typeof mappedName === 'string' && mappedName.length > 0;
}

export const setServerValidationErrors = <TFieldValues extends FieldValues>(
    error: unknown,
    setError: UseFormSetError<TFieldValues>,
    fieldMapping?: FieldNameMapping
): ServerValidationResult => {
    if (isAxiosError(error)) {
        const responseData = getResponseData(error);

        return processResponseData(responseData, setError, fieldMapping);
    }

    if (isError(error) || isErrorResponse(error)) {
        const responseData = getResponseData(error);

        return processResponseData(responseData, setError, fieldMapping);
    }

    return {
        hasFieldErrors: false
    };
};

function processResponseData<TFieldValues extends FieldValues>(
    responseData: ServerErrorResponse | null,
    setError: UseFormSetError<TFieldValues>,
    fieldMapping?: FieldNameMapping
): ServerValidationResult {
    if (!responseData) {
        return {
            hasFieldErrors: false
        };
    }

    const description = typeof responseData.description === 'string' ? responseData.description : undefined;

    if (!responseData.errors) {
        return {
            hasFieldErrors: false,
            description
        };
    }

    const validationErrors = responseData.errors;
    let hasErrors = false;

    const hasNonEmptyErrors = Object.values(validationErrors).some((messages) =>
        isValidationMessages(messages)
    );

    if (hasNonEmptyErrors) {
        Object.entries(validationErrors).forEach(([serverFieldName, messages]) => {
            if (!isValidationMessages(messages)) {
                return;
            }

            const formFieldName = fieldMapping?.[serverFieldName] || serverFieldName;

            if (!isValidFieldPath<TFieldValues>(formFieldName, fieldMapping)) {
                return;
            }

            const fieldPath = formFieldName;
            const errorMessage = extractErrorMessage(messages);

            if (errorMessage.trim().length > 0) {
                setError(fieldPath, {
                    type: 'server',
                    message: errorMessage
                }, {
                    shouldFocus: false
                });
                hasErrors = true;
            }
        });
    }

    return {
        hasFieldErrors: hasErrors,
        description: hasErrors ? undefined : description
    };
}

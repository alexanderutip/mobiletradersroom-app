import { AxiosError } from 'axios';

import {
    isErrorResponse,
    extractErrorMessage,
    type ErrorResponse,
    type FieldNameMapping,
    type ServerValidationResult
} from './types';

import type { UseFormSetError, FieldValues, FieldPath } from 'react-hook-form';
import type { ApiError } from 'shared/types/errors';

function isValidFieldPath<TFieldValues extends FieldValues>(
    fieldName: string,
    fieldMapping?: FieldNameMapping
): fieldName is FieldPath<TFieldValues> {
    const mappedName = fieldMapping?.[fieldName] || fieldName;

    return typeof mappedName === 'string' && mappedName.length > 0;
}

export const setServerValidationErrors = <TFieldValues extends FieldValues>(
    error: Error | AxiosError | ErrorResponse | null | undefined,
    setError: UseFormSetError<TFieldValues>,
    fieldMapping?: FieldNameMapping
): ServerValidationResult => {
    if (!error) {
        return {
            hasFieldErrors: false
        };
    }

    if (error instanceof AxiosError || isErrorResponse(error)) {
        return processResponseData(error.response?.data, setError, fieldMapping);
    }

    return {
        hasFieldErrors: false
    };
};

function processResponseData<TFieldValues extends FieldValues>(
    responseData: ApiError | null,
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
        Array.isArray(messages) && messages.length > 0
    );

    if (hasNonEmptyErrors) {
        Object.entries(validationErrors).forEach(([serverFieldName, messages]) => {
            if (!Array.isArray(messages) || messages.length === 0) {
                return;
            }

            const formFieldName = fieldMapping?.[serverFieldName] || serverFieldName;

            if (!isValidFieldPath<TFieldValues>(formFieldName, fieldMapping)) {
                return;
            }

            const errorMessage = extractErrorMessage(messages);

            if (errorMessage.trim().length > 0) {
                setError(formFieldName, {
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

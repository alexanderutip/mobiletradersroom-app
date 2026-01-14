import { UseFormSetError, FieldValues, FieldPath } from 'react-hook-form';
import { AxiosError } from 'axios';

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

export const setServerValidationErrors = <TFieldValues extends FieldValues>(
    error: unknown,
    setError: UseFormSetError<TFieldValues>,
    fieldMapping?: FieldNameMapping
): ServerValidationResult => {
    let responseData: unknown = null;

    if (error instanceof AxiosError) {
        responseData = error.response?.data;
    } else if (error && typeof error === 'object' && error !== null && 'response' in error) {
        const errorWithResponse = error as {
            response?: {
                data?: unknown;
            };
        };
        responseData = errorWithResponse.response?.data;
    }

    if (responseData && typeof responseData === 'object' && responseData !== null) {
        const data = responseData as Record<string, unknown>;
        const description = typeof data.description === 'string' ? data.description : undefined;

        if (data.errors && typeof data.errors === 'object' && data.errors !== null && !Array.isArray(data.errors)) {
            const validationErrors = data.errors as Record<string, unknown>;
            let hasErrors = false;

            const hasNonEmptyErrors = Object.values(validationErrors).some((messages) => {
                if (messages === null || messages === undefined) {
                    return false;
                }
                if (Array.isArray(messages)) {
                    return messages.length > 0 && messages.some((msg) => String(msg).trim().length > 0);
                }

                return String(messages).trim().length > 0;
            });

            if (hasNonEmptyErrors) {
                Object.entries(validationErrors).forEach(([serverFieldName, messages]) => {
                    if (messages !== null && messages !== undefined) {
                        const formFieldName = fieldMapping?.[serverFieldName] || serverFieldName;
                        const fieldPath = formFieldName as FieldPath<TFieldValues>;
                        let errorMessage: string;

                        if (Array.isArray(messages)) {
                            errorMessage = messages.length > 0 ? String(messages[0]) : 'Ошибка валидации';
                        } else {
                            errorMessage = String(messages);
                        }

                        if (errorMessage && errorMessage.trim().length > 0) {
                            try {
                                setError(fieldPath, {
                                    type: 'server',
                                    message: errorMessage,
                                    shouldFocus: false
                                });
                                hasErrors = true;
                            } catch (setErrorErr) {
                                console.error(`Failed to set error for field "${fieldPath}":`, setErrorErr);
                            }
                        }
                    }
                });
            }

            return {
                hasFieldErrors: hasErrors,
                description: hasErrors ? undefined : description
            };
        }

        return {
            hasFieldErrors: false,
            description
        };
    }

    return {
        hasFieldErrors: false
    };
};

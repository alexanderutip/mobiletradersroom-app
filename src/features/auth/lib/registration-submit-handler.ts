import { AxiosError } from 'axios';

import { handleApiError } from 'shared/lib/error-handler/api-error-handler';
import { setServerValidationErrors, type FieldNameMapping } from 'shared/lib/forms';
import { localStorage } from 'shared/lib/storage';

import type { Country } from 'entities/country';
import type { UseFormSetError } from 'react-hook-form';
import type { NavigateFunction } from 'react-router-dom';

export interface RegistrationFormSubmitData {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    country: string;
    phone: string;
}

export interface CreateRegistrationSubmitHandlerParams<T extends RegistrationFormSubmitData> {
    registerMutation: { mutateAsync: (payload: RegistrationSubmitPayload) => Promise<unknown> };
    navigate: NavigateFunction;
    setError: UseFormSetError<T>;
    selectedCountry: Country | null;
}

export interface RegistrationSubmitPayload {
    email: string;
    password: string;
    passwordRepeat: string;
    name: string;
    surname: string;
    country?: string;
    phone?: string;
}

const FIELD_MAPPING: FieldNameMapping = {
    name: 'firstName',
    surname: 'lastName'
};

export function createRegistrationSubmitHandler<T extends RegistrationFormSubmitData>({
    registerMutation,
    navigate,
    setError,
    selectedCountry
}: CreateRegistrationSubmitHandlerParams<T>) {
    return async (data: T) => {
        try {
            await registerMutation.mutateAsync({
                email: data.email,
                password: data.password,
                passwordRepeat: data.password,
                name: data.firstName,
                surname: data.lastName,
                country: selectedCountry ? selectedCountry.code : undefined,
                phone: data.phone || undefined
            });

            navigate('/email-verification', { state: { email: data.email } });
        } catch (error) {
            if (!(error instanceof Error) && !(error instanceof AxiosError)) {
                return;
            }

            if (error instanceof AxiosError) {
                const requestResponseData = {
                    timestamp: new Date().toISOString(),
                    request: error.config || null,
                    response: error.response?.data || null
                };
                localStorage.set('last_registration_error', requestResponseData);
            }

            const validationResult = setServerValidationErrors(
                error,
                setError,
                FIELD_MAPPING
            );

            if (!validationResult.hasFieldErrors) {
                const apiError = handleApiError(error);
                const errorMessage = validationResult.description
                    || apiError.message
                    || 'auth.serviceUnavailable';
                setError('root', {
                    type: 'manual',
                    message: errorMessage
                });
            }
        }
    };
}

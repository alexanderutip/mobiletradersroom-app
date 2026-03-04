import { AxiosError } from 'axios';

import { handleApiError } from 'shared/lib/error-handler/api-error-handler';
import { setServerValidationErrors } from 'shared/lib/forms';
import { localStorage, sessionStorage } from 'shared/lib/storage';

import type { CreateRegistrationSubmitHandlerParams } from './types';
import type { RegistrationFormData } from '../../ui/registration-form/types';

export type { CreateRegistrationSubmitHandlerParams, RegistrationSubmitPayload } from './types';

export function createRegistrationSubmitHandler({
    registerMutation,
    navigate,
    setError,
    selectedCountry
}: CreateRegistrationSubmitHandlerParams) {
    return async (data: RegistrationFormData) => {
        try {
            await registerMutation.mutateAsync({
                email: data.email,
                password: data.password,
                passwordRepeat: data.password,
                name: data.name,
                surname: data.surname,
                country: selectedCountry ? selectedCountry.code : undefined,
                phone: data.phone || undefined
            });

            sessionStorage.remove('pendingActivationPassword');
            sessionStorage.remove('pendingActivationEmail');
            navigate('/login', {
                state: { activationLinkSent: true, email: data.email },
                replace: true
            });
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

            const validationResult = setServerValidationErrors(error, setError);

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

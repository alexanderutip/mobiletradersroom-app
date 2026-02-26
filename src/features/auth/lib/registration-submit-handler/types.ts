import type { RegistrationFormData } from '../../ui/registration-form/types';
import type { Country } from 'entities/country';
import type { UseFormSetError } from 'react-hook-form';
import type { NavigateFunction } from 'react-router-dom';

export interface CreateRegistrationSubmitHandlerParams {
    registerMutation: { mutateAsync: (payload: RegistrationSubmitPayload) => Promise<unknown> };
    navigate: NavigateFunction;
    setError: UseFormSetError<RegistrationFormData>;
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

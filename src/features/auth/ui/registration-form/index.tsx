import { zodResolver } from '@hookform/resolvers/zod';
import { Alert } from '@mui/material';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

import { ControlledInput } from 'shared/lib/forms';
import { useTranslation } from 'shared/lib/i18n';
import { localStorage } from 'shared/lib/storage';
import { Button } from 'shared/ui';

import { useRegister } from '../../api/use-register';
import { MAX_REGISTRATION_PASSWORD_LENGTH } from '../../constants';
import { createRegistrationSchema } from '../../lib/registration-schema';
import { createRegistrationSubmitHandler } from '../../lib/registration-submit-handler';

import { RegistrationCountryField } from './registration-country-field';
import { RegistrationDocumentsSection } from './registration-documents-section';
import { RegistrationEmailField } from './registration-email-field';

import type { RegistrationFormData } from './types';
import type { Country } from 'entities/country';

import { StyledForm, StyledButtonsContainer } from './styled';

export const RegistrationForm = () => {
    const navigate = useNavigate();
    const { t } = useTranslation();

    const registerMutation = useRegister();
    const { isPending } = registerMutation;

    const {
        control,
        handleSubmit,
        setError,
        setValue,
        clearErrors,
        watch,
        trigger,
        formState: { errors, isValid }
    } = useForm<RegistrationFormData>({
        resolver: zodResolver(createRegistrationSchema()),
        defaultValues: {
            email: localStorage.get('lastEmail') || '',
            password: '',
            firstName: '',
            lastName: '',
            country: '',
            phone: ''
        },
        mode: 'onChange'
    });

    const phone = watch('phone');
    const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
    const [areAllDocumentsAgreed, setAreAllDocumentsAgreed] = useState(true);

    useEffect(() => {
        trigger();
    }, [trigger]);

    const submitForm = createRegistrationSubmitHandler({
        registerMutation,
        navigate,
        setError,
        selectedCountry
    });

    const isFormValid = (): boolean => isValid && areAllDocumentsAgreed;

    return (
        <StyledForm onSubmit={handleSubmit(submitForm)}>
            <RegistrationEmailField
                control={control}
                setError={setError}
            />

            <ControlledInput
                name="password"
                control={control}
                label={t('auth.password')}
                type="password"
                fullWidth
                autoComplete="new-password"
                showPasswordToggle
                maxLength={MAX_REGISTRATION_PASSWORD_LENGTH}
            />

            <ControlledInput
                name="firstName"
                control={control}
                label={t('auth.firstName')}
                type="text"
                fullWidth
                autoComplete="given-name"
                showClearButton
            />

            <ControlledInput
                name="lastName"
                control={control}
                label={t('auth.lastName')}
                type="text"
                fullWidth
                autoComplete="family-name"
                showClearButton
            />

            <RegistrationCountryField
                control={control}
                setValue={setValue}
                setError={setError}
                clearErrors={clearErrors}
                phone={phone}
                onSelectedCountryChange={setSelectedCountry}
            />

            <ControlledInput
                name="phone"
                control={control}
                label={t('auth.phone')}
                type="tel"
                fullWidth
                autoComplete="tel"
                showClearButton
            />

            <RegistrationDocumentsSection
                onAgreementsValidityChange={setAreAllDocumentsAgreed}
            />

            {errors.root !== undefined && (
                <Alert severity="error">
                    {errors.root.message ? t(errors.root.message) : errors.root.message}
                </Alert>
            )}

            <StyledButtonsContainer>
                <Button
                    type="submit"
                    variant="primary"
                    fullWidth
                    disabled={isPending || !isFormValid()}
                >
                    {isPending ? t('auth.register') + '...' : t('auth.register')}
                </Button>
            </StyledButtonsContainer>
        </StyledForm>
    );
};

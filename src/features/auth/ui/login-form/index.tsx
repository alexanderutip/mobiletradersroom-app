import { AxiosError } from 'axios';
import { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

import { handleApiError } from 'shared/lib/error-handler/api-error-handler';
import { ControlledInput, setServerValidationErrors } from 'shared/lib/forms';
import { useTranslation } from 'shared/lib/i18n';
import { localStorage } from 'shared/lib/storage';
import { Button, Input } from 'shared/ui';

import { useLogin } from '../../api/use-login';
import {
    MAX_EMAIL_LENGTH,
    MIN_EMAIL_LENGTH,
    MIN_EMAIL_LENGTH_FOR_VALIDATION,
    EMAIL_REGEX
} from '../../constants';
import { useAuthStore } from '../../model/auth-store';

import type { LoginFormData } from '../../types';

import { StyledForm } from './styled';

export const LoginForm = () => {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const loginMutation = useLogin();
    const { isPending } = loginMutation;
    const setAuth = useAuthStore((state) => state.setAuth);

    const {
        control,
        handleSubmit,
        setError,
        trigger,
        formState: { isValid }
    } = useForm<LoginFormData>({
        defaultValues: {
            email: localStorage.get('lastEmail') || '',
            password: ''
        },
        mode: 'onChange'
    });

    useEffect(() => {
        trigger();
    }, [trigger]);

    const submitForm = async (data: LoginFormData) => {
        try {
            const response = await loginMutation.mutateAsync(data);
            setAuth({
                id: String(response.userId),
                email: data.email,
                isEmailVerified: true
            }, response);
            navigate('/', { replace: true });
        } catch (error) {
            if (!(error instanceof Error) && !(error instanceof AxiosError)) {
                return;
            }

            const validationResult = setServerValidationErrors(error, setError);

            if (validationResult.hasFieldErrors) {
                await trigger();
            } else {
                const apiError = handleApiError(error);

                if (apiError.code === 'INVALID_CREDENTIALS') {
                    setError('email', {
                        type: 'manual',
                        message: 'auth.invalidCredentials'
                    }, { shouldFocus: false });
                    setError('password', {
                        type: 'manual',
                        message: 'auth.invalidCredentials'
                    }, { shouldFocus: false });
                } else if (apiError.code === 'EMAIL_NOT_VERIFIED' || apiError.code === 'USER_NOT_ACTIVE') {
                    navigate('/email-verification', { state: { email: data.email } });
                } else {
                    const errorMessage = validationResult.description || apiError.message || 'auth.serviceUnavailable';
                    setError('email', {
                        type: 'manual',
                        message: errorMessage
                    }, { shouldFocus: false });
                    setError('password', {
                        type: 'manual',
                        message: errorMessage
                    }, { shouldFocus: false });
                }
            }
        }
    };

    return (
        <StyledForm onSubmit={handleSubmit(submitForm)}>
            <Controller
                name="email"
                control={control}
                rules={{
                    required: 'auth.emailPlaceholder',
                    validate: {
                        hasAt: (value) => value.includes('@') || 'auth.emailMustContainAt',
                        minLength: (value) => value.length > MIN_EMAIL_LENGTH_FOR_VALIDATION || 'auth.invalidEmail',
                        emailRegex: (value) => EMAIL_REGEX.test(value) || 'auth.invalidEmail',
                        lengthRange: (value) => (value.length >= MIN_EMAIL_LENGTH && value.length <= MAX_EMAIL_LENGTH) || 'auth.invalidEmail'
                    }
                }}
                render={({ field, fieldState }) => {
                    const hasValue = field.value !== undefined && field.value !== null && String(field.value).trim() !== '';
                    const shouldShowError = fieldState.isDirty
                        || fieldState.isTouched
                        || fieldState.error?.type === 'manual'
                        || fieldState.error?.type === 'server'
                        || (Boolean(fieldState.error) && hasValue);
                    const errorMessage = shouldShowError && fieldState.error?.message
                        ? t(fieldState.error.message) : undefined;

                    return (
                        <Input
                            {...field}
                            label={t('auth.email')}
                            type="email"
                            fullWidth
                            autoComplete="email"
                            autoCapitalize="none"
                            maxLength={MAX_EMAIL_LENGTH}
                            error={errorMessage}
                            showClearButton
                            onChange={(e) => {
                                field.onChange(e);
                                if (e.target.value) {
                                    localStorage.set('lastEmail', e.target.value);
                                } else {
                                    localStorage.remove('lastEmail');
                                }
                            }}
                        />
                    );
                }}
            />

            <ControlledInput
                name="password"
                control={control}
                rules={{
                    required: 'auth.passwordPlaceholder'
                }}
                label={t('auth.password')}
                type="password"
                fullWidth
                autoComplete="current-password"
                showPasswordToggle
            />

            <Button
                type="submit"
                variant="primary"
                fullWidth
                disabled={isPending || !isValid}
            >
                {isPending ? t('auth.login') + '...' : t('auth.login')}
            </Button>
        </StyledForm>
    );
};

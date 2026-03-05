import { AxiosError } from 'axios';
import { useForm, Controller } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

import { handleApiError } from 'shared/lib/error-handler/api-error-handler';
import { ControlledInput, setServerValidationErrors } from 'shared/lib/forms';
import { useTranslation } from 'shared/lib/i18n';
import { localStorage } from 'shared/lib/storage';
import { Button, Input } from 'shared/ui';

import { loginACS } from '../../api/auth-api';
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
    const setAcsCredentials = useAuthStore((state) => state.setAcsCredentials);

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
        mode: 'all'
    });

    const submitForm = async (data: LoginFormData) => {
        try {
            const response = await loginMutation.mutateAsync(data);
            setAuth({
                id: String(response.userId),
                email: data.email,
                isEmailVerified: true
            }, response);

            try {
                const acsResponse = await loginACS(response.token);

                setAcsCredentials(String(acsResponse.token), String(acsResponse.acsUserId));
            } catch {}

            navigate('/', { replace: true });
        } catch (error) {
            if (!(error instanceof Error) && !(error instanceof AxiosError)) {
                return;
            }

            const validationResult = setServerValidationErrors(error, setError);

            if (!validationResult.hasFieldErrors) {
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
                    const msg = 'auth.activateAccount';
                    setError('email', { type: 'manual', message: msg }, { shouldFocus: false });
                    setError('password', { type: 'manual', message: msg }, { shouldFocus: false });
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
                    const isServerError = fieldState.error?.type === 'manual';
                    const errorMessage = fieldState.error?.message
                        ? t(fieldState.error.message)
                        : undefined;
                    const error = isServerError ? '' : errorMessage;

                    return (
                        <Input
                            {...field}
                            label={t('auth.email')}
                            type="email"
                            fullWidth
                            autoComplete="email"
                            autoCapitalize="none"
                            maxLength={MAX_EMAIL_LENGTH}
                            error={error}
                            showClearButton
                            onChange={(e) => {
                                field.onChange(e);

                                if (e.target.value) {
                                    localStorage.set('lastEmail', e.target.value);
                                } else {
                                    localStorage.remove('lastEmail');
                                }

                                trigger('email');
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
                showErrorTextOnlyForValidation
                onChangeAfter={() => trigger('password')}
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

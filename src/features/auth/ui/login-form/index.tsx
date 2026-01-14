import { useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { Alert } from '@mui/material';
import {
    MAX_EMAIL_LENGTH,
    MAX_PASSWORD_LENGTH,
    MIN_EMAIL_LENGTH,
    MIN_EMAIL_LENGTH_FOR_VALIDATION,
    MIN_PASSWORD_LENGTH,
    EMAIL_REGEX
} from '../../constants';
import { Button, Input } from 'shared/ui';
import { ControlledInput, setServerValidationErrors } from 'shared/lib/forms';
import { useLogin } from '../../api/use-login';
import { useAuthStore } from '../../model/auth-store';
import { useTranslation } from 'shared/lib/i18n';
import { handleApiError } from 'shared/lib/error-handler/api-error-handler';
import { localStorage } from 'shared/lib/storage';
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
        watch,
        formState: { errors }
    } = useForm<LoginFormData>({
        defaultValues: {
            email: localStorage.get('lastEmail') || '',
            password: ''
        },
        mode: 'onBlur'
    });

    const email = watch('email');
    const password = watch('password');
    const isFormValid = Boolean(email && password && !errors.email && !errors.password);

    const onSubmit = async (data: LoginFormData) => {
        try {
            const response = await loginMutation.mutateAsync(data);
            setAuth({
                id: String(response.userId),
                email: data.email,
                isEmailVerified: true
            }, response);
            navigate('/', { replace: true });
        } catch (error) {
            const validationResult = setServerValidationErrors(error, setError);

            if (validationResult.hasFieldErrors) {
                await trigger();
            } else {
                const apiError = handleApiError(error);
                const errorMessage = validationResult.description || apiError.message;

                setError('root', {
                    type: 'manual',
                    message: errorMessage
                });

                if (apiError.code === 'EMAIL_NOT_VERIFIED' || apiError.code === 'USER_NOT_ACTIVE') {
                    navigate('/email-verification', { state: { email: data.email } });
                }
            }
        }
    };

    return (
        <StyledForm onSubmit={handleSubmit(onSubmit)}>
            <Controller
                name="email"
                control={control}
                rules={{
                    required: t('auth.emailPlaceholder'),
                    validate: {
                        hasAt: (value) => value.includes('@') || t('auth.emailMustContainAt'),
                        minLength: (value) => value.length > MIN_EMAIL_LENGTH_FOR_VALIDATION || t('auth.invalidEmail'),
                        emailRegex: (value) => EMAIL_REGEX.test(value) || t('auth.invalidEmail'),
                        lengthRange: (value) => (value.length >= MIN_EMAIL_LENGTH && value.length <= MAX_EMAIL_LENGTH) || t('auth.invalidEmail')
                    }
                }}
                render={({ field, fieldState }) => (
                    <Input
                        {...field}
                        label={t('auth.email')}
                        type="email"
                        fullWidth
                        autoComplete="email"
                        autoCapitalize="none"
                        maxLength={MAX_EMAIL_LENGTH}
                        error={fieldState.error?.message}
                        onChange={(e) => {
                            field.onChange(e);
                            if (e.target.value) {
                                localStorage.set('lastEmail', e.target.value);
                            }
                        }}
                    />
                )}
            />

            <ControlledInput
                name="password"
                control={control}
                rules={{
                    required: t('auth.passwordPlaceholder'),
                    minLength: {
                        value: MIN_PASSWORD_LENGTH,
                        message: t('auth.passwordMinLength')
                    },
                    maxLength: {
                        value: MAX_PASSWORD_LENGTH,
                        message: t('auth.passwordMaxLength')
                    }
                }}
                label={t('auth.password')}
                type="password"
                fullWidth
                autoComplete="current-password"
                showPasswordToggle
                maxLength={MAX_PASSWORD_LENGTH}
            />

            {errors.root !== undefined && (
                <Alert severity="error">
                    {errors.root.message}
                </Alert>
            )}

            <Button
                type="submit"
                variant="primary"
                fullWidth
                disabled={isPending || !isFormValid}
            >
                {isPending ? t('auth.login') + '...' : t('auth.login')}
            </Button>
        </StyledForm>
    );
};

import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Alert } from '@mui/material';
import { MAX_EMAIL_LENGTH, MAX_PASSWORD_LENGTH } from '../../constants';
import { Button } from 'shared/ui';
import { ControlledInput, setServerValidationErrors } from 'shared/lib/forms';
import { useLogin } from '../../api/use-login';
import { useAuthStore } from '../../model/auth-store';
import { useTranslation } from 'shared/lib/i18n';
import { handleApiError } from 'shared/lib/error-handler/api-error-handler';
import { createLoginSchema } from '../../lib/login-schema';
import type { LoginFormData } from '../../types';
import { StyledForm } from './styled';

export const LoginForm = () => {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const loginMutation = useLogin();
    const setAuth = useAuthStore((state) => state.setAuth);

    const {
        control,
        handleSubmit,
        setError,
        trigger,
        watch,
        formState: { isSubmitting, errors }
    } = useForm<LoginFormData>({
        resolver: zodResolver(createLoginSchema(t)),
        defaultValues: {
            email: '',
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
            const hasFieldErrors = setServerValidationErrors(error, setError);

            if (hasFieldErrors) {
                await trigger();
            } else {
                const apiError = handleApiError(error);

                if (apiError.code === 'INVALID_CREDENTIALS') {
                    setError('root', {
                        type: 'manual',
                        message: t('auth.invalidCredentials')
                    });
                    setError('email', {
                        type: 'manual',
                        message: t('auth.invalidCredentials')
                    });
                    setError('password', {
                        type: 'manual',
                        message: t('auth.invalidCredentials')
                    });
                } else {
                    setError('root', {
                        type: 'manual',
                        message: apiError.message
                    });
                }

                if (apiError.code === 'EMAIL_NOT_VERIFIED' || apiError.code === 'USER_NOT_ACTIVE') {
                    navigate('/email-verification', { state: { email: data.email } });
                }
            }
        }
    };

    return (
        <StyledForm onSubmit={handleSubmit(onSubmit)}>
            <ControlledInput
                name="email"
                control={control}
                label={t('auth.email')}
                type="email"
                fullWidth
                autoComplete="email"
                autoCapitalize="none"
                maxLength={MAX_EMAIL_LENGTH}
            />

            <ControlledInput
                name="password"
                control={control}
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
                disabled={isSubmitting || !isFormValid}
            >
                {isSubmitting ? t('auth.login') + '...' : t('auth.login')}
            </Button>
        </StyledForm>
    );
};

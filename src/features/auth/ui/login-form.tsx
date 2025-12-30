import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MIN_PASSWORD_LENGTH, MIN_EMAIL_LENGTH, MAX_EMAIL_LENGTH, MAX_PASSWORD_LENGTH } from '../constants';
import { Button, Input } from 'shared/ui';
import { useLogin } from '../api/use-login';
import { useAuthStore } from '../model/auth-store';
import { useTranslation } from 'shared/lib/i18n';
import { validateEmail, validatePassword, isEmailValid, isPasswordValid } from '../lib/validation';
import { handleApiError } from 'shared/lib/error-handler/api-error-handler';
import type { LoginFormData } from '../types';

export const LoginForm = () => {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const [formData, setFormData] = useState<LoginFormData>({
        email: '',
        password: ''
    });
    const [errors, setErrors] = useState<Partial<Record<keyof LoginFormData, string>>>({});
    const [touched, setTouched] = useState<Partial<Record<keyof LoginFormData, boolean>>>({});
    const [apiError, setApiError] = useState<string | null>(null);

    const loginMutation = useLogin();
    const setAuth = useAuthStore((state) => state.setAuth);

    const validateField = (field: keyof LoginFormData, value: string): string | null => {
        if (field === 'email') {
            if (!value.trim()) {
                return t('auth.emailPlaceholder');
            }
            const error = validateEmail(value);

            return error ? t(error.key) : null;
        }

        if (field === 'password') {
            if (!value) {
                return t('auth.passwordPlaceholder');
            }
            const error = validatePassword(value, MIN_PASSWORD_LENGTH);

            return error ? t(error.key) : null;
        }

        return null;
    };

    const isFormValid = (): boolean => (
        isEmailValid(formData.email)
            && formData.email.length >= MIN_EMAIL_LENGTH
            && isPasswordValid(formData.password, MIN_PASSWORD_LENGTH)
    );

    const handleBlur = (field: keyof LoginFormData) => () => {
        setTouched((prev) => ({ ...prev, [field]: true }));
        const error = validateField(field, formData[field]);
        if (error) {
            setErrors((prev) => ({ ...prev, [field]: error }));
        }
    };

    const handleChange = (field: keyof LoginFormData) => (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const { value } = e.target;
        setFormData((prev) => ({ ...prev, [field]: value }));
        setApiError(null);

        if (errors[field]) {
            setErrors((prev) => ({ ...prev, [field]: undefined }));
        }

        if (touched[field]) {
            const error = validateField(field, value);
            if (error) {
                setErrors((prev) => ({ ...prev, [field]: error }));
            }
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setApiError(null);

        setTouched({ email: true, password: true });

        const emailError = validateField('email', formData.email);
        const passwordError = validateField('password', formData.password);

        if (emailError || passwordError) {
            setErrors({
                email: emailError || undefined,
                password: passwordError || undefined
            });

            return;
        }

        if (!isFormValid()) {
            return;
        }

        try {
            const response = await loginMutation.mutateAsync(formData);
            setAuth({
                id: String(response.userId),
                email: formData.email,
                isEmailVerified: true
            }, response);
            navigate('/', { replace: true });
        } catch (error) {
            const apiError = handleApiError(error);
            setApiError(apiError.message);

            if (apiError.code === 'INVALID_CREDENTIALS') {
                setErrors({
                    email: t('auth.invalidCredentials'),
                    password: t('auth.invalidCredentials')
                });
            }

            if (apiError.code === 'EMAIL_NOT_VERIFIED' || apiError.code === 'USER_NOT_ACTIVE') {
                navigate('/email-verification', { state: { email: formData.email } });
            }
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-4"
        >
            <Input
                label={t('auth.email')}
                type="email"
                value={formData.email}
                onChange={handleChange('email')}
                onBlur={handleBlur('email')}
                error={errors.email}
                fullWidth
                autoComplete="email"
                autoCapitalize="none"
                maxLength={MAX_EMAIL_LENGTH}
            />

            <Input
                label={t('auth.password')}
                type="password"
                value={formData.password}
                onChange={handleChange('password')}
                onBlur={handleBlur('password')}
                error={errors.password}
                fullWidth
                autoComplete="current-password"
                showPasswordToggle
                maxLength={MAX_PASSWORD_LENGTH}
            />

            {apiError !== null && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-sm text-red-600">
                        {apiError}
                    </p>
                </div>
            )}

            <Button
                type="submit"
                variant="primary"
                fullWidth
                disabled={loginMutation.isPending || !isFormValid()}
            >
                {loginMutation.isPending ? t('auth.login') + '...' : t('auth.login')}
            </Button>

            <div className="text-center mt-4">
                <button
                    type="button"
                    onClick={() => navigate('/password-recovery')}
                    className="text-sm text-blue-600 hover:text-blue-700 underline"
                >
                    {t('auth.passwordRecovery')}
                </button>
            </div>
        </form>
    );
};

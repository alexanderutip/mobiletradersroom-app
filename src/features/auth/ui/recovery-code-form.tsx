import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { MIN_REGISTRATION_PASSWORD_LENGTH, MAX_REGISTRATION_PASSWORD_LENGTH } from '../constants';
import { Button, Input } from 'shared/ui';
import { useVerifyRecoveryCode } from '../api/use-verify-recovery-code';
import { useAuthStore } from '../model/auth-store';
import { useTranslation } from 'shared/lib/i18n';
import { validatePassword, isPasswordValid } from '../lib/validation';
import { handleApiError } from 'shared/lib/error-handler/api-error-handler';

export const RecoveryCodeForm = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { t } = useTranslation();
    const [code, setCode] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [passwordRepeat, setPasswordRepeat] = useState('');
    const [errors, setErrors] = useState<{
        code?: string;
        newPassword?: string;
        passwordRepeat?: string;
    }>({});
    const [apiError, setApiError] = useState<string | null>(null);

    const email = (location.state as { email?: string })?.email || '';

    const verifyMutation = useVerifyRecoveryCode();
    const setAuth = useAuthStore((state) => state.setAuth);

    const validateCode = (value: string): string | null => {
        if (!value.trim()) {
            return t('auth.enterRecoveryCode');
        }

        return null;
    };

    const validateNewPassword = (value: string): string | null => {
        if (!value) {
            return t('auth.passwordPlaceholder');
        }

        const error = validatePassword(value, MIN_REGISTRATION_PASSWORD_LENGTH);

        return error ? t(error.key) : null;
    };

    const validatePasswordRepeat = (value: string): string | null => {
        if (!value) {
            return t('auth.confirmPassword');
        }

        if (value !== newPassword) {
            return t('auth.passwordsDoNotMatch');
        }

        return null;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setApiError(null);

        const codeError = validateCode(code);
        const newPasswordError = validateNewPassword(newPassword);
        const passwordRepeatError = validatePasswordRepeat(passwordRepeat);

        if (codeError || newPasswordError || passwordRepeatError) {
            setErrors({
                code: codeError || undefined,
                newPassword: newPasswordError || undefined,
                passwordRepeat: passwordRepeatError || undefined
            });

            return;
        }

        if (!isPasswordValid(newPassword, MIN_REGISTRATION_PASSWORD_LENGTH)) {
            setErrors({
                newPassword: t('auth.passwordMinLength')
            });

            return;
        }

        if (!email) {
            setApiError('Email не найден');

            return;
        }

        try {
            const response = await verifyMutation.mutateAsync({
                email,
                activationKey: code.trim(),
                newPassword,
                passwordRepeat
            });

            if (response.token && response.userId) {
                setAuth({
                    id: String(response.userId),
                    email: response.userEmail || email,
                    isEmailVerified: true
                }, {
                    result: 'success',
                    token: response.token,
                    tokenExpire: '',
                    userId: response.userId
                });
                navigate('/', { replace: true });
            } else {
                navigate('/login', { replace: true });
            }
        } catch (err) {
            const apiError = handleApiError(err);
            const errorMessage = apiError.message.toLowerCase();
            const errorDescription = (err as Error & { response?: { data?: { description?: string } } })?.response?.data?.description?.toLowerCase() || '';

            if (
                errorMessage.includes('wrong_activation_key') ||
                errorMessage.includes('неверный') ||
                errorMessage.includes('incorrect') ||
                errorDescription.includes('wrong_activation_key') ||
                errorDescription.includes('incorrect')
            ) {
                setErrors({
                    code: t('auth.invalidCode')
                });
                setApiError(t('auth.invalidCode'));
            } else {
                setApiError(apiError.message);
            }
        }
    };

    return (
        <div className="space-y-4">
            <form
                onSubmit={handleSubmit}
                className="space-y-4"
            >
                <Input
                    label={t('auth.recoveryCode')}
                    type="text"
                    value={code}
                    onChange={(e) => {
                        setCode(e.target.value);
                        setErrors((prev) => ({ ...prev, code: undefined }));
                        setApiError(null);
                    }}
                    error={errors.code}
                    fullWidth
                    autoComplete="one-time-code"
                    autoFocus
                    placeholder={t('auth.enterRecoveryCode')}
                />

                <Input
                    label={t('auth.newPassword')}
                    type="password"
                    value={newPassword}
                    onChange={(e) => {
                        setNewPassword(e.target.value);
                        setErrors((prev) => ({ ...prev, newPassword: undefined }));
                        setApiError(null);
                    }}
                    error={errors.newPassword}
                    fullWidth
                    autoComplete="new-password"
                    showPasswordToggle
                    maxLength={MAX_REGISTRATION_PASSWORD_LENGTH}
                />

                <Input
                    label={t('auth.confirmPassword')}
                    type="password"
                    value={passwordRepeat}
                    onChange={(e) => {
                        setPasswordRepeat(e.target.value);
                        setErrors((prev) => ({ ...prev, passwordRepeat: undefined }));
                        setApiError(null);
                    }}
                    error={errors.passwordRepeat}
                    fullWidth
                    autoComplete="new-password"
                    showPasswordToggle
                    maxLength={MAX_REGISTRATION_PASSWORD_LENGTH}
                />

                {apiError !== null && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                        <p className="text-sm text-red-600">
                            {apiError}
                        </p>
                    </div>
                )}

                <div className="flex gap-4">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => navigate(-1)}
                    >
                        {t('auth.back')}
                    </Button>
                    <Button
                        type="submit"
                        variant="primary"
                        fullWidth
                        disabled={verifyMutation.isPending || !code.trim() || !newPassword || !passwordRepeat}
                    >
                        {verifyMutation.isPending ? t('auth.confirm') + '...' : t('auth.confirm')}
                    </Button>
                </div>
            </form>
        </div>
    );
};


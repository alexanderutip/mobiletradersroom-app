import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button, Input } from 'shared/ui';
import { useVerifyEmailCode } from '../api/use-verify-email-code';
import { useAuthStore } from '../model/auth-store';
import { useTranslation } from 'shared/lib/i18n';
import { handleApiError } from 'shared/lib/error-handler/api-error-handler';

export const EmailVerificationForm = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { t } = useTranslation();
    const [code, setCode] = useState('');
    const [error, setError] = useState<string | null>(null);
    const email = (location.state as { email?: string })?.email || '';

    const verifyMutation = useVerifyEmailCode();
    const setAuth = useAuthStore((state) => state.setAuth);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        if (!code.trim()) {
            setError(t('auth.enterCode'));

            return;
        }

        if (!email) {
            setError('Email не найден');

            return;
        }

        try {
            const response = await verifyMutation.mutateAsync({
                email,
                code: code.trim()
            });
            setAuth(response.user, {
                result: 'success',
                acsToken: response.acsToken,
                acsTokenExpire: response.acsTokenExpire,
                acsUserId: response.acsUserId
            });
            navigate('/', { replace: true });
        } catch (err) {
            const apiError = handleApiError(err);
            setError(apiError.message);
        }
    };

    return (
        <div className="space-y-4">
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-800">
                    {t('auth.activateAccount')}
                </p>
            </div>

            <form
                onSubmit={handleSubmit}
                className="space-y-4"
            >
                <Input
                    label={t('auth.verificationCode')}
                    type="text"
                    value={code}
                    onChange={(e) => {
                        setCode(e.target.value);
                        setError(null);
                    }}
                    error={error || undefined}
                    fullWidth
                    autoComplete="one-time-code"
                    autoFocus
                    placeholder="Введите код"
                />

                {verifyMutation.isError === true && error !== null && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                        <p className="text-sm text-red-600">
                            {error}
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
                        disabled={verifyMutation.isPending || !code.trim()}
                    >
                        {verifyMutation.isPending ? 'Подтверждение...' : 'Подтвердить'}
                    </Button>
                </div>
            </form>
        </div>
    );
};

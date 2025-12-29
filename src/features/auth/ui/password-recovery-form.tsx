import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MAX_EMAIL_LENGTH } from '../constants';
import { Button, Input } from 'shared/ui';
import { usePasswordRecovery } from '../api/use-password-recovery';
import { useTranslation } from 'shared/lib/i18n';
import { validateEmail, isRecoveryEmailValid } from '../lib/validation';
import { handleApiError } from 'shared/lib/error-handler/api-error-handler';

export const PasswordRecoveryForm = () => {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const [email, setEmail] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [touched, setTouched] = useState(false);
    const [emailNotFound, setEmailNotFound] = useState(false);

    const recoveryMutation = usePasswordRecovery();

    const validateEmailField = (value: string): string | null => {
        if (!value.trim()) {
            return t('auth.emailPlaceholder');
        }

        const validationError = validateEmail(value);

        return validationError ? t(validationError.key) : null;
    };

    const handleBlur = () => {
        setTouched(true);
        const emailError = validateEmailField(email);
        if (emailError) {
            setError(emailError);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = e.target;
        setEmail(value);
        setError(null);
        setEmailNotFound(false);

        if (touched) {
            const emailError = validateEmailField(value);
            if (emailError) {
                setError(emailError);
            }
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setEmailNotFound(false);
        setTouched(true);

        const emailError = validateEmailField(email);

        if (emailError) {
            setError(emailError);

            return;
        }

        if (!isRecoveryEmailValid(email)) {
            setError(t('auth.invalidEmail'));

            return;
        }

        try {
            await recoveryMutation.mutateAsync({ email });
            navigate('/recovery-code', { state: { email } });
        } catch (err) {
            const apiError = handleApiError(err);
            const errorMessage = apiError.message.toLowerCase();
            const errorDescription = (err as Error & { response?: { data?: { description?: string } } })?.response?.data?.description?.toLowerCase() || '';

            if (
                errorMessage.includes('user does not exist') ||
                errorMessage.includes('не найден') ||
                errorDescription.includes('user does not exist')
            ) {
                setEmailNotFound(true);
                setError(t('auth.emailNotFound'));
            } else {
                setError(apiError.message);
            }
        }
    };

    const isFormValid = isRecoveryEmailValid(email);
    const isButtonDisabled = recoveryMutation.isPending || !isFormValid || emailNotFound;

    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-4"
        >
            <Input
                label={t('auth.email')}
                type="email"
                value={email}
                onChange={handleChange}
                onBlur={handleBlur}
                error={error || undefined}
                fullWidth
                autoComplete="email"
                autoCapitalize="none"
                maxLength={MAX_EMAIL_LENGTH}
            />

            {emailNotFound && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-sm text-red-600">
                        {t('auth.emailNotFound')}
                    </p>
                </div>
            )}

            {error !== null && !emailNotFound && (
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
                    onClick={() => navigate('/login')}
                >
                    {t('auth.back')}
                </Button>
                <Button
                    type="submit"
                    variant="primary"
                    fullWidth
                    disabled={isButtonDisabled}
                >
                    {recoveryMutation.isPending ? t('auth.sendRecoveryCode') + '...' : t('auth.sendRecoveryCode')}
                </Button>
            </div>
        </form>
    );
};


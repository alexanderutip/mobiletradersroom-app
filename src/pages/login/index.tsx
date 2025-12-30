import { useNavigate } from 'react-router-dom';
import { LoginForm } from 'features/auth/ui/login-form';
import { LanguageSelector } from 'features/language-selector';
import { Button } from 'shared/ui';
import { useTranslation } from 'shared/lib/i18n';

export const LoginPage = () => {
    const navigate = useNavigate();
    const { t } = useTranslation();

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
            <div className="w-full max-w-md space-y-6">
                <div className="flex justify-end">
                    <LanguageSelector />
                </div>
                <LoginForm />
                <Button
                    type="button"
                    variant="outline"
                    fullWidth
                    onClick={() => navigate('/registration')}
                >
                    {t('auth.register')}
                </Button>
                <div className="text-center">
                    <button
                        type="button"
                        onClick={() => navigate('/password-recovery')}
                        className="text-sm text-blue-600 hover:text-blue-700 underline"
                    >
                        {t('auth.passwordRecovery')}
                    </button>
                </div>
            </div>
        </div>
    );
};

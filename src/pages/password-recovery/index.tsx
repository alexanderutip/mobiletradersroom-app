import { PasswordRecoveryForm } from 'features/auth/ui/password-recovery-form';
import { LanguageSelector } from 'features/language-selector';

export const PasswordRecoveryPage = () => (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="w-full max-w-md space-y-6">
            <div className="flex justify-end">
                <LanguageSelector />
            </div>
            <PasswordRecoveryForm />
        </div>
    </div>
);


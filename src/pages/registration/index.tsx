import { RegistrationForm } from 'features/auth/ui/registration-form';
import { LanguageSelector } from 'features/language-selector';

export const RegistrationPage = () => (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-8">
        <div className="w-full max-w-md space-y-6">
            <div className="flex justify-end">
                <LanguageSelector />
            </div>
            <RegistrationForm />
        </div>
    </div>
);

import { EmailVerificationForm } from 'features/auth/ui/email-verification-form';

export const EmailVerificationPage = () => (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="w-full max-w-md">
            <EmailVerificationForm />
        </div>
    </div>
);

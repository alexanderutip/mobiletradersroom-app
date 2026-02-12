import { EmailVerificationForm } from 'features/auth';

import { AuthLayout } from 'shared/ui';

export const EmailVerificationPage = () => (
    <AuthLayout showLogo={false}>
        <EmailVerificationForm />
    </AuthLayout>
);

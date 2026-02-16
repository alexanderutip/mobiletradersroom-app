import { EmailVerificationForm } from 'features/auth';

import { AuthLayout } from 'shared/ui';

export const EmailVerificationPage = () => (
    <AuthLayout variant="backOnly">
        <EmailVerificationForm />
    </AuthLayout>
);

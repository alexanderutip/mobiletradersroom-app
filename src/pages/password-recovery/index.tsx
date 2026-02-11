import { PasswordRecoveryForm } from 'features/auth';

import { AuthLayout } from 'shared/ui';

export const PasswordRecoveryPage = () => (
    <AuthLayout showLogo={false}>
        <PasswordRecoveryForm />
    </AuthLayout>
);

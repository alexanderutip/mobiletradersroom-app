import { RegistrationForm } from 'features/auth';

import { AuthLayout } from 'shared/ui';

export const RegistrationPage = () => (
    <AuthLayout showLogo={false}>
        <RegistrationForm />
    </AuthLayout>
);

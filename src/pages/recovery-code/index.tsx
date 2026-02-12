import { RecoveryCodeForm } from 'features/auth';

import { AuthLayout } from 'shared/ui';

export const RecoveryCodePage = () => (
    <AuthLayout showLogo={false}>
        <RecoveryCodeForm />
    </AuthLayout>
);

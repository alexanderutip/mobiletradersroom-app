import { RecoveryCodeForm } from 'features/auth';

import { AuthLayout } from 'shared/ui';

export const RecoveryCodePage = () => (
    <AuthLayout variant="backOnly">
        <RecoveryCodeForm />
    </AuthLayout>
);

import { PasswordRecoveryForm } from 'features/auth';

import { useTranslation } from 'shared/lib/i18n';
import { AuthLayout, AuthPageHeading } from 'shared/ui';

export const PasswordRecoveryPage = () => {
    const { t } = useTranslation();

    return (
        <AuthLayout variant="backOnly">
            <AuthPageHeading
                title={t('auth.passwordRecoveryTitle')}
                description={t('auth.passwordRecoveryDescription')}
            />
            <PasswordRecoveryForm />
        </AuthLayout>
    );
};

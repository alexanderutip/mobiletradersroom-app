import { RegistrationForm } from 'features/auth';

import { useTranslation } from 'shared/lib/i18n';
import { AuthLayout, AuthPageHeading } from 'shared/ui';

export const RegistrationPage = () => {
    const { t } = useTranslation();

    return (
        <AuthLayout variant="backOnly">
            <AuthPageHeading title={t('auth.registrationTitle')} />
            <RegistrationForm />
        </AuthLayout>
    );
};

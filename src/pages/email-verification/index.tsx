import { useLocation } from 'react-router-dom';

import { EmailVerificationForm } from 'features/auth';

import { useTranslation } from 'shared/lib/i18n';
import { AuthLayout, AuthPageHeading } from 'shared/ui';

export const EmailVerificationPage = () => {
    const { t } = useTranslation();
    const location = useLocation();
    const email = (location.state && typeof location.state === 'object' && location.state !== null && 'email' in location.state)
        ? String(location.state.email ?? '')
        : '';

    const description = email ? t('auth.emailVerificationDescription', { email }) : null;

    return (
        <AuthLayout variant="backOnly">
            <AuthPageHeading
                title={t('auth.emailVerificationTitle')}
                description={description}
            />
            <EmailVerificationForm />
        </AuthLayout>
    );
};

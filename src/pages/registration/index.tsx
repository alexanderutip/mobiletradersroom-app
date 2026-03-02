import { Box, CircularProgress } from '@mui/material';

import { RegistrationForm } from 'features/auth';

import { useCountriesQuery } from 'entities/country';
import { useDocumentsQuery } from 'entities/document';

import { useTranslation } from 'shared/lib/i18n';
import { AuthLayout, AuthPageHeading } from 'shared/ui';

export const RegistrationPage = () => {
    const { t } = useTranslation();
    const { isLoading: isCountriesLoading } = useCountriesQuery();
    const { isLoading: isDocumentsLoading } = useDocumentsQuery();

    const isPageReady = !isCountriesLoading && !isDocumentsLoading;

    if (!isPageReady) {
        return (
            <AuthLayout variant="backOnly">
                <Box
                    display="flex"
                    justifyContent="center"
                    alignItems="center"
                    minHeight={200}
                    width="100%"
                >
                    <CircularProgress />
                </Box>
            </AuthLayout>
        );
    }

    return (
        <AuthLayout variant="backOnly">
            <AuthPageHeading title={t('auth.registrationTitle')} />
            <RegistrationForm />
        </AuthLayout>
    );
};

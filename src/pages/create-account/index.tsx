import { Alert } from '@mui/material';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { BottomNavigation } from 'widgets/bottom-navigation';

import { CreateAccountForm, getErrorMessage } from 'features/create-account';

import { useAccountTypesQuery } from 'entities/account';

import { useTranslation } from 'shared/lib/i18n';
import { NotificationSnackbar } from 'shared/ui/notification-snackbar';
import { PageHeader } from 'shared/ui/page-header';
import { Page, Content } from 'shared/ui/page-layout';
import { PageTitle } from 'shared/ui/page-title';

export const CreateAccountPage = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const [notification, setNotification] = useState<{ message: string; severity: 'success' | 'error' } | null>(null);

    const {
        isLoading: isLoadingTypes,
        isError: isErrorTypes,
        error: errorTypes
    } = useAccountTypesQuery();

    const hasError = isErrorTypes;
    const errorMessage = getErrorMessage(isErrorTypes, errorTypes);

    const handleBack = () => {
        navigate(-1);
    };

    if (hasError && !isLoadingTypes) {
        return (
            <Page>
                <Content>
                    <PageHeader onBack={handleBack}>
                        <PageTitle>
                            {t('accounts.widget.title')}
                        </PageTitle>
                    </PageHeader>
                    <Alert severity="error">
                        {errorMessage || t('accounts.create.loadError')}
                    </Alert>
                </Content>
                <BottomNavigation />
            </Page>
        );
    }

    return (
        <Page>
            <Content>
                <PageHeader onBack={handleBack}>
                    <PageTitle>
                        {t('accounts.widget.title')}
                    </PageTitle>
                </PageHeader>

                <CreateAccountForm
                    onSuccess={setNotification}
                />
            </Content>

            <NotificationSnackbar
                notification={notification}
                onClose={() => setNotification(null)}
            />

            <BottomNavigation />
        </Page>
    );
};

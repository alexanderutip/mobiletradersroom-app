import { Snackbar, Alert } from '@mui/material';
import { useState } from 'react';

import { WIDGET_TITLE_VARIANTS } from 'widgets/accounts-widget';
import { BottomNavigation } from 'widgets/bottom-navigation';

import { CreateAccountForm, getErrorMessage } from 'features/create-account';

import { useAccountTypesQuery } from 'entities/account';

import { SNACKBAR_AUTO_HIDE_DURATION } from 'shared/constants';
import { useTranslation } from 'shared/lib/i18n';
import { Logo } from 'shared/ui/logo';

import {
    StyledPage,
    StyledContent,
    StyledHeader,
    StyledTitle
} from './styled';

export const CreateAccountPage = () => {
    const { t } = useTranslation();
    const [notification, setNotification] = useState<{ message: string; severity: 'success' | 'error' } | null>(null);

    const {
        isLoading: isLoadingTypes,
        isError: isErrorTypes,
        error: errorTypes
    } = useAccountTypesQuery();

    const [titleKey] = WIDGET_TITLE_VARIANTS;

    const hasError = isErrorTypes;
    const errorMessage = getErrorMessage(isErrorTypes, errorTypes);

    if (hasError && !isLoadingTypes) {
        return (
            <StyledPage>
                <StyledContent>
                    <StyledHeader>
                        <Logo
                            width={40}
                            height={40}
                            alt="Company Logo"
                        />
                        <StyledTitle variant="h4">
                            {t(titleKey)}
                        </StyledTitle>
                    </StyledHeader>
                    <Alert severity="error">
                        {errorMessage || t('accounts.create.loadError')}
                    </Alert>
                </StyledContent>
                <BottomNavigation />
            </StyledPage>
        );
    }

    return (
        <StyledPage>
            <StyledContent>
                <StyledHeader>
                    <Logo
                        width={40}
                        height={40}
                        alt="Company Logo"
                    />
                    <StyledTitle variant="h4">
                        {t(titleKey)}
                    </StyledTitle>
                </StyledHeader>

                <CreateAccountForm
                    onSuccess={setNotification}
                />
            </StyledContent>

            {!!notification && (
                <Snackbar
                    open
                    autoHideDuration={SNACKBAR_AUTO_HIDE_DURATION}
                    onClose={() => setNotification(null)}
                    anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
                >
                    <Alert
                        onClose={() => setNotification(null)}
                        severity={notification.severity}
                        sx={{ width: '100%' }}
                    >
                        {notification.message}
                    </Alert>
                </Snackbar>
            )}
            <BottomNavigation />
        </StyledPage>
    );
};

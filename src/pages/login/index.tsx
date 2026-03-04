import { Box } from '@mui/material';
import { useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

import { LoginForm, LoginLogoContainer } from 'features/auth';
import { LanguageSelector } from 'features/language-selector';

import { useTranslation } from 'shared/lib/i18n';
import { useNotification } from 'shared/lib/notifications';
import { REDIRECT_ERROR_KEY } from 'shared/lib/notifications/query-error-handler';
import { sessionStorage } from 'shared/lib/storage';
import { Button, AuthLayout } from 'shared/ui';

import { StyledLinkContainer, StyledLink } from './styled';

function getActivationState(
    raw: unknown
): { activationLinkSent: true; email: string } | null {
    if (raw === null || typeof raw !== 'object') {
        return null;
    }

    const activationLinkSent = Object.getOwnPropertyDescriptor(raw, 'activationLinkSent')?.value;
    const email = Object.getOwnPropertyDescriptor(raw, 'email')?.value;

    if (activationLinkSent === true && typeof email === 'string') {
        return { activationLinkSent: true, email };
    }

    return null;
}

export const LoginPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { t } = useTranslation();
    const { showError, showSuccess } = useNotification();

    useEffect(() => {
        const errorMessage = sessionStorage.get<string>(REDIRECT_ERROR_KEY);
        if (errorMessage) {
            sessionStorage.remove(REDIRECT_ERROR_KEY);
            showError(errorMessage);
        }
    }, [showError]);

    const activationSnackbarShown = useRef(false);
    useEffect(() => {
        const state = getActivationState(location.state);
        if (state && !activationSnackbarShown.current) {
            activationSnackbarShown.current = true;
            showSuccess(t('auth.activationLinkSentToEmail', { email: state.email }));
        }
    }, [location.state, showSuccess, t]);

    return (
        <AuthLayout showHeader={false}>
            <LoginLogoContainer />
            <LoginForm />
            <StyledLinkContainer>
                <StyledLink
                    type="button"
                    disableRipple
                    onClick={() => navigate('/password-recovery')}
                >
                    {t('auth.passwordRecovery')}
                </StyledLink>
            </StyledLinkContainer>
            <Button
                type="button"
                variant="outline"
                fullWidth
                onClick={() => navigate('/registration')}
            >
                {t('auth.register')}
            </Button>
            <Box
                sx={(theme) => ({
                    position: 'fixed',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    padding: theme.spacing(theme.custom.spacing.footer.paddingY, 0)
                })}
            >
                <LanguageSelector />
            </Box>
        </AuthLayout>
    );
};

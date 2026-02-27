import { Box } from '@mui/material';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import { LoginForm, LoginLogoContainer } from 'features/auth';
import { LanguageSelector } from 'features/language-selector';

import { useTranslation } from 'shared/lib/i18n';
import { useNotification } from 'shared/lib/notifications';
import { REDIRECT_ERROR_KEY } from 'shared/lib/notifications/query-error-handler';
import { sessionStorage } from 'shared/lib/storage';
import { Button, AuthLayout } from 'shared/ui';

import { StyledLinkContainer, StyledLink } from './styled';

export const LoginPage = () => {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const { showError } = useNotification();

    useEffect(() => {
        const errorMessage = sessionStorage.get<string>(REDIRECT_ERROR_KEY);
        if (errorMessage) {
            sessionStorage.remove(REDIRECT_ERROR_KEY);
            showError(errorMessage);
        }
    }, [showError]);

    const FOOTER_PADDING_Y = 16;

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
                sx={{
                    position: 'fixed',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    padding: `${FOOTER_PADDING_Y}px 0`
                }}
            >
                <LanguageSelector />
            </Box>
        </AuthLayout>
    );
};

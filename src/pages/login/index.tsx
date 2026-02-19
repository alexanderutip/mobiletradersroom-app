import { Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';

import { LoginForm, LoginLogoContainer } from 'features/auth';
import { LanguageSelector } from 'features/language-selector';

import { useTranslation } from 'shared/lib/i18n';
import { Button, AuthLayout } from 'shared/ui';

import { StyledLinkContainer, StyledLink } from './styled';

export const LoginPage = () => {
    const navigate = useNavigate();
    const { t } = useTranslation();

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

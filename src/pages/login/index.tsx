import { Box } from '@mui/material';
import { useEffect, useRef } from 'react';
import { useNavigate, useLocation, useSearchParams } from 'react-router-dom';

import { LoginForm, LoginLogoContainer } from 'features/auth';
import { activateByLink, loginACS } from 'features/auth/api/auth-api';
import { useAuthStore } from 'features/auth/model/auth-store';
import { LanguageSelector } from 'features/language-selector';

import { handleApiError } from 'shared/lib/error-handler/api-error-handler';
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
    const [searchParams, setSearchParams] = useSearchParams();
    const { t } = useTranslation();
    const { showError, showSuccess } = useNotification();
    const setAuth = useAuthStore((state) => state.setAuth);
    const setAcsCredentials = useAuthStore((state) => state.setAcsCredentials);
    const activationHandled = useRef(false);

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

    useEffect(() => {
        const key = searchParams.get('key');
        const type = searchParams.get('type');
        if (!key || !type || activationHandled.current) {
            return;
        }
        activationHandled.current = true;

        activateByLink({ activationKey: key, activationType: type })
            .then(async (response) => {
                setAuth(
                    {
                        id: String(response.userId),
                        email: response.userEmail ?? '',
                        isEmailVerified: true
                    },
                    {
                        result: 'success',
                        token: response.token,
                        tokenExpire: '',
                        userId: response.userId
                    }
                );
                try {
                    const acsResponse = await loginACS(response.token);
                    setAcsCredentials(String(acsResponse.token), String(acsResponse.acsUserId));
                } catch {}
                setSearchParams({}, { replace: true });
                navigate('/', { replace: true });
            })
            .catch((err) => {
                activationHandled.current = false;
                const apiError = handleApiError(err);
                showError(apiError.message);
                setSearchParams({}, { replace: true });
            });
    }, [searchParams, navigate, setSearchParams, setAuth, setAcsCredentials, showError]);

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

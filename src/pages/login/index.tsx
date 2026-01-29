import { useNavigate } from 'react-router-dom';

import { LoginForm } from 'features/auth';
import { LanguageSelector } from 'features/language-selector';

import { useTranslation } from 'shared/lib/i18n';
import { Button } from 'shared/ui';

import {
    StyledPage,
    StyledContainer,
    StyledLinkContainer,
    StyledLink,
    StyledFooter
} from './styled';

export const LoginPage = () => {
    const navigate = useNavigate();
    const { t } = useTranslation();

    return (
        <StyledPage>
            <StyledContainer>
                <LoginForm />
                <Button
                    type="button"
                    variant="outline"
                    fullWidth
                    onClick={() => navigate('/registration')}
                >
                    {t('auth.register')}
                </Button>
                <StyledLinkContainer>
                    <StyledLink
                        type="button"
                        onClick={() => navigate('/password-recovery')}
                    >
                        {t('auth.passwordRecovery')}
                    </StyledLink>
                </StyledLinkContainer>
            </StyledContainer>
            <StyledFooter>
                <LanguageSelector />
            </StyledFooter>
        </StyledPage>
    );
};

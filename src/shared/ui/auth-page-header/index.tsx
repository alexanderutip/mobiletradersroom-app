import { useLocation, useNavigate } from 'react-router-dom';

import { useTranslation } from 'shared/lib/i18n';
import { Button } from 'shared/ui/button';
import { Logo } from 'shared/ui/logo';

import { StyledAuthHeader, AUTH_HEADER_HEIGHT_PX } from './styled';

export { AUTH_HEADER_HEIGHT_PX };

interface AuthPageHeaderProps {
    showLogo?: boolean;
}

export const AuthPageHeader = ({ showLogo = true }: AuthPageHeaderProps) => {
    const location = useLocation();
    const navigate = useNavigate();
    const { t } = useTranslation();
    const isLoginPage = location.pathname === '/login';

    return (
        <StyledAuthHeader $backOnLeft={!showLogo && !isLoginPage}>
            {!showLogo && !isLoginPage && (
                <Button
                    type="button"
                    variant="outline"
                    onClick={() => navigate(-1)}
                >
                    {t('common.back')}
                </Button>
            )}
            {showLogo && <Logo alt="Company Logo" />}
            {showLogo && !isLoginPage && (
                <Button
                    type="button"
                    variant="outline"
                    onClick={() => navigate(-1)}
                >
                    {t('common.back')}
                </Button>
            )}
        </StyledAuthHeader>
    );
};

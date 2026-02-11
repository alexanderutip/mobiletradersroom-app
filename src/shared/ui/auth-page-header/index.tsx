import { useLocation, useNavigate } from 'react-router-dom';

import { useTranslation } from 'shared/lib/i18n';
import { Button } from 'shared/ui/button';
import { Logo } from 'shared/ui/logo';

import { StyledAuthHeader, AUTH_HEADER_HEIGHT_PX } from './styled';

export { AUTH_HEADER_HEIGHT_PX };

export const AuthPageHeader = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { t } = useTranslation();
    const isLoginPage = location.pathname === '/login';

    if (isLoginPage) {
        return (
            <StyledAuthHeader>
                <Logo alt="Company Logo" />
            </StyledAuthHeader>
        );
    }

    return (
        <StyledAuthHeader alignLeft>
            <Button
                type="button"
                variant="outline"
                onClick={() => navigate(-1)}
            >
                {t('common.back')}
            </Button>
        </StyledAuthHeader>
    );
};

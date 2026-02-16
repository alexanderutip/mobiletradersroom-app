import { useNavigate } from 'react-router-dom';

import { useTranslation } from 'shared/lib/i18n';
import { Button } from 'shared/ui/button';
import { Logo } from 'shared/ui/logo';

import { StyledAuthHeader, AUTH_HEADER_HEIGHT_PX } from './styled';

export { AUTH_HEADER_HEIGHT_PX };

interface AuthPageHeaderProps {
    showLogo?: boolean;
}

export const AuthPageHeader = ({ showLogo = false }: AuthPageHeaderProps) => {
    const navigate = useNavigate();
    const { t } = useTranslation();

    if (showLogo) {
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

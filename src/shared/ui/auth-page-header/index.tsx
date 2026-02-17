import { useNavigate } from 'react-router-dom';

import { useTranslation } from 'shared/lib/i18n';
import { Button } from 'shared/ui/button';
import { Logo } from 'shared/ui/logo';

import { StyledAuthHeader, AUTH_HEADER_HEIGHT_PX } from './styled';

export { AUTH_HEADER_HEIGHT_PX };

export type AuthHeaderVariant = 'login' | 'backOnly';

interface AuthPageHeaderProps {
    variant?: AuthHeaderVariant;
}

export const AuthPageHeader = ({ variant = 'login' }: AuthPageHeaderProps) => {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const showBack = variant === 'backOnly';

    return (
        <StyledAuthHeader $backOnLeft={showBack}>
            {showBack && (
                <Button
                    type="button"
                    variant="outline"
                    onClick={() => navigate(-1)}
                >
                    {t('common.back')}
                </Button>
            )}
            {variant === 'login' && <Logo alt="Company Logo" />}
        </StyledAuthHeader>
    );
};

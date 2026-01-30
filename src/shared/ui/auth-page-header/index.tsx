import { useNavigate } from 'react-router-dom';

import { useTranslation } from 'shared/lib/i18n';
import { Button } from 'shared/ui/button';

import { StyledAuthHeader, AUTH_HEADER_HEIGHT_PX } from './styled';

export { AUTH_HEADER_HEIGHT_PX };

export const AuthPageHeader = () => {
    const navigate = useNavigate();
    const { t } = useTranslation();

    return (
        <StyledAuthHeader>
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

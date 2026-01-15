import { useNavigate } from 'react-router-dom';

import { BottomNavigation } from 'widgets/bottom-navigation';

import { useAuthStore } from 'features/auth';

import { useTranslation } from 'shared/lib/i18n';
import { Button } from 'shared/ui';

import {
    StyledPage,
    StyledContent,
    StyledTitle
} from './styled';

export const ProfilePage = () => {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const logout = useAuthStore((state) => state.logout);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <StyledPage>
            <StyledContent>
                <StyledTitle variant="h4">
                    Профиль
                </StyledTitle>
                <Button
                    type="button"
                    variant="outline"
                    fullWidth
                    onClick={handleLogout}
                >
                    {t('auth.logout')}
                </Button>
            </StyledContent>
            <BottomNavigation />
        </StyledPage>
    );
};

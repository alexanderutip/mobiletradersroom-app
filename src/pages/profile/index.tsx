import { useNavigate } from 'react-router-dom';

import { BottomNavigation } from 'widgets/bottom-navigation';

import { useAuthStore } from 'features/auth';

import { useTranslation } from 'shared/lib/i18n';
import { Button } from 'shared/ui';
import { PageHeader } from 'shared/ui/page-header';
import { Page, Content } from 'shared/ui/page-layout';

export const ProfilePage = () => {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const logout = useAuthStore((state) => state.logout);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <Page withBottomMenu>
            <Content>
                <PageHeader title={t('menu.profile')} />
                <Button
                    type="button"
                    variant="outline"
                    fullWidth
                    onClick={handleLogout}
                >
                    {t('auth.logout')}
                </Button>
            </Content>
            <BottomNavigation />
        </Page>
    );
};

import { useNavigate } from 'react-router-dom';

import { BottomNavigation } from 'widgets/bottom-navigation';

import { useAuthStore } from 'features/auth';

import { useTranslation } from 'shared/lib/i18n';
import { Button } from 'shared/ui';
import { PageHeader } from 'shared/ui/page-header';
import { Page, Content } from 'shared/ui/page-layout';
import { PageTitle } from 'shared/ui/page-title';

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
                <PageHeader>
                    <PageTitle>
                        {t('menu.profile')}
                    </PageTitle>
                </PageHeader>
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

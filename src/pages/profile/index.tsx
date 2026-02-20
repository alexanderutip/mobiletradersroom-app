import { useNavigate } from 'react-router-dom';

import { BottomNavigation } from 'widgets/bottom-navigation';

import { useAuthStore } from 'features/auth';

import { useAccountInfoQuery } from 'entities/profile';

import { useTranslation } from 'shared/lib/i18n';
import { Button } from 'shared/ui';
import { PageHeader } from 'shared/ui/page-header';
import { Page, Content } from 'shared/ui/page-layout';

import { ProfileInfoBlock } from './profile-info-block';

import { StyledActions } from './styled';

export const ProfilePage = () => {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const logout = useAuthStore((state) => state.logout);
    const { data: accountInfo, isLoading } = useAccountInfoQuery();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <Page withBottomMenu>
            <Content>
                <PageHeader title={t('profile.profile')} />
                <ProfileInfoBlock
                    accountInfo={accountInfo}
                    isLoading={isLoading}
                />
                <StyledActions>
                    <Button
                        type="button"
                        variant="outline"
                        fullWidth
                        onClick={() => navigate('/profile/personal-data')}
                    >
                        {t('profile.personalData')}
                    </Button>
                    <Button
                        type="button"
                        variant="outline"
                        fullWidth
                        onClick={() => navigate('/profile/change-password')}
                    >
                        {t('profile.changePassword')}
                    </Button>
                    <Button
                        type="button"
                        variant="outline"
                        fullWidth
                        onClick={handleLogout}
                    >
                        {t('profile.logout')}
                    </Button>
                </StyledActions>
            </Content>
            <BottomNavigation />
        </Page>
    );
};

export { ProfilePersonalDataPage } from './personal-data-page';
export { ProfileChangePasswordPage } from './change-password-page';

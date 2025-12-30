import { useNavigate } from 'react-router-dom';
import { BottomNavigation } from 'widgets/bottom-navigation';
import { Button } from 'shared/ui';
import { useAuthStore } from 'features/auth';
import { useTranslation } from 'shared/lib/i18n';

export const ProfilePage = () => {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const logout = useAuthStore((state) => state.logout);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-gray-50 pb-16">
            <div className="p-4">
                <h1 className="text-2xl font-bold text-gray-900 mb-4">
                    Профиль
                </h1>
                <Button
                    type="button"
                    variant="outline"
                    fullWidth
                    onClick={handleLogout}
                >
                    {t('auth.logout')}
                </Button>
            </div>
            <BottomNavigation />
        </div>
    );
};

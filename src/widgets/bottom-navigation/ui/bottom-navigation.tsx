import { useNavigate, useLocation } from 'react-router-dom';
import { Z_INDEX_BOTTOM_NAVIGATION } from '../constants';
import { useTranslation } from 'shared/lib/i18n';
import { HomeIcon, PaymentsIcon, SupportIcon, ProfileIcon, TradingIcon } from 'shared/ui/icons';

interface NavItem {
    path: string;
    labelKey: string;
    icon: React.ReactNode;
}

export const BottomNavigation = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { t } = useTranslation();

    const navItems: Array<NavItem> = [
        { path: '/', labelKey: 'nav.home', icon: <HomeIcon /> },
        { path: '/payments', labelKey: 'nav.payments', icon: <PaymentsIcon /> },
        { path: '/support', labelKey: 'nav.support', icon: <SupportIcon /> },
        { path: '/profile', labelKey: 'nav.profile', icon: <ProfileIcon /> },
        { path: '/trading', labelKey: 'nav.trading', icon: <TradingIcon /> }
    ];

    const isActive = (path: string): boolean => {
        if (path === '/') {
            return location.pathname === '/';
        }

        return location.pathname.startsWith(path);
    };

    return (
        <nav
            className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50"
            style={{ zIndex: Z_INDEX_BOTTOM_NAVIGATION }}
        >
            <div className="flex justify-around items-center h-16 px-2">
                {navItems.map((item) => {
                    const active = isActive(item.path);

                    return (
                        <button
                            key={item.path}
                            type="button"
                            onClick={() => navigate(item.path)}
                            className="flex flex-col items-center justify-center flex-1 h-full min-w-0"
                        >
                            {/* w-8 h-8 соответствует ICON_SIZE_MEDIUM (8) */}
                            <div
                                className={`w-8 h-8 rounded flex items-center justify-center mb-1 ${
                                    active
                                        ? 'bg-orange-500'
                                        : 'bg-white border border-gray-300'
                                }`}
                            >
                                <div
                                    className={`${active ? 'text-white' : 'text-gray-400'}`}
                                >
                                    {item.icon}
                                </div>
                            </div>
                            <span
                                className={`text-xs ${
                                    active ? 'text-gray-900' : 'text-gray-500'
                                }`}
                            >
                                {t(item.labelKey)}
                            </span>
                        </button>
                    );
                })}
            </div>
        </nav>
    );
};

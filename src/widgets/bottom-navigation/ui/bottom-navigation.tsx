import { useNavigate, useLocation } from 'react-router-dom';
import { Z_INDEX_BOTTOM_NAVIGATION } from '../constants';
import { useTranslation } from 'shared/lib/i18n';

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

const HomeIcon = () => (
    <svg
        className="w-5 h-5"
        fill="currentColor"
        viewBox="0 0 20 20"
    >
        <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
    </svg>
);

const PaymentsIcon = () => (
    <svg
        className="w-5 h-5"
        fill="currentColor"
        viewBox="0 0 20 20"
    >
        <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" />
        <path
            fillRule="evenodd"
            d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z"
            clipRule="evenodd"
        />
    </svg>
);

const SupportIcon = () => (
    <svg
        className="w-5 h-5"
        fill="currentColor"
        viewBox="0 0 20 20"
    >
        <path
            fillRule="evenodd"
            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z"
            clipRule="evenodd"
        />
    </svg>
);

const ProfileIcon = () => (
    <svg
        className="w-5 h-5"
        fill="currentColor"
        viewBox="0 0 20 20"
    >
        <path
            fillRule="evenodd"
            d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
            clipRule="evenodd"
        />
    </svg>
);

const TradingIcon = () => (
    <svg
        className="w-5 h-5"
        fill="currentColor"
        viewBox="0 0 20 20"
    >
        <path
            fillRule="evenodd"
            d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
            clipRule="evenodd"
        />
    </svg>
);

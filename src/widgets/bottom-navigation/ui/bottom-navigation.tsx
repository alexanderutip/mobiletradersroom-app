import { useEffect, useState, useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Z_INDEX_BOTTOM_NAVIGATION } from '../constants';
import { useTranslation } from 'shared/lib/i18n';
import { themeService } from 'shared/lib/theme';
import { HomeIcon, PaymentsIcon, SupportIcon, ProfileIcon, TradingIcon } from 'shared/ui/icons';

interface NavItem {
    path: string;
    labelKey: string;
    icon: React.ReactNode;
    key: string;
}

const ALL_MENU_ITEMS: Record<string, Omit<NavItem, 'key'>> = {
    home: { path: '/', labelKey: 'nav.home', icon: <HomeIcon /> },
    payments: { path: '/payments', labelKey: 'nav.payments', icon: <PaymentsIcon /> },
    support: { path: '/support', labelKey: 'nav.support', icon: <SupportIcon /> },
    profile: { path: '/profile', labelKey: 'nav.profile', icon: <ProfileIcon /> },
    trading: { path: '/trading', labelKey: 'nav.trading', icon: <TradingIcon /> }
};

export const BottomNavigation = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { t, language } = useTranslation();
    const [menuConfig, setMenuConfig] = useState(themeService.getMenuConfig());

    useEffect(() => {
        const loadMenuConfig = async () => {
            await themeService.loadTheme();
            setMenuConfig(themeService.getMenuConfig());
        };

        loadMenuConfig();
    }, []);

    const navItems = useMemo(() => {
        // Главная всегда первая
        const homeItem: NavItem = {
            ...ALL_MENU_ITEMS.home,
            key: 'home'
        };

        // Получаем конфигурацию меню из темы
        const config = menuConfig || [];

        // Если конфигурация пуста, используем дефолтный порядок всех пунктов
        if (config.length === 0) {
            const defaultItems: Array<NavItem> = [
                { ...ALL_MENU_ITEMS.payments, key: 'payments' },
                { ...ALL_MENU_ITEMS.support, key: 'support' },
                { ...ALL_MENU_ITEMS.profile, key: 'profile' },
                { ...ALL_MENU_ITEMS.trading, key: 'trading' }
            ];
            return [homeItem, ...defaultItems];
        }

        // Создаем копию конфигурации для сортировки (не мутируем оригинал)
        const configCopy = [...config];
        
        // Фильтруем и сортируем пункты меню согласно конфигурации
        const otherItems: Array<NavItem> = configCopy
            .filter((item) => item.enable && item.key !== 'home')
            .sort((a, b) => a.order - b.order)
            .map((item) => {
                const menuItem = ALL_MENU_ITEMS[item.key];
                if (!menuItem) {
                    console.warn(`Menu item with key "${item.key}" not found in ALL_MENU_ITEMS`);
                    return null;
                }
                return {
                    ...menuItem,
                    key: item.key
                };
            })
            .filter((item): item is NavItem => item !== null && item.path !== undefined);

        return [homeItem, ...otherItems];
    }, [menuConfig]);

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
                                {item.key === 'home'
                                    ? t(item.labelKey)
                                    : themeService.getMenuTranslation(language)?.[item.key] || t(item.labelKey)}
                            </span>
                        </button>
                    );
                })}
            </div>
        </nav>
    );
};

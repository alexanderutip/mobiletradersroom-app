import { useMemo } from 'react';
import { useLocation } from 'react-router-dom';

import { useAuthStore } from 'features/auth';

import { useTranslation } from 'shared/lib/i18n';
import { navigationService } from 'shared/lib/navigation';
import { useTheme } from 'shared/lib/theme/use-theme';
import {
    HomeIcon,
    HomeIconActive,
    PaymentsIcon,
    PaymentsIconActive,
    ProfileIcon,
    ProfileIconActive,
    TradingIcon,
    TradingIconActive
} from 'shared/ui/icons';

import {
    StyledNav,
    StyledNavContainer,
    StyledNavButton,
    StyledIconContainer,
    StyledLabel
} from './styled';
import 'shared/lib/theme/mui-theme.d';

interface NavItem {
    path: string;
    labelKey: string;
    icon: React.ReactNode;
    iconActive: React.ReactNode;
    key: string;
}

const DEFAULT_MENU_CONFIG = [
    { key: 'payments', order: 1, enable: true },
    { key: 'trading', order: 2, enable: true },
    { key: 'profile', order: 3, enable: true }
];

const getMenuItems = (): Record<string, Omit<NavItem, 'key'>> => {
    const tradingUrl = navigationService.getMobileWebTerminalUrl();

    return {
        home: {
            path: '/',
            labelKey: 'menu.home',
            icon: <HomeIcon />,
            iconActive: <HomeIconActive />
        },
        payments: {
            path: '/payments',
            labelKey: 'menu.payments',
            icon: <PaymentsIcon />,
            iconActive: <PaymentsIconActive />
        },
        profile: {
            path: '/profile',
            labelKey: 'menu.profile',
            icon: <ProfileIcon />,
            iconActive: <ProfileIconActive />
        },
        ...(tradingUrl && {
            trading: {
                path: tradingUrl,
                labelKey: 'menu.trading',
                icon: <TradingIcon />,
                iconActive: <TradingIconActive />
            }
        })
    };
};

export const BottomNavigation = () => {
    const location = useLocation();
    const { t } = useTranslation();
    const theme = useTheme();
    const acsToken = useAuthStore((state) => state.acsToken);
    const menuConfig = theme.custom.menu ?? DEFAULT_MENU_CONFIG;

    const navItems = useMemo(() => {
        const menuItems = getMenuItems();
        const config = Array.isArray(menuConfig) ? menuConfig : DEFAULT_MENU_CONFIG;

        const otherItems: Array<NavItem> = config
            .filter((item) => item.enable && menuItems[item.key])
            .sort((a, b) => a.order - b.order)
            .map((item) => ({ ...menuItems[item.key], key: item.key }));

        return [
            { ...menuItems.home, key: 'home' },
            ...otherItems
        ];
    }, [menuConfig, acsToken]);

    const isActive = (path: string): boolean => {
        if (path.startsWith('http')) {
            return false;
        }

        if (path === '/') {
            return location.pathname === '/';
        }

        return location.pathname.startsWith(path);
    };

    const handleNavClick = (item: NavItem) => {
        navigationService.navigate(item.path);
    };

    return (
        <StyledNav>
            <StyledNavContainer>
                {navItems.map((item) => {
                    const active = isActive(item.path);

                    return (
                        <StyledNavButton
                            key={item.path}
                            type="button"
                            onClick={() => handleNavClick(item)}
                            active={active}
                        >
                            <StyledIconContainer>
                                {active ? item.iconActive : item.icon}
                            </StyledIconContainer>
                            <StyledLabel
                                active={active}
                                variant="body2"
                            >
                                {t(item.labelKey)}
                            </StyledLabel>
                        </StyledNavButton>
                    );
                })}
            </StyledNavContainer>
        </StyledNav>
    );
};

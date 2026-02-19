import { useMemo } from 'react';
import { useLocation } from 'react-router-dom';

import { useTranslation } from 'shared/lib/i18n';
import { navigationService } from 'shared/lib/navigation';
import { useTheme } from 'shared/lib/theme/use-theme';
import { HomeIcon, PaymentsIcon, ProfileIcon, TradingIcon } from 'shared/ui/icons';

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
    key: string;
}

const DEFAULT_MENU_CONFIG = [
    { key: 'payments', order: 1, enable: true },
    { key: 'trading', order: 2, enable: true },
    { key: 'profile', order: 3, enable: true }
];

const HOME_ITEM: NavItem = {
    path: '/',
    labelKey: 'menu.home',
    icon: <HomeIcon />,
    key: 'home'
};

const getMenuItems = (): Record<string, Omit<NavItem, 'key'>> => {
    const tradingUrl = navigationService.getMobileWebTerminalUrl();

    return {
        payments: { path: '/payments', labelKey: 'menu.payments', icon: <PaymentsIcon /> },
        profile: { path: '/profile', labelKey: 'menu.profile', icon: <ProfileIcon /> },
        ...(tradingUrl && {
            trading: { path: tradingUrl, labelKey: 'menu.trading', icon: <TradingIcon /> }
        })
    };
};

export const BottomNavigation = () => {
    const location = useLocation();
    const { t } = useTranslation();
    const theme = useTheme();
    const menuConfig = theme.custom.menu ?? DEFAULT_MENU_CONFIG;

    const navItems = useMemo(() => {
        const menuItems = getMenuItems();
        const config = Array.isArray(menuConfig) ? menuConfig : DEFAULT_MENU_CONFIG;

        const otherItems: Array<NavItem> = config
            .filter((item) => item.enable && menuItems[item.key])
            .sort((a, b) => a.order - b.order)
            .map((item) => ({ ...menuItems[item.key], key: item.key }));

        return [HOME_ITEM, ...otherItems];
    }, [menuConfig]);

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
                            <StyledIconContainer active={active}>
                                {item.icon}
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

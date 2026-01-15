import { useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

import { useTranslation } from 'shared/lib/i18n';
import { useTheme } from 'shared/lib/theme/use-theme';
import { HomeIcon, PaymentsIcon, SupportIcon, ProfileIcon, TradingIcon } from 'shared/ui/icons';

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
    const theme = useTheme();
    const menuConfig = theme.custom.menu;

    const navItems = useMemo(() => {
        const homeItem: NavItem = {
            ...ALL_MENU_ITEMS.home,
            key: 'home'
        };

        const config = menuConfig || [];

        if (config.length === 0) {
            const defaultItems: Array<NavItem> = [
                { ...ALL_MENU_ITEMS.payments, key: 'payments' },
                { ...ALL_MENU_ITEMS.support, key: 'support' },
                { ...ALL_MENU_ITEMS.profile, key: 'profile' },
                { ...ALL_MENU_ITEMS.trading, key: 'trading' }
            ];

            return [homeItem, ...defaultItems];
        }

        const configCopy = [...config];

        const otherItems: Array<NavItem> = configCopy
            .filter((item) => item.enable && item.key !== 'home')
            .sort((a, b) => a.order - b.order)
            .map((item) => {
                const menuItem = ALL_MENU_ITEMS[item.key];
                if (!menuItem) {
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
        <StyledNav>
            <StyledNavContainer>
                {navItems.map((item) => {
                    const active = isActive(item.path);

                    return (
                        <StyledNavButton
                            key={item.path}
                            type="button"
                            onClick={() => navigate(item.path)}
                            active={active}
                        >
                            <StyledIconContainer active={active}>
                                {item.icon}
                            </StyledIconContainer>
                            <StyledLabel
                                active={active}
                                variant="caption"
                            >
                                {item.key === 'home'
                                    ? t(item.labelKey)
                                    : theme.custom.getMenuTranslation(language)?.[item.key] || t(item.labelKey)}
                            </StyledLabel>
                        </StyledNavButton>
                    );
                })}
            </StyledNavContainer>
        </StyledNav>
    );
};

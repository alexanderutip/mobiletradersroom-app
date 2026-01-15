import { AccountsWidget } from 'widgets/accounts-widget';
import { BottomNavigation } from 'widgets/bottom-navigation';

import { Logo } from 'shared/ui/logo';

import {
    StyledPage,
    StyledContent,
    StyledHeader,
    StyledTitle
} from './styled';

export const AccountsPage = () => (
    <StyledPage>
        <StyledContent>
            <StyledHeader>
                <Logo
                    width={40}
                    height={40}
                    alt="Company Logo"
                />
                <StyledTitle variant="h4">
                    Счета
                </StyledTitle>
            </StyledHeader>
            <AccountsWidget />
        </StyledContent>
        <BottomNavigation />
    </StyledPage>
);

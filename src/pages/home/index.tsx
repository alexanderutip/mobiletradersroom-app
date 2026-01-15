import { BottomNavigation } from 'widgets/bottom-navigation';
import { WidgetsList } from 'widgets/home-widgets';

import { Logo } from 'shared/ui/logo';

import {
    StyledPage,
    StyledContent,
    StyledHeader,
    StyledTitle
} from './styled';

export const HomePage = () => (
    <StyledPage>
        <StyledContent>
            <StyledHeader>
                <Logo
                    width={40}
                    height={40}
                    alt="Company Logo"
                />
                <StyledTitle variant="h4">
                    Главная
                </StyledTitle>
            </StyledHeader>
            <WidgetsList />
        </StyledContent>
        <BottomNavigation />
    </StyledPage>
);

import { BottomNavigation } from 'widgets/bottom-navigation';
import { Logo } from 'shared/ui/logo';
import { WidgetsList } from 'widgets/home-widgets';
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

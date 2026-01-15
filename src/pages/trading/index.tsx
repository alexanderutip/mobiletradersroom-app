import { BottomNavigation } from 'widgets/bottom-navigation';

import {
    StyledPage,
    StyledContent,
    StyledTitle
} from './styled';

export const TradingPage = () => (
    <StyledPage>
        <StyledContent>
            <StyledTitle variant="h4">
                Торговля
            </StyledTitle>
        </StyledContent>
        <BottomNavigation />
    </StyledPage>
);

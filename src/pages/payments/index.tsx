import { BottomNavigation } from 'widgets/bottom-navigation';

import {
    StyledPage,
    StyledContent,
    StyledTitle
} from './styled';

export const PaymentsPage = () => (
    <StyledPage>
        <StyledContent>
            <StyledTitle variant="h4">
                Платежи
            </StyledTitle>
        </StyledContent>
        <BottomNavigation />
    </StyledPage>
);

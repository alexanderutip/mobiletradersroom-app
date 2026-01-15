import { BottomNavigation } from 'widgets/bottom-navigation';

import {
    StyledPage,
    StyledContent,
    StyledTitle
} from './styled';

export const SupportPage = () => (
    <StyledPage>
        <StyledContent>
            <StyledTitle variant="h4">
                Поддержка
            </StyledTitle>
        </StyledContent>
        <BottomNavigation />
    </StyledPage>
);

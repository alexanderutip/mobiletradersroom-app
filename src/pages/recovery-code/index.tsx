import { RecoveryCodeForm } from 'features/auth';
import { LanguageSelector } from 'features/language-selector';

import {
    StyledPage,
    StyledContainer,
    StyledHeader
} from './styled';

export const RecoveryCodePage = () => (
    <StyledPage>
        <StyledContainer>
            <StyledHeader>
                <LanguageSelector />
            </StyledHeader>
            <RecoveryCodeForm />
        </StyledContainer>
    </StyledPage>
);
